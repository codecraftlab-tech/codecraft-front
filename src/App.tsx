import { Route, Routes } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { SimpleLayout } from "./components/layouts/Simple/SimpleLayout";
import { MainLayout } from "./components/layouts/Main/MainLayout";
import { Signup } from "./pages/SignUp/SignUp";
import { AutenticationFactor } from "./pages/AutenticationFactor/AutenticationFactor";
import { ForgotPasswordEmail } from "./components/common/ForgotPassword/ForgotPasswordEmail";
import { NewPassword } from "./components/common/ForgotPassword/NewPassword";
import { Dashboard } from "./pages/Dashboard";
import { Profile } from './pages/Profile';

function App() {
  return (
    <>
      <Routes>
        {/* Rotas que renderizam Header e Footer */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Landing />} />
        </Route>

        {/* Rotas que não renderizam Header e Footer */}
        <Route path="/login" element={<SimpleLayout />}>
          <Route index element={<Login />} />
        </Route>
        <Route path="/signup" element={<SimpleLayout />}>
          <Route index element={<Signup />} />
        </Route>
        <Route path="/AutenticationFactor" element={<SimpleLayout />}>
          <Route index element={<AutenticationFactor />} />
        </Route>
        <Route path="/ForgotPasswordEmail" element={<SimpleLayout />}>
          <Route index element={<ForgotPasswordEmail />} />
        </Route>
        <Route path="/NewPassword" element={<SimpleLayout />}>
          <Route index element={<NewPassword />} />
        </Route>
        <Route path="/dashboard" element={<SimpleLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
        <Route path="/profile" element={<SimpleLayout />}>
          <Route index element={<Profile />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
