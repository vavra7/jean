import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { fetchAuthUrl, fetchDriveStatus, handleCallback } from "./api"

export function useAuthenticate() {
  return useMutation({
    mutationFn: fetchAuthUrl,
    onSuccess: result => {
      window.location.assign(result.url)
    },
    onError: error => toast.error(error.message)
  })
}

export function useCompleteAuth() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (code: string) => handleCallback(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["google-drive-status"] })
      toast.success("Google Drive connected")
    },
    onError: error => toast.error(error.message)
  })
}

export function useDriveStatus() {
  return useQuery({
    queryKey: ["google-drive-status"],
    queryFn: fetchDriveStatus
  })
}
