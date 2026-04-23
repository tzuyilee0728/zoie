import Hero from "@/components/Hero";
import TwoHatProblem from "@/components/TwoHatProblem";
import FounderStory from "@/components/FounderStory";
import TheFix from "@/components/TheFix";
import WhoItsFor from "@/components/WhoItsFor";
import SocialProof from "@/components/SocialProof";
import WaitlistPerks from "@/components/WaitlistPerks";
import ShareToClimb from "@/components/ShareToClimb";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { getSignupCount } from "@/app/actions/waitlist";

export default async function Landing({ referredBy }: { referredBy: string | null }) {
  let count = 0;
  try {
    count = await getSignupCount();
  } catch {
    count = 0;
  }
  return (
    <main>
      <Hero referredBy={referredBy} signupCount={count} />
      <TwoHatProblem />
      <FounderStory />
      <TheFix />
      <WhoItsFor />
      <SocialProof signupCount={count} />
      <WaitlistPerks />
      <ShareToClimb referredBy={referredBy} />
      <FAQ />
      <Footer />
    </main>
  );
}
