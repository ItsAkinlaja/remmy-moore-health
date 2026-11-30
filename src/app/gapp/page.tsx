import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import FloatingCTA from "@/components/FloatingCTA";
import Image from "next/image";
import {
  Stethoscope,
  Heart,
  AlertTriangle,
  Users,
  CheckCircle,
  Phone,
  Printer,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Georgia Pediatric Program (GAPP) Home Nursing – Rockmart, GA | Remmy Moore",
  description:
    "Remmy Moore Healthcare Agency LLC is a licensed, Georgia Medicaid-enrolled GAPP provider serving medically fragile children in Polk, Paulding, Cobb, Cherokee, Floyd, Bartow, Douglas, Gwinnett, DeKalb, and Fulton counties. Call (678) 599-4557.",
  alternates: { canonical: "https://www.remmymoorehealth.com/gapp" },
  openGraph: {
    title: "Georgia Pediatric Program (GAPP) Home Nursing – Rockmart, GA | Remmy Moore",
    description:
      "Remmy Moore Healthcare Agency LLC is a licensed, Georgia Medicaid-enrolled GAPP provider serving medically fragile children in Polk, Paulding, Cobb, Cherokee, Floyd, Bartow, Douglas, Gwinnett, DeKalb, and Fulton counties. Call (678) 599-4557.",
    url: "https://www.remmymoorehealth.com/gapp",
  },
};

const services = [
  {
    icon: Stethoscope,
    title: "Skilled Nursing (RN/LPN)",
    desc: "Registered and Licensed Practical Nurses providing skilled clinical care in the home.",
  },
  {
    icon: Heart,
    title: "Personal Care Services",
    desc: "CNA and personal care aides assisting with daily living activities and hygiene.",
  },
  {
    icon: AlertTriangle,
    title: "Trach / Vent Cases",
    desc: "Subject to clinical assessment and availability of appropriately trained nursing staff. Please call before faxing a tracheostomy or ventilator referral.",
  },
  {
    icon: Users,
    title: "Respite Care",
    desc: "Temporary relief for family caregivers, delivered by qualified GAPP-approved staff.",
  },
];

const counties = [
  "Polk","Paulding","Cobb","Cherokee",
  "Floyd","Bartow","Douglas","Gwinnett","DeKalb","Fulton",
];

const steps = [
  "Call (678) 599-4557 or fax (678) 530-1012 with the referral details.",
  "We review county, care needs, and verify Medicaid status — working with the family and ordering physician as needed.",
  "Care begins only after required approvals are in place and staffing is confirmed.",
];

const referralItems = [
  "Contact name and phone (with permission to contact)",
  "County",
  "Adult or child",
  "Referring clinician (if applicable)",
  "Care needs and equipment",
  "Expected discharge date (if inpatient)",
  "Requested schedule",
  "For GAPP: active Medicaid status and ordering physician",
];

export default function GappPage() {
  return (
    <>
      <Navbar />

      <PageHero
        title="Georgia Pediatric Program (GAPP)"
        subtitle="Skilled Home Nursing for Medically Fragile Children"
        image="https://ik.imagekit.io/scmchurch/WhatsApp%20Image%202026-11-30%20at%2017.59.10.jpeg"
        hideBreadcrumb={false}
        titleSize="sm"
        overlayOpacity={0.82}
      />

      {/* Section 1 — Intro */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Licensed GAPP Provider in Georgia
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-5">
            In addition to adult home health care and private-pay services, Remmy Moore Healthcare
            Agency LLC is a licensed, insured, Georgia Medicaid-enrolled provider for the Georgia
            Pediatric Program (GAPP).
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            We accept new GAPP referrals for medically fragile children and youth under 21 who need
            skilled nursing and/or personal care support at home. Families choose their GAPP provider
            — Georgia Medicaid decides eligibility and authorized hours.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="tel:+16785994557"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call (678) 599-4557
            </a>
            <div className="inline-flex items-center gap-2 border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold">
              <Printer className="w-4 h-4" />
              Fax: (678) 530-1012
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Services grid */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">
            What We Provide Under GAPP
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
              >
                <service.icon className="w-8 h-8 text-blue-600 mb-4" aria-hidden="true" />
                <h3 className="font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Counties Served */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Counties We Serve</h2>
            <p className="text-slate-600">
              We currently serve 10 Georgia counties for both adult home health and GAPP referrals.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-14">
            {counties.map((county) => (
              <span
                key={county}
                className="px-5 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm border border-blue-200"
              >
                {county}
              </span>
            ))}
          </div>

          {/* Flyer image below counties */}
          <div className="relative w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://ik.imagekit.io/scmchurch/Remmy%20Moore%20Healthcare%20Agency%20Showcase.png"
              alt="Georgia Pediatric Program (GAPP) — Remmy Moore Healthcare Agency LLC"
              width={800}
              height={450}
              sizes="(max-width: 768px) 100vw, 768px"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Section 4 — How to Refer */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">
            How to Make a GAPP Referral
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {i + 1}
                </div>
                <p className="text-slate-300 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mt-10">
            <p className="text-amber-800 text-sm leading-relaxed">
              ⚠ A referral does not guarantee GAPP approval, authorized hours, or a start date.
              Availability is confirmed based on the patient&apos;s location, care requirements, and
              requested schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5 — What to Include */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            What to Include When You Refer
          </h2>
          <p className="text-slate-600 mb-8">
            Please send securely — phone or fax only. Do not email patient details.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
            {referralItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="text-blue-500 w-5 h-5 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 6 — Contact / CTA strip */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-10">
            Ready to Refer or Have Questions?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="flex flex-col items-center gap-3">
              <Phone className="w-8 h-8 text-white/80" aria-hidden="true" />
              <a href="tel:+16785994557" className="text-white font-semibold text-lg hover:underline">
                (678) 599-4557
              </a>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Printer className="w-8 h-8 text-white/80" aria-hidden="true" />
              <div className="text-white font-semibold text-lg">(678) 530-1012</div>
              <div className="text-white/70 text-sm">Fax</div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Mail className="w-8 h-8 text-white/80" aria-hidden="true" />
              <a href="mailto:info@remmymoorehealth.com" className="text-white font-semibold text-lg hover:underline break-all">
                info@remmymoorehealth.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </>
  );
}
