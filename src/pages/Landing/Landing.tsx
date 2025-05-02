import { WhoIsItFor } from "@/components/Landing/WhoIsItFor";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner/WelcomeBanner";
import { Tracks } from "@/components/Landing/Tracks";
import { FeedbackPage } from "@/components/Landing/FeedbackPage/FeedbackPage";
import { AboutUs } from "@/components/Landing/AboutUs";
import { BecomeTutor } from "@/components/Landing/BecomeTutor/BecomeTutor";
import { Faq } from "@/components/Landing/Faq";
import { CallToAction } from "@/components/Landing/CallToAction";
import { ForgotPassword } from "@/components/ForgotPassword/ForgotPassword";
import { ForgotPasswordEmail } from "@/components/ForgotPassword/ForgotPasswordEmail";
import { NewPassword } from "@/components/ForgotPassword/NewPassword";

export function Landing() {
  return (
    <main data-testid="app-landing">
      <WelcomeBanner />
      <ForgotPassword />
      <ForgotPasswordEmail />
      <NewPassword />
      <FeedbackPage />
      <WhoIsItFor />
      <Tracks />
      <AboutUs />
      <BecomeTutor />
      <Faq />
      <CallToAction />
    </main>
  );
}