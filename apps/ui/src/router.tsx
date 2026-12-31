import { createBrowserRouter, Navigate } from "react-router"

import { RootLayout } from "@/shared/layouts/root"
import { AiProvidersPage } from "@/routes/ai-providers/ai-providers"
import { ChatPage } from "@/routes/chat/chat"
import { GoogleDrivePage } from "@/routes/google-drive/google-drive"
import { IngestionPage } from "@/routes/ingestion/ingestion"
import { LandingPage } from "@/routes/landing/landing"
import { SecretsPage } from "@/routes/secrets/secrets"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: "secrets", element: <SecretsPage /> },
      { path: "ai-providers", element: <AiProvidersPage /> },
      { path: "chat", element: <ChatPage /> },
      { path: "google-drive", element: <GoogleDrivePage /> },
      { path: "ingestion", element: <IngestionPage /> },
      { path: "*", element: <Navigate to="/" replace /> }
    ]
  }
])
