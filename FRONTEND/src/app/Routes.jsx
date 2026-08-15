import { createBrowserRouter } from "react-router-dom";
import ExpressionPage from "../features/Expression/pages/ExpressionPage";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ExpressionPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  }

]);