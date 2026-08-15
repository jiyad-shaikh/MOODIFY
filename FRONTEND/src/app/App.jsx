import { RouterProvider } from "react-router-dom";
import { router } from "./Routes";
import '../features/shared/styles/global.scss';
import '../features/auth/auth.context';
import { AuthProvider } from "../features/auth/auth.context";

function App() {
  return (
  <AuthProvider>
      <RouterProvider router={router} />
  </AuthProvider>
  )
}

export default App;