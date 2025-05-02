import { ForgotPassword } from "@/components/common/ForgotPassword/ForgotPassword";
import { ForgotPasswordEmail } from "@/components/common/ForgotPassword/ForgotPasswordEmail";
import { NewPassword } from "@/components/common/ForgotPassword/NewPassword";
import { Header } from "@/components/common/Header";

export function ResetPassword() {
  return (
    <>
      <Header />
      <ForgotPassword />
      <ForgotPasswordEmail />
      <NewPassword />
    </>
  );
}
