
import Body from "./main/Body";

import { Routes, Route, useLocation } from "react-router-dom";
import CaseStudy from "./main/CaseStudy";
import FloatingActionDock from "./components/FloatingActionDock";
import DetailModal from "./components/common/DetailModal";
import RoamingTortoise from "./components/RoamingTortoise";
import { AudienceProvider } from "./context/AudienceContext";
import { SiteUIProvider } from "./context/SiteUIContext";

import ProjectForm from "./main/ProjectForm";
// import AdminRoute from "./routes/AdminRoute";
import Dashboard from "./pages/admin/ Dashboard";
import Projects from "./pages/admin/Projects";
import AddProject from "./pages/admin/ AddProject";
import EditProject from "./pages/admin/EditProject";
import Login from "./pages/Login";
import Signup from "./pages/Signup"
import { Toaster } from "react-hot-toast";
import AboutManage from "./pages/admin/AboutManage";
import TeamManage from "./pages/admin/TeamManage";
import FaqsMange from "./pages/admin/FaqsMange";
import AdminUsers from "./pages/admin/AdminUsers";
import ProtectedRoute from "./components/ProtectedRoute";
import Partnership from "./pages/Partnership";
import Navbar from "./components/Navbar/Navbar";
import Service from "./main/Service";
import Footer from "./components/layout/ Footer";
import CEO from "./main/CEO";
import RemoteWork from "./components/remote/RemoteWork";
import Aproch from "./components/our-aproch/Aproch";
import WebSaasDevelopment from "./pages/WebSaasDevelopment";
import MobileAppDevelopment from "./pages/MobileAppDevelopment";
import CloudDigitalGrowth from "./pages/CloudDigitalGrowth";


function App() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/form" ||
    location.pathname === "/login" ||
    location.pathname === "/signup";

  const hideFooter =
    location.pathname.startsWith("/admin") ||
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/form" ||
    location.pathname === "/partnership" ||
    location.pathname === "/web-saas-development" ||
    location.pathname === "/mobile-app-development" ||
    location.pathname === "/cloud-digital-growth";

  const hideChatbot =
    location.pathname.startsWith("/admin") ||
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <AudienceProvider>
      <SiteUIProvider>
        <div className="relative min-h-screen w-full overflow-hidden">
          
          <div className="relative z-10">
            <Toaster position="top-center" />

            {!hideNavbar && <Navbar />}

            <Routes>
              <Route path="/" element={<Body />} />
              <Route path="/service" element={<Service />} />
              <Route
                path="/web-saas-development"
                element={<WebSaasDevelopment />}
              />
              <Route
                path="/mobile-app-development"
                element={<MobileAppDevelopment />}
              />
              <Route
                path="/cloud-digital-growth"
                element={<CloudDigitalGrowth />}
              />
              <Route path="/why-choose-us" element={<RemoteWork />} />
              <Route path="/our-approach" element={<Aproch />} />
              <Route path="/case-study" element={<CaseStudy />} />
              <Route path="/form" element={<ProjectForm />} />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/projects"
                element={
                  <ProtectedRoute>
                    <Projects />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/about"
                element={
                  <ProtectedRoute>
                    <AboutManage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/team"
                element={
                  <ProtectedRoute>
                    <TeamManage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/faqs"
                element={
                  <ProtectedRoute>
                    <FaqsMange />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/projects/add"
                element={
                  <ProtectedRoute>
                    <AddProject />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/projects/edit/:id"
                element={
                  <ProtectedRoute>
                    <EditProject />
                  </ProtectedRoute>
                }
              />

              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/partnership" element={<Partnership />} />
              <Route path="/ceo" element={<CEO />} />
            </Routes>

            <DetailModal />
            <RoamingTortoise />
            {!hideChatbot && <FloatingActionDock />}
            {!hideFooter && <Footer />}
          </div>
        </div>
      </SiteUIProvider>
    </AudienceProvider>
  );
}

export default App;
 
