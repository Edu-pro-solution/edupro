import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import About from "./pages/About";
import AdminDashboard from "./pages/AdminDashboard";
import All from "./pages/All";
import Ask from "./pages/Ask";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import Download from "./pages/Download";
import Exam from "./pages/Exam";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Practice from "./pages/Practice";
import PracticeExam from "./pages/PracticeExam";
import Pricing from "./pages/Pricing";
import Question from "./pages/Question";
import Recommend from "./pages/Recommend";
import Register from "./pages/Register";
import Services from "./pages/Services";
import Study from "./pages/Study";
import Notification from "./pages/Notification";
import AllNoti from "./pages/AllNoti";
import History from "./pages/History";
import ResultHistory from "./pages/ResultHistory";
import BreakHistory from "./pages/BreakHistory";
import Activate from "./pages/Activate";
import Payment from "./pages/Payment";
import Topic from "./pages/Topic";
import Start from "./pages/Start";
import PerHistory from "./pages/PerHistory";
import StudyMat from "./pages/StudyMat";
import { AuthContext, AuthProvider } from "./contexts/AuthContext";
import { SidebarProvider } from "./pages/SidebarProvider";

// Reads the guest flag and login state on every render, including after navigation
const useCanAccess = () => {
  const { user } = useContext(AuthContext);
  return !!user || localStorage.getItem("guestMode") === "true";
};

// Wraps protected pages. useLocation makes it re-check on each navigation.
const RequireAccess = ({ children }) => {
  const canAccess = useCanAccess();
  useLocation(); // subscribes this component to route changes

  return canAccess ? children : <Navigate to="/cbt/home" replace />;
};

// Sends signed-in or guest users from Home straight to the dashboard
const HomeOrRedirect = () => {
  const canAccess = useCanAccess();
  useLocation();

  return canAccess ? <Navigate to="/cbt/dashboard" replace /> : <Home />;
};

const CbtRoutes = () => (
  <Routes>
    <Route index element={<HomeOrRedirect />} />
    <Route path="home" element={<HomeOrRedirect />} />
    <Route
      path="dashboard"
      element={
        <RequireAccess>
          <Dashboard />
        </RequireAccess>
      }
    />

    <Route path="recommendation" element={<Recommend />} />
    <Route path="ask" element={<Ask />} />
    <Route path="study" element={<Study />} />
    <Route path="study-material" element={<StudyMat />} />
    <Route path="practice" element={<Practice />} />
    <Route path="practice-exam" element={<PracticeExam />} />
    <Route path="practice-for-utme" element={<All />} />
    <Route path="dashboards" element={<AdminDashboard />} />
    <Route path="notification" element={<Notification />} />
    <Route path="all-notification" element={<AllNoti />} />
    <Route path="result-history" element={<ResultHistory />} />
    <Route path="result-history-breakdown" element={<BreakHistory />} />
    <Route path="performance-history" element={<PerHistory />} />
    <Route path="history" element={<History />} />
    <Route path="start-test" element={<Start />} />
    <Route path="start-exam" element={<Exam />} />
    <Route path="question" element={<Question />} />
    <Route path="topic" element={<Topic />} />
    <Route path="activate" element={<Activate />} />
    <Route path="payment" element={<Payment />} />

    <Route path="about" element={<About />} />
    <Route path="service" element={<Services />} />
    <Route path="download" element={<Download />} />
    <Route path="pricing" element={<Pricing />} />
    <Route path="contact" element={<Contact />} />

    <Route path="login" element={<Login />} />
    <Route path="register" element={<Register />} />

    {/* Unknown /cbt/... paths go to the CBT home page */}
    <Route path="*" element={<Navigate to="/cbt/home" replace />} />
  </Routes>
);

const CbtApp = () => (
  <AuthProvider>
    <SidebarProvider>
      <CbtRoutes />
    </SidebarProvider>
  </AuthProvider>
);

export default CbtApp;