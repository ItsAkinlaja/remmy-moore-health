import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import FAQSection from "@/components/FAQSection";
import { faqs } from "@/data/faqs";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export const metadata = {
  title: "FAQ – Home Health Care Questions Answered | Rockmart, GA",
  description:
    "Common questions about home health care in Rockmart, GA. Learn about Medicaid & Medicare coverage, caregiver qualifications, how to get started, and what to expect from Remmy Moore Home Health Care.",
  alternates: {
    canonical: "https://www.remmymoorehealth.com/faq",
  },
  openGraph: {
    title: "Home Health Care FAQ – Rockmart & Polk County, GA",
    description:
      "Get answers about home health care services, insurance, and eligibility in Rockmart, GA. Remmy Moore Home Health Care Agency LLC.",
    url: "https://www.remmymoorehealth.com/faq",
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Find Answers to Your Questions"
        image="https://ik.imagekit.io/scmchurch/national-cancer-institute-tl447mekwuQ-unsplash.jpg?updatedAt=1778872749039"
        hideBreadcrumb
        titleSize="sm"
      />
      <FAQSection />
      <Footer />
      <FloatingCTA />
    </main>
  );
}
