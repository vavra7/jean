import { NavLink, Outlet, RouterProvider, createBrowserRouter } from "react-router"
import { cn } from "@/lib/utils"
import { ChatPage } from "@/pages/chat"
import { FilesPage } from "@/pages/files"
import { IngestPage } from "@/pages/ingest"

function Layout() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 px-6 py-12">
      <header className="flex flex-col gap-2">
        <nav className="flex gap-4 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              cn(
                "font-medium underline-offset-4 hover:underline",
                isActive ? "text-foreground underline" : "text-muted-foreground"
              )
            }
          >
            Ingest file
          </NavLink>
          <NavLink
            to="/files"
            className={({ isActive }) =>
              cn(
                "font-medium underline-offset-4 hover:underline",
                isActive ? "text-foreground underline" : "text-muted-foreground"
              )
            }
          >
            Files
          </NavLink>
          <NavLink
            to="/chat"
            className={({ isActive }) =>
              cn(
                "font-medium underline-offset-4 hover:underline",
                isActive ? "text-foreground underline" : "text-muted-foreground"
              )
            }
          >
            Chat
          </NavLink>
        </nav>
      </header>
      <Outlet />
    </main>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <IngestPage /> },
      { path: "/files", element: <FilesPage /> },
      { path: "/chat", element: <ChatPage /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App