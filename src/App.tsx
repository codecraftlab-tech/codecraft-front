import { Route, Routes } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { SimpleLayout } from "./layouts/Simple/SimpleLayout";
import { MainLayout } from "./layouts/Main/MainLayout";
import { Signup } from "./pages/SignUp/SignUp";
import { AuthenticationFactor } from "./pages/AuthenticationFactor/AuthenticationFactor";
import { Dashboard } from "./pages/Dashboard";
import { DashboardTutor } from "./pages/DashboardTutor/DashboardTutor";
import { DashboardAdmin } from "./pages/DashboardAdmin/DashboardAdmin";
import { Profile } from "./pages/Profile";
import { ForgotPassword } from "./pages/ForgotPassword";
import { ResetPassword } from "./pages/ResetPassword";
import { PrivateRoute } from "@/components/common/PrivateRoute";
import { TutorSignup } from "./pages/TutorSignUp/TutorSignUp";
import { Trails } from "./pages/Trails";
import { YourTracks } from "./pages/YourTracks";
import { NotFound } from "./pages/NotFound";
import { Trail } from "./pages/Trail";
import { Forum } from "./pages/Forum/Forum";
import { Course } from "./pages/Course";
import { Leveling } from "./pages/Leveling";
import { LevelingResult } from "./pages/LevelingResult/LevelingResult";
import { Courses } from "./pages/Courses";
import { Materials } from "./pages/Materials";


function App() {
  return (
    <>
      <Routes>
        {/* Rotas públicas que renderizam Header e Footer */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Landing />} />
          {/* Outras rotas públicas */}
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Rotas públicas que não renderizam Header e Footer */}
        <Route path="/login" element={<SimpleLayout />}>
          <Route index element={<Login />} />
        </Route>
        <Route path="/signup" element={<SimpleLayout />}>
          <Route index element={<Signup />} />
        </Route>
        <Route path="/tutorsignup" element={<SimpleLayout />}>
          <Route index element={<TutorSignup />} />
        </Route>
        <Route path="/dashboardtutor" element={<SimpleLayout />}>
          <Route index element={<DashboardTutor />} />
        </Route>
        <Route path="/dashboardadmin" element={<SimpleLayout />}>
          <Route index element={<DashboardAdmin />} />
        </Route>
        <Route path="/verify-code" element={<SimpleLayout />}>
          <Route index element={<AuthenticationFactor />} />
        </Route>
        <Route path="/forgot-password" element={<SimpleLayout />}>
          <Route index element={<ForgotPassword />} />
        </Route>
        <Route path="/reset-password" element={<SimpleLayout />}>
          <Route index element={<ResetPassword />} />
        </Route>

        {/* Rotas privadas com SimpleLayout */}
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<SimpleLayout />}>
            <Route index element={<Dashboard />} />
          </Route>
          <Route path="/trails" element={<SimpleLayout />}>
            <Route index element={<Trails />} />
          </Route>
          <Route path="/profile" element={<SimpleLayout />}>
            <Route index element={<Profile />} />
          </Route>
          <Route path="/your-tracks" element={<SimpleLayout />}>
            <Route index element={<YourTracks />} />
          </Route>
          <Route path="/trail/:id" element={<SimpleLayout />}>
            <Route index element={<Trail />} />
          </Route>
          <Route path="/forum" element={<SimpleLayout />}>
            <Route index element={<Forum />} />
          </Route>
          <Route path="/materials" element={<SimpleLayout />}>
            <Route index element={<Materials />} />
          </Route>
          <Route path="/DashboardTutor" element={<SimpleLayout />}>
            <Route index element={<DashboardTutor />} />
          </Route>
          <Route path="/courses" element={<SimpleLayout />}>
            <Route index element={<Courses />} />
          </Route>
          <Route path="/course/:id" element={<SimpleLayout />}>
            <Route index element={<Course />} />
          </Route>
          <Route path="/leveling/:id" element={<SimpleLayout />}>
            <Route index element={<Leveling />} />
          </Route>

          <Route path="/leveling-result" element={<SimpleLayout />}>
            <Route index element={<LevelingResult />} />
          </Route>
        </Route>  {/* <-- Tag de fechamento adicionada aqui! */}
      </Routes>
    </>
  );
}

export default App;