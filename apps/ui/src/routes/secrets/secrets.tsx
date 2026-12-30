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

import { fetchSecrets } from "./api"

function formatDate(value: string) {
  return new Date(value).toLocaleString()
}

export function SecretsPage() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["secrets"],
    queryFn: fetchSecrets
  })

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">Secrets</h1>
      {isPending && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Updated</TableHead>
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
                  <Skeleton className="h-4 w-32" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      {isError && (
        <p className="text-sm text-destructive">
          Failed to load secrets: {error.message}
        </p>
      )}
      {data && data.length === 0 && (
        <p className="text-sm text-muted-foreground">No secrets</p>
      )}
      {data && data.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map(secret => (
              <TableRow key={secret.id}>
                <TableCell className="font-medium">{secret.id}</TableCell>
                <TableCell>{secret.name}</TableCell>
                <TableCell className="font-mono">{secret.value}</TableCell>
                <TableCell>{formatDate(secret.createdAt)}</TableCell>
                <TableCell>{formatDate(secret.updatedAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}
