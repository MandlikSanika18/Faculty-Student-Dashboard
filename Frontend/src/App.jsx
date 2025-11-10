import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import CreateOpportunityForm from "./components/CreateOpportunityForm";
import { AuthProvider } from "./context/AuthContext";
import AuthenticatedRoute from "./components/AuthenticatedRoute";
import MyApplications from "./pages/MyApplications";
import ApplyForm from "./components/ApplyForm";
import FacultyApplications from "./pages/FacultyApplications";
import ProjectDashboard from "./pages/ProjectDashboard";
import Analytics from "./pages/Analytics";
import NotificationsComponent from "./pages/Notification";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/student/dashboard"
            element={
              <AuthenticatedRoute
                element={<StudentDashboard />}
                allowedRoles={["student"]}
              />
            }
          />

          <Route
            path="/faculty-dashboard"
            element={
              <AuthenticatedRoute
                element={<FacultyDashboard />}
                allowedRoles={["faculty"]}
              />
            }
          />

          <Route
            path="/faculty/create-opportunity"
            element={
              <AuthenticatedRoute
                element={<CreateOpportunityForm />}
                allowedRoles={["faculty"]}
              />
            }
          />

          <Route
            path="/opportunities/:opportunityId/apply"
            element={
              <AuthenticatedRoute
                element={<ApplyForm />}
                allowedRoles={["student"]}
              />
            }
          />

          <Route
            path="/student/applications"
            element={
              <AuthenticatedRoute
                element={<MyApplications />}
                allowedRoles={["student"]}
              />
            }
          />
          <Route
            path="/faculty/applications"
            element={
              <AuthenticatedRoute
                element={<FacultyApplications />}
                allowedRoles={["faculty"]}
              />
            }
          />

          <Route
            path="/faculty/projects"
            element={
              <AuthenticatedRoute
                element={<ProjectDashboard />}
                allowedRoles={["faculty"]}
              />
            }
          />
          <Route
            path="/faculty/analytics"
            element={
              <AuthenticatedRoute
                element={<Analytics />}
                allowedRoles={["faculty"]}
              />
            }
          />
          <Route
            path="/student/notifications"
            element={
              <AuthenticatedRoute
                element={<NotificationsComponent />}
                allowedRoles={["student"]}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
