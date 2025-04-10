import { WhoIsItFor } from "@/components/Landing/WhoIsItFor";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner/WelcomeBanner";
import { Tracks } from "@/components/Landing/Tracks";
import { FeedbackPage } from "@/components/Landing/AboutUs/FeedbackPage";
export function Landing() {
  return (
    <main data-testid="app-landing">
      <WelcomeBanner />
      <WhoIsItFor />
      <Tracks />
      <FeedbackPage />
    </main>
  );
}
