import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/Footer";

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    content: "By accessing and using Tastio, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform.",
  },
  {
    title: "2. Use of Service",
    content: "Tastio is a restaurant discovery and reservation platform. You agree to use the service only for lawful purposes and in a manner that does not infringe the rights of others. You must be at least 13 years old to use our service.",
  },
  {
    title: "3. User Accounts",
    content: "You are responsible for maintaining the confidentiality of your account credentials. You are responsible for all activities that occur under your account. Notify us immediately at security@tastio.com if you suspect unauthorized access.",
  },
  {
    title: "4. Reservations & Bookings",
    content: "Tastio facilitates reservations between users and restaurants. We are not responsible for cancellations, changes, or disputes between users and restaurants. Please contact the restaurant directly for reservation changes.",
  },
  {
    title: "5. Reviews & Content",
    content: "By submitting reviews or content, you grant Tastio a non-exclusive, royalty-free license to use, display, and distribute your content. Reviews must be honest, accurate, and based on genuine experiences. Fraudulent or abusive reviews will be removed.",
  },
  {
    title: "6. Prohibited Activities",
    content: "You may not: use the service for any illegal purpose; post false, misleading, or defamatory content; attempt to gain unauthorized access to our systems; use automated tools to scrape or crawl our platform; or impersonate any person or entity.",
  },
  {
    title: "7. Intellectual Property",
    content: "All content, features, and functionality on Tastio — including text, graphics, logos, and software — are the exclusive property of Tastio Inc. and are protected by copyright and trademark laws.",
  },
  {
    title: "8. Limitation of Liability",
    content: "Tastio is provided 'as is' without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages arising from your use of the service, including but not limited to dining experiences at listed restaurants.",
  },
  {
    title: "9. Termination",
    content: "We reserve the right to suspend or terminate your account at any time for violations of these terms. You may also delete your account at any time through account settings.",
  },
  {
    title: "10. Governing Law",
    content: "These Terms are governed by the laws of the State of California, USA. Any disputes shall be resolved in the courts of San Francisco County, California.",
  },
];

export default function TermsPage() {
  return (
    <>
      <div className="px-4 md:px-8 py-3 bg-white border-b border-[#FFE8DC]">
        <Link href="/" className="inline-flex items-center gap-1.5 text-brand text-sm font-medium hover:underline">
          <ArrowLeft size={15} /> Back to home
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 py-12">
        <h1 className="text-[32px] font-bold text-[#1A1A1A] tracking-tight mb-2">Terms of Service</h1>
        <p className="text-[13px] text-[#BBB] mb-10">Last updated: January 1, 2026</p>

        <p className="text-[14px] text-[#666] leading-relaxed mb-8 bg-[#F0FDF8] border border-teal-100 rounded-2xl px-5 py-4">
          Please read these Terms of Service carefully before using Tastio. These terms govern your use of our platform and services.
        </p>

        <div className="space-y-8">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="text-[16px] font-bold text-[#1A1A1A] mb-2">{s.title}</h2>
              <p className="text-[14px] text-[#666] leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#FFF5F2] border border-brand-100 rounded-2xl px-5 py-4">
          <p className="text-[13px] text-[#666]">
            Questions about our Terms? Contact us at{" "}
            <a href="mailto:legal@tastio.com" className="text-brand font-semibold hover:underline">legal@tastio.com</a>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
