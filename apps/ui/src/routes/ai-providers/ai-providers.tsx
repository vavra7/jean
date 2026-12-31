import { useState, type SubmitEvent } from "react"
import { useQuery } from "@tanstack/react-query"
import {
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon
} from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/shared/components/alert-dialog"
import { Button } from "@/shared/components/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/shared/components/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/shared/components/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/shared/components/field"
import { Input } from "@/shared/components/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/shared/components/select"
import { Skeleton } from "@/shared/components/skeleton"
import { Spinner } from "@/shared/components/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/shared/components/table"

import { fetchAiProviders } from "./api"
import {
  useCreateAiProvider,
  useDeleteAiProvider,
  useSecrets,
  useUpdateAiProvider
} from "./hooks"
import type { AiProvider } from "./types"

const NO_SECRET = "none"

export function AiProvidersPage() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["ai-providers"],
    queryFn: fetchAiProviders
  })
  const { data: secrets } = useSecrets()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProvider, setEditingProvider] = useState<AiProvider | null>(
    null
  )
  const [providerName, setProviderName] = useState("")
  const [modelName, setModelName] = useState("")
  const [baseUrl, setBaseUrl] = useState("")
  const [modelId, setModelId] = useState("")
  const [secretId, setSecretId] = useState(NO_SECRET)
  const [providerToDelete, setProviderToDelete] = useState<AiProvider | null>(
    null
  )

  const createAiProvider = useCreateAiProvider()
  const updateAiProvider = useUpdateAiProvider()
  const deleteAiProvider = useDeleteAiProvider()
  const isEditing = editingProvider !== null
  const isPendingForm = createAiProvider.isPending || updateAiProvider.isPending

  function openCreateDialog() {
    setEditingProvider(null)
    setProviderName("")
    setModelName("")
    setBaseUrl("")
    setModelId("")
    setSecretId(NO_SECRET)
    setDialogOpen(true)
  }

  function openEditDialog(provider: AiProvider) {
    setEditingProvider(provider)
    setProviderName(provider.providerName)
    setModelName(provider.modelName)
    setBaseUrl(provider.baseUrl)
    setModelId(provider.modelId)
    setSecretId(provider.secretId ?? NO_SECRET)
    setDialogOpen(true)
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = {
      providerName,
      modelName,
      baseUrl,
      modelId,
      secretId: secretId === NO_SECRET ? null : secretId
    }
    const onSaved = { onSuccess: () => setDialogOpen(false) }
    if (editingProvider) {
      updateAiProvider.mutate({ id: editingProvider.id, input }, onSaved)
    } else {
      createAiProvider.mutate(input, onSaved)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">AI Providers</h1>
        <Button variant="secondary" onClick={openCreateDialog}>
          <PlusIcon data-icon="inline-start" />
          New Provider
        </Button>
      </div>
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
              <TableHead>Actions</TableHead>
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
                <TableCell>
                  <Skeleton className="h-4 w-16" />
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
              <TableHead>Actions</TableHead>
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
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon-sm">
                        <MoreHorizontalIcon />
                        <span className="sr-only">
                          Open menu for {aiProvider.providerName}
                        </span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onClick={() => openEditDialog(aiProvider)}
                        >
                          <PencilIcon />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => setProviderToDelete(aiProvider)}
                        >
                          <Trash2Icon />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Edit Provider" : "New Provider"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="provider-name">Provider Name</FieldLabel>
                <Input
                  id="provider-name"
                  value={providerName}
                  onChange={event => setProviderName(event.target.value)}
                  placeholder="Provider name"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="model-name">Model Name</FieldLabel>
                <Input
                  id="model-name"
                  value={modelName}
                  onChange={event => setModelName(event.target.value)}
                  placeholder="Model name"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="base-url">Base URL</FieldLabel>
                <Input
                  id="base-url"
                  value={baseUrl}
                  onChange={event => setBaseUrl(event.target.value)}
                  placeholder="https://api.example.com"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="model-id">Model ID</FieldLabel>
                <Input
                  id="model-id"
                  value={modelId}
                  onChange={event => setModelId(event.target.value)}
                  placeholder="Model ID"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="secret-id">Secret</FieldLabel>
                <Select value={secretId} onValueChange={setSecretId}>
                  <SelectTrigger id="secret-id" className="w-full">
                    <SelectValue placeholder="Select a secret" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value={NO_SECRET}>None</SelectItem>
                      {(secrets ?? []).map(secret => (
                        <SelectItem key={secret.id} value={secret.id}>
                          {secret.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isPendingForm}>
                {isPendingForm && <Spinner data-icon="inline-start" />}
                {isEditing ? "Save" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={providerToDelete !== null}
        onOpenChange={open => {
          if (!open) setProviderToDelete(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete AI provider?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the AI provider "
              {providerToDelete?.providerName}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={deleteAiProvider.isPending}
              onClick={() => {
                if (providerToDelete) {
                  deleteAiProvider.mutate(providerToDelete.id, {
                    onSuccess: () => setProviderToDelete(null)
                  })
                }
              }}
            >
              {deleteAiProvider.isPending && (
                <Spinner data-icon="inline-start" />
              )}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
