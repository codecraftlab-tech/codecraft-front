import { Link } from "react-router-dom";
import logo from "../../../assets/icons/LOGO_SVG.svg";
import { Button } from "../Button";

export function Header() {
  return (
    <>
      <header
        data-testid="app-header"
        className="flex justify-between pl-8 pr-4 border-b border-gray-200 shadow-sm"
      >
        <div>
          <Link to="#">
            <img src={logo} alt="CodeCraft Logo" className="w-64" />
          </Link>
        </div>

        <div className="flex items-center">
          <nav className="hidden md:flex">
            <ul className="flex gap-12 text-large font-inter font-medium">
              <Link to="#">
                <li className="relative group">
                  <span>Trilhas</span>
                  <span className="absolute left-1/2 bottom-0 w-0 h-0.5 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:left-0 group-hover:w-full"></span>
                </li>
              </Link>
              <Link to="#">
                <li className="relative group">
                  <span>Para Empresas</span>
                  <span className="absolute left-1/2 bottom-0 w-0 h-0.5 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:left-0 group-hover:w-full"></span>
                </li>
              </Link>
              <Link to="#">
                <li className="relative group">
                  <span>Seja um Tutor</span>
                  <span className="absolute left-1/2 bottom-0 w-0 h-0.5 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:left-0 group-hover:w-full"></span>
                </li>
              </Link>
            </ul>
          </nav>
        </div>

        <div className="flex items-center">
          <Link to="#">
            <Button
              btn="btn"
              btnType="btn-gradient"
              font="font-mono"
              text="text-large"
            >
              Login
            </Button>
          </Link>
        </div>
      </header>
    </>
  );
}
