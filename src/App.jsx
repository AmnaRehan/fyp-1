import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useApp } from "./AppContext.jsx";
import Navbar, { AuthNav } from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Landing from "./pages/Landing.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Analyze from "./pages/Analyze.jsx";
import Recording from "./pages/Recording.jsx";
import Analyzing from "./pages/Analyzing.jsx";
import Result from "./pages/Result.jsx";
import Report from "./pages/Report.jsx";
import History from "./pages/History.jsx";
import Profile from "./pages/Profile.jsx";
import About from "./pages/About.jsx";
import Pricing from "./pages/Pricing.jsx";
import Support from "./pages/Support.jsx";

function RequireAuth({ children }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/signin" replace />;
  return children;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isAuth = pathname === "/signin" || pathname === "/signup";
  const noNav = pathname === "/onboarding";
  return (
    <>
      {isAuth ? <AuthNav /> : !noNav && <Navbar />}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/onboarding" element={<RequireAuth><Onboarding /></RequireAuth>} />
        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/analyze" element={<RequireAuth><Analyze /></RequireAuth>} />
        <Route path="/record" element={<RequireAuth><Recording /></RequireAuth>} />
        <Route path="/analyzing" element={<RequireAuth><Analyzing /></RequireAuth>} />
        <Route path="/result" element={<RequireAuth><Result /></RequireAuth>} />
        <Route path="/report" element={<RequireAuth><Report /></RequireAuth>} />
        <Route path="/history" element={<RequireAuth><History /></RequireAuth>} />
        <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/support" element={<Support />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!noNav && !isAuth && <Footer />}
    </>
  );
}
