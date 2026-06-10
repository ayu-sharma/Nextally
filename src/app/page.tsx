import {
  Nav,
  Hero,
  Stats,
  ProblemSolution,
  Features,
  How,
  Gst,
  Security,
  Pricing,
  Faq,
  Cta,
  Footer,
} from "@/components/landing";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Stats />
        <ProblemSolution />
        <Features />
        <How />
        <Gst />
        <Security />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
