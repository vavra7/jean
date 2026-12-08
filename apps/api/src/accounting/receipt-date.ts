import { Annotation, END, START, StateGraph } from '@langchain/langgraph'
import { ChatOpenAI } from '@langchain/openai'
import { pdf } from 'pdf-to-img'
import { env } from '../config/env.js'

const PARSE_URL =
  'https://ai.api.nvidia.com/v1/retrieval/nvidia/nemotron-3.5-parse/parse'

const State = Annotation.Root({
  image: Annotation<Buffer>(),
  date: Annotation<string | null>(),
  isGasReceipt: Annotation<boolean>(),
})

async function parse(state: typeof State.State) {
  const bytes = state.image.buffer.slice(
    state.image.byteOffset,
    state.image.byteOffset + state.image.byteLength,
  ) as ArrayBuffer
  const form = new FormData()
  form.append(
    'document',
    new Blob([bytes], { type: 'image/jpeg' }),
    'receipt.jpg',
  )
  form.append(
    'options',
    new Blob(
      [JSON.stringify({ decoding: { max_output_tokens: 4096 } })],
      { type: 'application/json' },
    ),
  )
  const response = await fetch(PARSE_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.NVIDIA_API_KEY}`,
      Accept: 'application/json',
    },
    body: form,
  })
  if (!response.ok) {
    throw new Error(`Nemotron parse failed (${response.status}): ${await response.text()}`)
  }
  const result = (await response.json()) as { content?: string }
  const content = result.content ?? ''
  const iso = content.match(/\b(\d{4})-(\d{2})-(\d{2})\b/)
  const dmy = content.match(/\b(\d{1,2})[.,/-](\d{1,2})[.,/-](\d{4})\b/)
  const date =
    iso?.[0] ??
    (dmy
      ? `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`
      : null)
  return { date }
}

const model = new ChatOpenAI({
  apiKey: env.NVIDIA_API_KEY,
  model: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
  configuration: { baseURL: 'https://integrate.api.nvidia.com/v1' },
  temperature: 0,
  maxTokens: 2048,
  modelKwargs: { reasoning_effort: 'low' },
})

async function classify(state: typeof State.State) {
  const image = `data:image/jpeg;base64,${state.image.toString('base64')}`
  const response = await model.invoke([
    {
      role: 'user',
      content: [
        {
          type: 'text',
          text: 'Is this document a gas/fuel receipt? Answer with a single word: yes or no.',
        },
        { type: 'image_url', image_url: { url: image } },
      ],
    },
  ])
  const content =
    typeof response.content === 'string'
      ? response.content
      : response.content
          .map((part) => (typeof part === 'string' ? part : part.text))
          .join('')
  return { isGasReceipt: /^[^a-z]*yes\b/i.test(content) }
}

const graph = new StateGraph(State)
  .addNode('parse', parse)
  .addNode('classify', classify)
  .addEdge(START, 'parse')
  .addEdge('parse', 'classify')
  .addEdge('classify', END)
  .compile()

async function extract(pdfPath: string): Promise<string> {
  const document = await pdf(pdfPath, {
    format: 'jpeg',
    scale: 2,
    docInitParams: { verbosity: 0 },
  })
  try {
    const image = await document.getPage(1)
    const result = await graph.invoke({ image })
    if (!result.isGasReceipt) {
      throw new Error('Provided file is not a gas receipt')
    }
    if (!result.date) {
      throw new Error('Unable to extract date from gas receipt')
    }
    return result.date
  } finally {
    await document.destroy()
  }
}

export const receiptDate = { extract }
