import { cn } from "cn"
import { HardDriveIcon } from "lucide-react"
import { useEffect, useRef } from "react"
import { useSearchParams } from "react-router"

import { Button } from "@/shared/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/shared/components/card"
import { Skeleton } from "@/shared/components/skeleton"
import { Spinner } from "@/shared/components/spinner"

import { useAuthenticate, useCompleteAuth, useDriveStatus } from "./hooks"

export function GoogleDrivePage() {
  const [searchParams] = useSearchParams()
  const code = searchParams.get("code")
  const { data, isLoading } = useDriveStatus()
  const authenticate = useAuthenticate()
  const completeAuth = useCompleteAuth()
  const hasHandledCallback = useRef(false)

  useEffect(() => {
    if (code && !hasHandledCallback.current) {
      hasHandledCallback.current = true
      completeAuth.mutate(code)
      window.history.replaceState(null, "", "/google-drive")
    }
  }, [code, completeAuth])

  const isPending = authenticate.isPending || completeAuth.isPending

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Google Drive</CardTitle>
        <CardDescription>
          Connect your Google Drive account to sync files.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {isLoading ? (
          <Skeleton className="h-4 w-32" />
        ) : (
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "size-2 rounded-full",
                data?.connected ? "bg-green-500" : "bg-red-500"
              )}
            />
            <span className="text-sm">
              {data?.connected ? "Connected" : "Not connected"}
            </span>
          </div>
        )}
        <Button disabled={isPending} onClick={() => authenticate.mutate()}>
          {isPending ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <HardDriveIcon data-icon="inline-start" />
          )}
          Authenticate with Google
        </Button>
      </CardContent>
    </Card>
  )
}
