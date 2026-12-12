
import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Announcements from "./pages/Announcements";
import SubmitRequest from "./pages/SubmitRequest";
import TrackRequest from "./pages/TrackRequest";
import AdminLogin from "./pages/AdminLogin";

import Dashboard from "./pages/admin/Dashboard";
import ManageAnnouncements from "./pages/admin/ManageAnnouncements";
import ManageRequests from "./pages/admin/ManageRequests";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public routes */}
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

        {/* Admin login */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Protected admin routes */}
        <Route element={<ProtectedRoute />}>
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
              path="announcements"
              element={<ManageAnnouncements />}
            />

            <Route
              path="requests"
              element={<ManageRequests />}
            />
          </Route>
        </Route>

        {/* Unknown routes */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-5xl font-bold">404</h1>
                <p className="mt-3 text-slate-500">
                  Page not found
                </p>
                <a href="/" className="text-blue-600 mt-5 inline-block">
                  Return home
                </a>
              </div>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
