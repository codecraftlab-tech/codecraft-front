import { useContext, useState } from "react";
import mascote from "@/assets/images/MASCOTE.png";
import logo from "@/assets/icons/LOGO_PNG.png";
import { InputField } from "@/components/common/InputField";
import { Button } from "@/components/common/Button";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import googleIcon from "@/assets/icons/google-1.png";
import gitHubIcon from "@/assets/icons/GIT-ICON.png";
import { ParticlesBackground } from "@/components/common/ParticlesBackground/ParticlesBackground.jsx";
import { Link } from "react-router-dom";
import { api } from "@/services/api";
import { AuthContext } from "@/contexts/AuthContext";
import bgImage from "@/assets/images/Login_BG_BLUR.png";

const TypedParticlesBackground = ParticlesBackground as React.ComponentType<{
  id: string;
  backgroundImage?: string;
}>;

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { setLoggedInUser } = useContext(AuthContext);
  const [form, setForm] = useState({
    usernameOrEmail: "",
    password: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    e.preventDefault();
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.usernameOrEmail.match(emailRegex)) {
      toast.error("Formato de e-mail inválido");
      return;
    }

    try {
      const response = await api.post("/api/auth/login", form);
      setLoggedInUser({ ...response.data });
      localStorage.setItem("loggedInUser", JSON.stringify(response.data));
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      toast.error("E-mail ou senha incorreto!");
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-blue-900 to-indigo-900">
      <div>
        <Toaster />
      </div>
      <TypedParticlesBackground id="particles" backgroundImage={bgImage} />
      <div
        className="hidden md:flex md:w-3/5 text-white flex-row items-center justify-center px-10 py-12 gap-15"
        style={{ zIndex: 0 }}
      >
        <div>
          <h2 className="text-heading-2 font-bold mb-4 font-mono">
            Bem-vindo de volta!
          </h2>
          <p className="mb-6 max-w-md font-inter text-heading-5">
            Continue de onde parou e avance no seu aprendizado com foco, prática
            e apoio da comunidade CodeCraft.
          </p>
        </div>
        <div className="-mr-30">
          <img className="w-126" src={mascote} alt="mascote camaleão" />
        </div>
      </div>

      <div
        className="w-full md:w-2/5 flex items-center justify-center bg-white "
        style={{
          clipPath:
            "polygon(80px 0, 100% 0, 100% 100%, 80px 100%, 0 calc(100% - 80px), 0 80px)",
        }}
      >
        <div className="w-full max-w-lg">
          <div className="flex items-center justify-center mb-6">
            <Link to="/">
              <img src={logo} alt="Logo CodeCraft" className="w-56" />
            </Link>
          </div>
          <h1 className="text-heading-4 font-bold mb-12 text-center font-mono">
            Bem-vindo(a) de volta!
          </h1>
          <form onSubmit={handleSubmit} className="max-w-sm mx-auto">
            <InputField
              label="E-mail"
              type="email"
              placeholder="Digite seu email"
              name="usernameOrEmail"
              onChange={handleChange}
              value={form.usernameOrEmail}
            />
            <InputField
              label="Senha"
              type="password"
              placeholder="Digite sua senha"
              showToggle
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            <div className="text-left mb-8">
              <Link to="/ForgotPasswordEmail">
                <p className="text-sm text-gray-400 underline font-inter hover:text-blue-600">
                  Esqueci minha senha
                </p>
              </Link>
            </div>
            <Button
              btn="btn"
              btnType="btn-gradient"
              font="font-mono"
              text="text-large"
              style={{ width: "100%" }}
              type="submit"
            >
              Entrar
            </Button>
            <p className="mt-8 font-inter text-center text-sm text-gray-400">
              Ainda não tem uma conta?{" "}
              <Link to={"/signup"}>
                <span className="text-blue-600 font-semibold underline">
                  Cadastre-se
                </span>
              </Link>
            </p>
            <div className="flex justify-center gap-6 mt-10">
              <Button
                btn="btn"
                btnType="btn-gradient-border p-0.5 bg-gradient-to-r from-orange-500 via-green-400 to-blue-600 rounded-full h-14 w-40"
                font="font-mono"
                text="text-large"
                src={googleIcon}
                gradientBorder
                url="/"
              >
                Google
              </Button>
              <Button
                btn="btn"
                btnType="btn-gradient-border p-0.5 bg-gradient-to-r from-blue-600 via-green-400 to-orange-500 rounded-full h-14 w-40"
                font="font-mono"
                text="text-large"
                src={gitHubIcon}
                gradientBorder
                url="/"
              >
                GitHub
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
