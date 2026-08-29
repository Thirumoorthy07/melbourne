import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { About } from "@/components/site/About";
import { Courses } from "@/components/site/Courses";
import { Journey } from "@/components/site/Journey";
import { WhyUs } from "@/components/site/WhyUs";
import { Stats } from "@/components/site/Stats";
import { Experience } from "@/components/site/Experience";
import { Testimonials } from "@/components/site/Testimonials";
import { MelbourneExperience } from "@/components/site/MelbourneExperience";
import { CTA } from "@/components/site/CTA";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const title = "Melbourne English Academy | Speak Confidently. Succeed Globally.";
const description =
  "Melbourne English Academy helps students build confident English communication skills through practical, supportive and modern learning.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "Melbourne English Academy",
          description,
          slogan: "Speak Confidently. Succeed Globally.",
          areaServed: "Melbourne, Australia",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-ivory">
      <Nav />
      <main>
        <Hero />
        <Intro />
        <About />
        <Courses />
        <Journey />
        <WhyUs />
        <Stats />
        <Experience />
        <Testimonials />
        <MelbourneExperience />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
