import { useState, type SubmitEvent } from "react"
import { useQuery } from "@tanstack/react-query"
import {
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon
} from "lucide-react"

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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/shared/components/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/shared/components/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/shared/components/field"
import { Input } from "@/shared/components/input"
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

import { fetchSecrets } from "./api"
import { useCreateSecret, useDeleteSecret, useUpdateSecret } from "./hooks"
import type { Secret } from "./types"

function formatDate(value: string) {
  return new Date(value).toLocaleString()
}

export function SecretsPage() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["secrets"],
    queryFn: fetchSecrets
  })

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSecret, setEditingSecret] = useState<Secret | null>(null)
  const [name, setName] = useState("")
  const [value, setValue] = useState("")
  const [secretToDelete, setSecretToDelete] = useState<Secret | null>(null)

  const createSecret = useCreateSecret()
  const updateSecret = useUpdateSecret()
  const deleteSecret = useDeleteSecret()
  const isEditing = editingSecret !== null
  const isSaving = createSecret.isPending || updateSecret.isPending

  function openCreateDialog() {
    setEditingSecret(null)
    setName("")
    setValue("")
    setDialogOpen(true)
  }

  function openEditDialog(secret: Secret) {
    setEditingSecret(secret)
    setName(secret.name)
    setValue("")
    setDialogOpen(true)
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = { name, value }
    const onSaved = { onSuccess: () => setDialogOpen(false) }
    if (editingSecret) {
      updateSecret.mutate({ id: editingSecret.id, input }, onSaved)
    } else {
      createSecret.mutate(input, onSaved)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">Secrets</h1>
        <Button variant="secondary" onClick={openCreateDialog}>
          <PlusIcon data-icon="inline-start" />
          New Secret
        </Button>
      </div>
      {isPending && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Updated</TableHead>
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
                  <Skeleton className="h-4 w-32" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-20" />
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
              <TableHead>Actions</TableHead>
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
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon-sm">
                        <MoreHorizontalIcon />
                        <span className="sr-only">
                          Open menu for {secret.name}
                        </span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onClick={() => openEditDialog(secret)}
                        >
                          <PencilIcon />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => setSecretToDelete(secret)}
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
              {isEditing ? "Edit Secret" : "New Secret"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="secret-name">Name</FieldLabel>
                <Input
                  id="secret-name"
                  value={name}
                  onChange={event => setName(event.target.value)}
                  placeholder="Secret name"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="secret-value">Value</FieldLabel>
                <Input
                  id="secret-value"
                  value={value}
                  onChange={event => setValue(event.target.value)}
                  placeholder={
                    isEditing ? "Re-enter value to update" : "Secret value"
                  }
                  required
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isSaving}>
                {isSaving && <Spinner data-icon="inline-start" />}
                {isEditing ? "Save" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={secretToDelete !== null}
        onOpenChange={open => {
          if (!open) setSecretToDelete(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete secret?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the secret "{secretToDelete?.name}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={deleteSecret.isPending}
              onClick={() => {
                if (secretToDelete) {
                  deleteSecret.mutate(secretToDelete.id, {
                    onSuccess: () => setSecretToDelete(null)
                  })
                }
              }}
            >
              {deleteSecret.isPending && <Spinner data-icon="inline-start" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
