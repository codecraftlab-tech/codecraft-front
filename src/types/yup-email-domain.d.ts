import { StringSchema } from "yup";

declare module "yup" {
  interface StringSchema<TType = string, TContext = any, TDefault = undefined, TFlags extends "" | "d" = ""> {
    emailDomain(message?: string): this;
  }
}
