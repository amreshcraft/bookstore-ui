import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router/AppRouter";
import { useAuth } from "./auth/AuthContext";


export default function App() {
  const auth = useAuth();
  return (
    <RouterProvider router={router} context={{auth}} />
  )
}
