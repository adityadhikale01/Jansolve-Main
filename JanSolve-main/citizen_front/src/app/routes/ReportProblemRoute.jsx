import ReportProblem from "../../pages/ReportProblem/ReportProblem.jsx";
import { ReportProblemAction } from "../../actions/reportProblemAction.jsx";
import { challengeLoader } from "../../loaders/challengeLoader.jsx";
import ProtectedRoute from "../../auth/ProtectedRoute.jsx";

export const ReportProblemRoutes = [
  {
    path: "/issues/new",
    element: (
      <ProtectedRoute>
        <ReportProblem />
      </ProtectedRoute>
    ),
    loader: challengeLoader,
    action: ReportProblemAction,
  },
];