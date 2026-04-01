import { useState } from "react";
import { useForm } from "react-hook-form";
import { InputField } from "@/components/common/InputField";
import { SelectField } from "@/components/common/SelectField/SelectField";
import { Button } from "@/components/common/Button";
import { Upload } from "lucide-react";
import { Header } from "@/components/common/Header";
import { WelcomeBannerTutor } from "@/components/Tutor/WelcomeBannerTutor/WelcomeBannerTutor";
import { CallToActionTutor } from "@/components/Tutor/CallToActionTutor/CallToActionTutor";
import { Footer } from "@/components/common/Footer";
import { useCreateTutor } from "@/hooks/useCreateTutor";
import { useCepLookup } from "@/hooks/useCepLookup";

interface TutorSignupFormData {
  name: string;
  email: string;
  cpf: string;
  birthDate: string;
  phoneNumber: string;
  profilePhoto: FileList;
  cep: string;
  state: string;
  city: string;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  linkedin: string;
  github: string;
  curriculum: FileList;
  trails: string[];
  courses: string[];
  languages: string[];
  weeklyAvailability: string[];
  paymentName: string;
  pixKey: string;
  terms: boolean;
}

export function TutorSignup() {
  const { register, handleSubmit, watch, setValue } = useForm<TutorSignupFormData>();
  const { createTutorWithFiles } = useCreateTutor();

  const [trails, setTrails] = useState<string[]>([]);
  const [courses, setCourses] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [weeklyAvailability, setWeeklyAvailability] = useState<string[]>([]);
  const cepValue = watch("cep");

  useCepLookup({ cep: cepValue, setValue });

  const onSubmit = async (data: TutorSignupFormData) => {
    if (!data.profilePhoto?.[0] || !data.curriculum?.[0]) {
      alert("Por favor, selecione foto de perfil e currículo.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("birthDate", data.birthDate);
      formData.append("email", data.email);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("country", "Brasil");
      formData.append("phoneNumber", data.phoneNumber || "");
      formData.append("weeklyAvailability", weeklyAvailability.join(","));
      formData.append("nameForPayment", data.paymentName);
      formData.append("paymentAddress", data.pixKey || "");
      trails.forEach(t => formData.append("activityAreas", t));
      courses.forEach(c => formData.append("activityAreas", c));
      languages.forEach(l => formData.append("knownLanguages", l));

      formData.append("image", data.profilePhoto[0]);
      formData.append("resume", data.curriculum[0]);

      await createTutorWithFiles(formData);
      alert("Tutor criado com sucesso!");
    } catch (err) {
      console.error(err);
      alert("Erro ao criar tutor: " + (err as any).message);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <WelcomeBannerTutor />
      <div className="w-full flex flex-col items-center pt-20" style={{ backgroundColor: "rgba(248,248,248,0.56)" }}>
        <div className="w-full max-w-7xl px-4">
          <h1 className="text-heading-4 md:text-heading-3 font-extrabold font-mono text-center mb-12" style={{ lineHeight: "initial", color: "#000000" }}>
            Cadastre-se para ser um tutor
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-12">
            <div className="flex flex-col md:flex-row w-full gap-32">
              <div className="flex-1 flex flex-col gap-6">
                <InputField placeholder="Digite seu nome completo" label="Nome" type="text" {...register("name")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <InputField placeholder="Digite seu email" label="Email" type="email" {...register("email")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <InputField placeholder="Digite seu CPF" label="CPF" type="text" {...register("cpf")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
              </div>

              <div className="flex-1 flex flex-col gap-6">
                <InputField placeholder="Data de nascimento" label="Data de Nascimento" type="date" {...register("birthDate")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <InputField placeholder="Digite seu telefone" label="Telefone" type="text" {...register("phoneNumber")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <div className="flex flex-col">
                  <label className="font-inter font-semibold mb-2">Foto de Perfil</label>
                  <label className="flex items-center justify-center border border-gray-300 rounded-lg h-20 p-4 bg-white cursor-pointer">
                    <Upload className="w-5 h-5 mr-2 text-gray-600" />
                    <span className="text-gray-600 font-medium">{watch("profilePhoto")?.[0]?.name || "Clique aqui para adicionar uma foto"}</span>
                    <input type="file" accept="image/*" {...register("profilePhoto")} className="hidden" />
                  </label>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row w-full gap-32">
              <div className="flex-1 flex flex-col gap-6">
                <InputField placeholder="Digite seu CEP" label="CEP" type="text" {...register("cep")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <InputField placeholder="Digite seu estado" label="Estado" type="text" {...register("state")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <InputField placeholder="Digite sua cidade" label="Cidade" type="text" {...register("city")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
              </div>
              <div className="flex-1 flex flex-col gap-6">
                <div className="flex gap-4">
                  <InputField placeholder="Digite sua rua" label="Rua" type="text" {...register("street")} className="flex-1 bg-white border border-gray-300 rounded-lg h-20 p-4" />
                  <InputField placeholder="Nº" label="Número" type="text" {...register("number")} className="flex-[0.2] bg-white border border-gray-300 rounded-lg h-20 p-4" />
                </div>
                <InputField placeholder="Digite seu bairro" label="Bairro" type="text" {...register("neighborhood")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <InputField placeholder="Digite o complemento" label="Complemento" type="text" {...register("complement")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
              </div>
            </div>

            <h2 className="text-2xl font-extrabold font-mono w-full mt-12">Perfil Profissional</h2>
            <div className="flex flex-col md:flex-row w-full gap-32">
              <div className="flex-1 flex flex-col gap-6">
                <InputField placeholder="Digite o link do seu LinkedIn" label="LinkedIn" type="text" {...register("linkedin")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <InputField placeholder="Digite o link do seu GitHub" label="GitHub" type="text" {...register("github")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <div className="flex flex-col">
                  <label className="font-inter font-semibold mb-2">Currículo</label>
                  <label className="flex items-center justify-center border border-gray-300 rounded-lg h-20 p-4 bg-white cursor-pointer">
                    <Upload className="w-5 h-5 mr-2 text-gray-600" />
                    <span className="text-gray-600 font-medium">{watch("curriculum")?.[0]?.name || "Clique aqui para adicionar seu currículo"}</span>
                    <input type="file" accept=".pdf,.doc,.docx" {...register("curriculum")} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-6">
                <SelectField label="Trilhas que deseja atuar" name="trails" options={["Front-end", "Back-end", "Data Science", "UX/UI"]} value={trails} onChange={setTrails} />
                <SelectField label="Cursos que deseja atuar" name="courses" options={["React", "Node.js", "Python", "Java"]} value={courses} onChange={setCourses} />
              </div>
            </div>

            <div className="flex flex-col md:flex-row w-full gap-32 mt-12">
              <div className="flex-1 flex flex-col gap-6">
                <h2 className="text-2xl font-extrabold font-mono mb-4">Disponibilidade</h2>
                <SelectField label="Idiomas" name="languages" options={["Português", "Inglês", "Espanhol", "Francês", "Alemão"]} value={languages} onChange={setLanguages} />
                <SelectField label="Disponibilidade Semanal" name="weeklyAvailability" options={["Segunda 2h","Segunda 4h","Terça 2h","Terça 4h","Quarta 2h","Quarta 4h","Quinta 2h","Quinta 4h","Sexta 2h","Sexta 4h"]} value={weeklyAvailability} onChange={setWeeklyAvailability} />
              </div>

              <div className="flex-1 flex flex-col gap-6">
                <h2 className="text-2xl font-extrabold font-mono mb-4">Pagamentos</h2>
                <InputField placeholder="Digite seu nome completo" label="Nome completo para pagamento" type="text" {...register("paymentName")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
                <InputField placeholder="Digite sua chave PIX" label="Chave PIX" type="text" {...register("pixKey")} className="bg-white border border-gray-300 rounded-lg h-20 p-4" />
              </div>
            </div>

            <div className="flex justify-center mt-12">
              <div className="flex items-center gap-4">
                <input type="checkbox" id="terms" {...register("terms")} className="w-8 h-8 border border-gray-300 rounded-[5px] cursor-pointer" />
                <label htmlFor="terms" className="text-xl font-extrabold font-mono text-center">
                  Aceitar <span className="underline text-[#1F64BF] cursor-pointer">Termos de uso e Política de Tutoria</span>
                </label>
              </div>
            </div>

            <div className="flex justify-center mt-6 mb-10">
              <Button type="submit" btn="btn" btnType="btn-gradient" font="font-mono" text="text-base">
                Confirmar dados
              </Button>
            </div>
          </form>
        </div>
      </div>

      <CallToActionTutor />
      <Footer />
    </div>
  );
}
