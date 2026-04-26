import { BrowserRouter, Routes, Route } from "react-router-dom";
import StartInterview from "./pages/StartInterview";
import Interview from "./pages/Interview";
import Summary from "./pages/Summary";

// Theme page imports
import AppLayout from "./layout/AppLayout.jsx";
import Home from "./pages/Dashboard/Home.jsx";
import SignIn from "./pages/AuthPages/SignIn.jsx";
import SignUp from "./pages/AuthPages/SignUp.jsx";
import ForgotPassword from "./pages/AuthPages/ForgotPassword.jsx";
import ResetPassword from "./pages/AuthPages/ResetPassword.jsx";

import NotFound from "./pages/OtherPage/NotFound.jsx";

import Recorder from "./pages/Recorder";
import LandingPage from "./pages/LandingPage";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleBasedRoute from "./components/RoleBasedRoute";

import UserProfiles from "./pages/UserProfiles.jsx";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* <Route element={<AppLayout />}> */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin/start-interview" element={<StartInterview />} />
          <Route path="/recorder" element={<Recorder />} />

          <Route path="/admin/interview" element={<Interview />} />
          <Route path="/admin/summary" element={<Summary />} />

          <Route index path="/admin/dashboard" element={<Home />} />
          <Route path="/admin/profile" element={<UserProfiles />} />


          {/* Role-Based Route */}
          {/* <Route
            path="/admin/dashboard"
            element={
              <RoleBasedRoute role="ADMIN">
                <Home />
              </RoleBasedRoute>
            }
          /> */}

          {/* Others Page */}
          {/* <Route path="/profile" element={<UserProfiles />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/blank" element={<Blank />} /> */}

          {/* Forms */}
          {/* <Route path="/form-elements" element={<FormElements />} /> */}

          {/* Tables */}
          {/* <Route path="/basic-tables" element={<BasicTables />} /> */}

          {/* Ui Elements */}
          {/* <Route path="/alerts" element={<Alerts />} />
          <Route path="/avatars" element={<Avatars />} />
          <Route path="/badge" element={<Badges />} />
          <Route path="/buttons" element={<Buttons />} />
          <Route path="/images" element={<Images />} />
          <Route path="/videos" element={<Videos />} /> */}

          {/* Charts */}
          {/* <Route path="/line-chart" element={<LineChart />} />
          <Route path="/bar-chart" element={<BarChart />} /> */}

        </Route>

        {/* Auth Layout */}
        <Route path="/login" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Page Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
