import { Hero } from "@/components/landing/hero";
import { Steps } from "@/components/landing/steps";
import { Formats } from "@/components/landing/formats";
import { Pricing } from "@/components/landing/pricing";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Steps />
      <Formats />
      <Pricing />
      <Footer />
    </main>
  );
}
