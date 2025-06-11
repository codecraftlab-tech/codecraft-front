import { WhoIsItFor } from "@/components/Landing/WhoIsItFor";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner";
import { Tracks } from "@/components/Landing/Tracks";
import { FeedBack } from "@/components/Landing/FeedBack";
import { AboutUs } from "@/components/Landing/AboutUs";
import { BecomeTutor } from "@/components/Landing/BecomeTutor";
import { Faq } from "@/components/Landing/Faq";
import { CallToAction } from "@/components/Landing/CallToAction";
import { FramerMotion } from "@/components/Landing/FramerMotion/FramerMotion";
import { ScrollUp } from "@/components/Landing/ScrollUp/ScrollUp";

export function Landing() {
  return (
    <main data-testid="app-landing">
      <WelcomeBanner />

      <FramerMotion>
        <WhoIsItFor />
      </FramerMotion>
      <FramerMotion delay={0.1}>
        <Tracks />
      </FramerMotion>
      <FramerMotion delay={0.2}>
        <AboutUs />
      </FramerMotion>
      <FramerMotion delay={0.3}>
        <FeedBack />
      </FramerMotion>
      <FramerMotion delay={0.4}>
        <BecomeTutor />
      </FramerMotion>
      <FramerMotion delay={0.5}>
        <Faq />
      </FramerMotion>
      <FramerMotion delay={0.6}>
        <CallToAction />
      </FramerMotion>

      <ScrollUp />
    </main>
  );
}
