import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/Footer";

const SECTIONS = [
  {
    title: "1. Information We Collect",
    content: "We collect information you provide directly to us, such as when you create an account (name, email, password), make a reservation, or contact us for support. We also collect usage data such as pages visited, search queries, and device information.",
  },
  {
    title: "2. How We Use Your Information",
    content: "We use the information we collect to provide, maintain, and improve our services; process reservations and transactions; send you notifications about your bookings; and communicate with you about products, services, and promotions.",
  },
  {
    title: "3. Information Sharing",
    content: "We do not sell, trade, or rent your personal information to third parties. We may share your information with restaurants when you make a reservation, and with service providers who assist in our operations under strict confidentiality agreements.",
  },
  {
    title: "4. Data Security",
    content: "We use industry-standard encryption (HTTPS/TLS) to protect your data in transit. Passwords are hashed using bcrypt and never stored in plain text. We regularly audit our security practices to maintain the highest protection standards.",
  },
  {
    title: "5. Cookies",
    content: "We use cookies and similar tracking technologies to improve your experience on our platform. You can control cookie settings through your browser. Disabling cookies may affect some features of the service.",
  },
  {
    title: "6. Your Rights",
    content: "You have the right to access, update, or delete your personal information at any time. You can do this through your account settings or by contacting us at privacy@tastio.com. We will respond to your request within 30 days.",
  },
  {
    title: "7. Changes to This Policy",
    content: "We may update this Privacy Policy from time to time. We will notify you of any significant changes by email or a prominent notice on our website. Continued use of Tastio after changes constitutes acceptance of the updated policy.",
  },
  {
    title: "8. Contact Us",
    content: "If you have any questions about this Privacy Policy, please contact us at privacy@tastio.com or write to us at Tastio Inc., 123 Food Street, San Francisco, CA 94102.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <div className="px-4 md:px-8 py-3 bg-white border-b border-[#FFE8DC]">
        <Link href="/" className="inline-flex items-center gap-1.5 text-brand text-sm font-medium hover:underline">
          <ArrowLeft size={15} /> Back to home
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 py-12">
        <h1 className="text-[32px] font-bold text-[#1A1A1A] tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-[13px] text-[#BBB] mb-10">Last updated: January 1, 2026</p>

        <p className="text-[14px] text-[#666] leading-relaxed mb-8 bg-brand-50 border border-brand-100 rounded-2xl px-5 py-4">
          At Tastio, we take your privacy seriously. This policy explains how we collect, use, and protect your personal information when you use our platform.
        </p>

        <div className="space-y-8">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="text-[16px] font-bold text-[#1A1A1A] mb-2">{s.title}</h2>
              <p className="text-[14px] text-[#666] leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
