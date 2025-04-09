import { WhoIsItFor } from "@/components/Landing/WhoIsItFor";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner/WelcomeBanner";

export function Landing() {
  return (
    <main data-testid="app-landing">
      <WelcomeBanner />
      <WhoIsItFor />
    </main>
  );
}
