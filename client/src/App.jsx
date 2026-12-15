
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import StudentLayout from "./layouts/StudentLayout";

import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Announcements from "./pages/Announcements";
import SubmitRequest from "./pages/SubmitRequest";
import TrackRequest from "./pages/TrackRequest";

import AdminLogin from "./pages/AdminLogin";
import LecturerManagement from "./pages/admin/LecturerManagement";

import StudentRegister from "./pages/student/StudentRegister";
import StudentLogin from "./pages/student/StudentLogin";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentProfile from "./pages/student/StudentProfile";
import MyRequests from "./pages/student/MyRequests";

import Dashboard from "./pages/admin/Dashboard";
import ManageAnnouncements from "./pages/admin/ManageAnnouncements";
import ManageRequests from "./pages/admin/ManageRequests";

import LecturerLayout from "./layouts/LecturerLayout";

import LecturerLogin from "./pages/lecturer/LecturerLogin";
import LecturerDashboard from "./pages/lecturer/LecturerDashboard";
import LecturerProfile from "./pages/lecturer/LecturerProfile";
import LecturerAnnouncements from "./pages/lecturer/LecturerAnnouncements";

function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-5">
      <div className="bg-white p-8 rounded-xl shadow text-center max-w-md">
        <h1 className="text-3xl font-bold text-red-600">
          Access Denied
        </h1>

        <p className="text-slate-600 mt-3">
          You do not have permission to access this page.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold">404</h1>

        <p className="mt-3 text-slate-500">
          Page not found
        </p>

        <Link
          to="/"
          className="text-blue-600 mt-5 inline-block"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public pages */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />

          <Route
            path="/announcements"
            element={<Announcements />}
          />

          <Route
            path="/submit-request"
            element={<SubmitRequest />}
          />

          <Route
            path="/track-request"
            element={<TrackRequest />}
          />
        </Route>

        {/* Administrator login */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Lecturer authentication */}
        <Route
          path="/lecturer/login"
          element={<LecturerLogin />}
        />

        <Route
    path="/lecturer"
    element={
        <ProtectedRoute
            allowedRoles={["LECTURER"]}
            tokenKey="lecturerToken"
            userKey="lecturerUser"
            loginPath="/lecturer/login"
        />
    }
>
        <Route element={<LecturerLayout />}>
            <Route
                path="dashboard"
                element={<LecturerDashboard />}
            />

            <Route
                path="profile"
                element={<LecturerProfile />}
            />

            <Route
                path="announcements"
                element={<LecturerAnnouncements />}
            />
            </Route>
          </Route>

        {/* Student authentication */}
        <Route
          path="/student/register"
          element={<StudentRegister />}
        />

        <Route
          path="/student/login"
          element={<StudentLogin />}
        />

        {/* Student protected pages */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={["STUDENT"]}
              tokenKey="studentToken"
              userKey="studentUser"
              loginPath="/student/login"
            />
          }
        >
          <Route
            path="/student"
            element={<StudentLayout />}
          >
            <Route
              path="dashboard"
              element={<StudentDashboard />}
            />
            <Route
              path="profile"
              element={<StudentProfile />}
            />

            <Route
              path="requests"
              element={<MyRequests />}
            />
          </Route>
        </Route>

        {/* Administrator protected pages */}
        <Route
          element={
            <ProtectedRoute
              allowedRoles={["ADMIN", "SUPER_ADMIN"]}
              tokenKey="adminToken"
              userKey="authUser"
              loginPath="/admin/login"
            />
          }
        >
          <Route path="/admin" element={<AdminLayout />}>


            <Route
              index
              element={<Dashboard />}
            />

            <Route
              path="dashboard"
              element={<Dashboard />}
            />
            <Route
              path="lecturers"
              element={<LecturerManagement />}
            />

            <Route
              path="announcements"
              element={<ManageAnnouncements />}
            />

            <Route
              path="requests"
              element={<ManageRequests />}
            />

          </Route>
        </Route>

        {/* Unauthorized */}
        <Route
          path="/unauthorized"
          element={<Unauthorized />}
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
