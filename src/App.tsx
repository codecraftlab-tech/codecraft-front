import { Route, Routes } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { SimpleLayout } from "./components/layouts/Simple/SimpleLayout";
import { MainLayout } from "./components/layouts/Main/MainLayout";
import { Signup } from "./pages/SignUp/SignUp";
import { AuthContextComponent } from "./contexts/AuthContext";
import { ForgotPasswordEmail } from "./components/common/ForgotPassword/ForgotPasswordEmail";
import { ForgotPassword} from "./components/common/ForgotPassword/ForgotPassword";
import { NewPassword } from "./components/common/ForgotPassword/NewPassword";

function App() {
  return (
    <>
      <AuthContextComponent>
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
          <Route path="/ForgotPasswordEmail" element={<SimpleLayout />}>
            <Route index element={<ForgotPasswordEmail />} />
          </Route>
          <Route path="/forgotpassword" element={<SimpleLayout />}>
            <Route index element={<ForgotPassword />} />
          </Route>
          <Route path="/newpassword" element={<SimpleLayout />}>
            <Route index element={<NewPassword />} />
          </Route>
        </Routes>
      </AuthContextComponent>
    </>
  );
}

export default App;
