import { Link } from "react-router-dom";
import logo from "../../../assets/icons/LOGO_SVG.svg";

export function Header() {
  return (
    <>
      <header data-testid="app-header" className="flex justify-between px-8 border-b border-gray-200 shadow-sm">
        <div>
          <Link to="#">
            <img src={logo} alt="CodeCraft Logo" className="w-48" />
          </Link>
        </div>

        <div className="flex items-center">
          <nav className="hidden md:flex">
            <ul className="flex gap-10 text-large">
              <Link to="#">
                <li className="relative group">
                  <span className="text-gray-800">Trilhas</span>
                  <span className="absolute left-1/2 bottom-0 w-0 h-0.5 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:left-0 group-hover:w-full"></span>
                </li>
              </Link>
              <Link to="#">
                <li className="relative group">
                  <span className="text-gray-800">Para Empresas</span>
                  <span className="absolute left-1/2 bottom-0 w-0 h-0.5 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:left-0 group-hover:w-full"></span>
                </li>
              </Link>
              <Link to="#">
                <li className="relative group">
                  <span className="text-gray-800">Seja um Tutor</span>
                  <span className="absolute left-1/2 bottom-0 w-0 h-0.5 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:left-0 group-hover:w-full"></span>
                </li>
              </Link>
            </ul>
          </nav>
        </div>

        <div className="flex items-center">
          <Link to="#">
            <button className="btn btn-gradient font-mono text-large">Login</button>
          </Link>
        </div>
      </header>
    </>
  );
}
