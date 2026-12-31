import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import {
  createAiProvider,
  deleteAiProvider,
  fetchSecrets,
  updateAiProvider
} from "./api"
import type { AiProviderFormInput } from "./types"

export function useCreateAiProvider() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: AiProviderFormInput) => createAiProvider(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ai-providers"] })
      toast.success("AI provider created")
    },
    onError: error => toast.error(error.message)
  })
}

export function useSecrets() {
  return useQuery({ queryKey: ["secrets"], queryFn: fetchSecrets })
}

export function useUpdateAiProvider() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: AiProviderFormInput }) =>
      updateAiProvider(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ai-providers"] })
      toast.success("AI provider updated")
    },
    onError: error => toast.error(error.message)
  })
}

export function useDeleteAiProvider() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteAiProvider(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ai-providers"] })
      toast.success("AI provider deleted")
    },
    onError: error => toast.error(error.message)
  })
}
