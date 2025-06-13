import pythonIcon from "@/assets/icons/python.png";
import jsIcon from "@/assets/icons/javascript-logo.png";
import springIcon from "@/assets/icons/spring.png";
import unityIcon from "@/assets/icons/unity.png";
import { Button } from "../../common/Button";

type Certificate = {
  icon: string;
  title: string;
  hours: string;
};

const certificates: Certificate[] = [
  { icon: pythonIcon, title: "python", hours: "45h" },
  { icon: jsIcon, title: "JavaScript", hours: "60h" },
  { icon: springIcon, title: "Spring", hours: "85h" },
  { icon: unityIcon, title: "Unity", hours: "25h" },
];

export function Certificates() {
  return (
    <div className="flex flex-col gap-6 px-7 py-9 bg-[#30333E] rounded-xl border border-blue-600">
      {certificates.map((cert) => (
        <div key={cert.title} className="flex items-center justify-between bg-white rounded-xl p-6 w-full">
          <div className="flex items-center gap-4">
            <img src={cert.icon} alt={`${cert.title} icon`} className="w-22 h-22" />
            <div className="flex flex-col gap-2">
              <span className="text-black font-mono font-bold text-heading-6">{cert.title}</span>
              <span className="text-gray-600 font-inter text-md">{cert.hours}</span>
            </div>
          </div>
          <div className="">
            <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "10px 24px" }}>
              Certificado
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
