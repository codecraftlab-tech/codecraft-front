import { Route, Routes } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { SimpleLayout } from "./layouts/Simple/SimpleLayout";
import { MainLayout } from "./layouts/Main/MainLayout";
import { Signup } from "./pages/SignUp/SignUp";
import { AuthenticationFactor } from "./pages/AuthenticationFactor/AuthenticationFactor";
import { Dashboard } from "./pages/Dashboard";
import { Profile } from "./pages/Profile";
import { ForgotPassword } from "./pages/ForgotPassword";
import { ResetPassword } from "./pages/ResetPassword";
import { PrivateRoute } from "@/components/common/PrivateRoute";
import { DiscoverTracks } from "./pages/DiscoverTracks/DiscoverTracks";
import { YourTracks } from "./pages/YourTracks/YourTracks";
import { NotFound } from "./pages/NotFound";
import { SelectCourse } from "./pages/SelectCourse/SelectCourse";
import { Forum } from "./pages/Forum/Forum";
import { Lesson } from "./pages/Lesson";
import { Leveling } from "./pages/Leveling";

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
          <Route path="/discovertrail" element={<SimpleLayout />}>
            <Route index element={<DiscoverTracks />} />
          </Route>
          <Route path="/profile" element={<SimpleLayout />}>
            <Route index element={<Profile />} />
          </Route>
          <Route path="/yourtracks" element={<SimpleLayout />}>
            <Route index element={<YourTracks />} />
          </Route>
          <Route path="/selectcourse" element={<SimpleLayout />}>
            <Route index element={<SelectCourse />} />
          </Route>
          <Route path="/forum" element={<SimpleLayout />}>
          <Route index element={<Forum />} />
        </Route>
          <Route path="/lesson/:id" element={<SimpleLayout />}>
            <Route index element={<Lesson />} />
          </Route>
          <Route path="/leveling" element={<SimpleLayout />}>
            <Route index element={<Leveling />} />
          </Route>
          </Route>
      </Routes>
    </>
  );
}

export default App;
