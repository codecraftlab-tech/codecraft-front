import { useEffect } from "react";
import { FieldValues, UseFormSetValue, Path } from "react-hook-form";

interface UseCepLookupProps<T extends FieldValues> {
  cep: string | undefined;
  setValue: UseFormSetValue<T>;
}

export function useCepLookup<T extends FieldValues>({ cep, setValue }: UseCepLookupProps<T>) {
  useEffect(() => {
    if (!cep) return;

    const cleanCep = cep.toString().replace(/\D/g, "");

    if (cleanCep.length !== 8) return;

    fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
      .then(res => res.json())
      .then(data => {
        if (!data.erro) {
          setValue("state" as Path<T>, data.uf || "");
          setValue("city" as Path<T>, data.localidade || "");
          setValue("street" as Path<T>, data.logradouro || "");
          setValue("neighborhood" as Path<T>, data.bairro || "");
        }
      })
      .catch(err => console.error(err));
  }, [cep, setValue]);
}
