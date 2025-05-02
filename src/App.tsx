import { Route, Routes } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { SimpleLayout } from "./components/layouts/Simple/SimpleLayout";
import { MainLayout } from "./components/layouts/Main/MainLayout";
import { Signup } from "./pages/SignUp/SignUp";
import { AuthContextComponent } from "./contexts/AuthContext";
import { ResetPassword } from "./pages/ResetPassword";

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
          <Route path="/resetpassword" element={<SimpleLayout />}>
            <Route index element={<ResetPassword />} />
          </Route>
        </Routes>
      </AuthContextComponent>
    </>
  );
}

export default App;
