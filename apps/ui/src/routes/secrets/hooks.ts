import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { createSecret, deleteSecret, updateSecret } from "./api"
import type { SecretFormInput } from "./types"

export function useCreateSecret() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: SecretFormInput) => createSecret(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["secrets"] })
      toast.success("Secret created")
    },
    onError: error => toast.error(error.message)
  })
}

export function useUpdateSecret() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: SecretFormInput }) =>
      updateSecret(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["secrets"] })
      toast.success("Secret updated")
    },
    onError: error => toast.error(error.message)
  })
}

export function useDeleteSecret() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteSecret(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["secrets"] })
      toast.success("Secret deleted")
    },
    onError: error => toast.error(error.message)
  })
}
