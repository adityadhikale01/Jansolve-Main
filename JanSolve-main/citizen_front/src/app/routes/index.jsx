import { authRoutes } from "./authRoutes.jsx";
import { MyReportsRoutes } from "./MyReportsRoutes.jsx";
import { ReportProblemRoutes } from "./ReportProblemRoute.jsx";
import { NearbyIssuesRoutes } from "./NearbyIssuesRoutes.jsx";
import HomePage from "../../pages/HomePage/HomePage.jsx";

export const routes = [
  {
    index: true,
    element: <HomePage />,
  },
  ...authRoutes, 
  ...ReportProblemRoutes,
  ...MyReportsRoutes,
  ...NearbyIssuesRoutes,
  {
    path: "*",
    element: <div>404</div>,
  },
];