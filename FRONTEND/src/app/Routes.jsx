import { createBrowserRouter } from "react-router-dom";

import DashboardPage from "../features/Dashboard/pages/DashboardPage";
import ExpressionPage from "../features/Expression/pages/ExpressionPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardPage />,
  },
  {
    path: "/detect",
    element: <ExpressionPage />,
  },
]);