import { useQuery } from "@tanstack/react-query"

import { Skeleton } from "@/shared/components/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/shared/components/table"

import { fetchAiProviders } from "./api"

export function AiProvidersPage() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["ai-providers"],
    queryFn: fetchAiProviders
  })

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">AI Providers</h1>
      {isPending && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Provider Name</TableHead>
              <TableHead>Model Name</TableHead>
              <TableHead>Base URL</TableHead>
              <TableHead>Model ID</TableHead>
              <TableHead>Secret ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3].map(key => (
              <TableRow key={key}>
                <TableCell>
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-32" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-24" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      {isError && (
        <p className="text-sm text-destructive">
          Failed to load AI providers: {error.message}
        </p>
      )}
      {data && data.length === 0 && (
        <p className="text-sm text-muted-foreground">No AI providers</p>
      )}
      {data && data.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Provider Name</TableHead>
              <TableHead>Model Name</TableHead>
              <TableHead>Base URL</TableHead>
              <TableHead>Model ID</TableHead>
              <TableHead>Secret ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map(aiProvider => (
              <TableRow key={aiProvider.id}>
                <TableCell className="font-medium">{aiProvider.id}</TableCell>
                <TableCell className="font-medium">
                  {aiProvider.providerName}
                </TableCell>
                <TableCell>{aiProvider.modelName}</TableCell>
                <TableCell>{aiProvider.baseUrl}</TableCell>
                <TableCell>{aiProvider.modelId}</TableCell>
                <TableCell className="font-mono">
                  {aiProvider.secretId ?? "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}
