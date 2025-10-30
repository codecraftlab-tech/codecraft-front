import { Link } from 'react-router-dom';
import { User } from "@/interfaces/User";
import { Button } from "../../common/Button";
import dashCamaleao from "@/assets/images/camaleao-dash.png";

interface UserWelcomeProps {
  user: User | null;
}

export function UserWelcome({ user }: UserWelcomeProps) {
  return (
    <>
      <div className="w-full md:col-span-2 lg:col-span-2 rounded-lg bg-white flex">
        <div className="flex flex-col items-left justify-center py-8 pl-20  gap-4 w-2/3">
          <h1 className="text-heading-2 font-extrabold font-mono">Olá, {user?.name ? user.name.split(" ")[0] : "Aluno"}!</h1>
          <p className="text-2xl font-inter">Você tem 3 novas tarefas, tem muito trabalho para hoje! Então vamos começar!</p>
          <div className="w-50">
            <Link to="/your-tracks" style={{ width: "100%" }}>
              <Button
                btn="btn"
                btnType="btn-gradient"
                font="font-mono"
                text="text-large"
              // Não precisamos mais do type="submit"
              >
                Revisar
              </Button>
            </Link>
          </div>
        </div>
        <div className="w-1/3 flex items-center justify-center -mt-20 -ml-10">
          <img className="w-126" src={dashCamaleao} alt="mascote camaleão" />
        </div>
      </div>
    </>
  );
}
