import { WhoIsItFor } from "@/components/Landing/WhoIsItFor";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner/WelcomeBanner";
import { Tracks } from "@/components/Landing/Tracks";
import { FeedbackPage } from "@/components/Landing/FeedbackPage/FeedbackPage";
import { AboutUs } from "@/components/Landing/AboutUs";
import { BecomeTutor } from "@/components/Landing/BecomeTutor/BecomeTutor";
import { Faq } from "@/components/Landing/Faq";
import { CallToAction } from "@/components/Landing/CallToAction";

export function Landing() {
  return (
    <main data-testid="app-landing">
      <WelcomeBanner />
      <WhoIsItFor />
      <Tracks />
      <AboutUs />
      <FeedbackPage />
      <BecomeTutor />
      <Faq />
      <CallToAction />
    </main>
  );
}
