import { createBrowserRouter } from "react-router-dom";
import ExpressionPage from "../features/Expression/pages/ExpressionPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ExpressionPage />,
  }
]);