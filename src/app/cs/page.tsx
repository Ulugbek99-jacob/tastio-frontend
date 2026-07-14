"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, MessageCircle, Mail, Phone, ChevronDown, Send, CheckCircle, Megaphone } from "lucide-react";
import { useQuery, useMutation } from "@apollo/client";
import { Footer } from "@/components/layout/Footer";
import { GET_FAQS, GET_NOTICES, SEND_CONTACT_MESSAGE } from "@/graphql/queries";
import { clsx } from "clsx";

const SUBJECTS = [
  "General Inquiry",
  "Reservation Issue",
  "Restaurant Listing",
  "Account Problem",
  "Report Incorrect Info",
  "Other",
];

export default function HelpCenterPage() {
  const { data: faqData, loading: faqLoading } = useQuery(GET_FAQS);
  const { data: noticeData } = useQuery(GET_NOTICES);

  const [form, setForm] = useState({ name: "", email: "", subject: SUBJECTS[0], message: "" });
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const [sendMessage, { loading: sending }] = useMutation(SEND_CONTACT_MESSAGE, {
    onCompleted: () => { setSent(true); setForm({ name: "", email: "", subject: SUBJECTS[0], message: "" }); },
    onError: (e) => setFormError(e.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!form.name || !form.email || !form.message) return setFormError("Please fill in all fields.");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailOk) return setFormError("Please enter a valid email address.");
    sendMessage({ variables: form });
  };

  const faqs = faqData?.faqs ?? [];
  const notices = noticeData?.notices ?? [];

  return (
    <>
      <div className="px-4 md:px-8 py-3 bg-white border-b border-[#FFE8DC]">
        <Link href="/" className="inline-flex items-center gap-1.5 text-brand text-sm font-medium hover:underline">
          <ArrowLeft size={15} /> Back to home
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <h1 className="text-[32px] font-bold text-[#1A1A1A] tracking-tight mb-2">Help Center</h1>
        <p className="text-[15px] text-[#888] mb-10">Find answers to common questions or contact our support team.</p>

        {/* Notices */}
        {notices.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Megaphone size={16} className="text-brand" />
              <h2 className="text-[18px] font-bold text-[#1A1A1A]">Announcements</h2>
            </div>
            <div className="space-y-3">
              {notices.map((n: any) => (
                <div key={n._id} className="bg-brand-50 border border-brand-100 rounded-2xl px-5 py-4">
                  <p className="text-[14px] font-semibold text-[#1A1A1A] mb-1">{n.title}</p>
                  <p className="text-[13px] text-[#666] leading-relaxed">{n.content}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact cards */}
        <section className="mb-10">
          <h2 className="text-[18px] font-bold text-[#1A1A1A] mb-4">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: <Mail size={20} className="text-brand" />, title: "Email", value: "support@tastio.com", sub: "Reply within 24h", href: "mailto:support@tastio.com" },
              { icon: <Phone size={20} className="text-teal-600" />, title: "Phone", value: "+1 800 TASTIO", sub: "Mon–Fri 9am–6pm", href: "tel:+18008278460" },
              { icon: <MessageCircle size={20} className="text-amber-500" />, title: "Live Chat", value: "Chat with us", sub: "Available 24/7", href: "#contact-form" },
            ].map((c) => (
              <a
                key={c.title}
                href={c.href}
                className="bg-white border border-[#EEE8E4] rounded-2xl p-5 hover:border-brand-200 hover:shadow-[0_8px_24px_rgba(255,77,0,0.07)] transition-all block"
              >
                <div className="mb-3">{c.icon}</div>
                <p className="text-[13px] font-semibold text-[#1A1A1A]">{c.title}</p>
                <p className="text-[13px] text-brand mt-0.5 font-medium">{c.value}</p>
                <p className="text-[11px] text-[#AAA] mt-1">{c.sub}</p>
              </a>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-[18px] font-bold text-[#1A1A1A] mb-5">Frequently Asked Questions</h2>
          {faqLoading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-14 bg-white border border-[#EEE8E4] rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {faqs.map((faq: any) => (
                <div key={faq._id} className="bg-white border border-[#EEE8E4] rounded-2xl overflow-hidden transition-all">
                  <button
                    onClick={() => setOpenFaq(openFaq === faq._id ? null : faq._id)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-[14px] text-[#1A1A1A] hover:text-brand transition-colors"
                  >
                    {faq.question}
                    <ChevronDown
                      size={16}
                      className={clsx("text-[#BBB] transition-transform duration-200 shrink-0 ml-3", openFaq === faq._id && "rotate-180")}
                    />
                  </button>
                  {openFaq === faq._id && (
                    <div className="px-5 pb-4 text-[13px] text-[#666] leading-relaxed border-t border-[#F5F0EE] pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Contact Form */}
        <section id="contact-form">
          <h2 className="text-[18px] font-bold text-[#1A1A1A] mb-2">Send us a message</h2>
          <p className="text-[13px] text-[#AAA] mb-6">We'll get back to you within 24 hours.</p>

          {sent ? (
            <div className="bg-teal-50 border border-teal-100 rounded-2xl p-8 text-center">
              <CheckCircle size={40} className="text-teal-500 mx-auto mb-3" />
              <p className="text-[16px] font-bold text-[#1A1A1A] mb-1">Message sent!</p>
              <p className="text-[13px] text-[#888]">We'll reply to your email within 24 hours.</p>
              <button
                onClick={() => setSent(false)}
                className="mt-5 text-sm text-brand font-semibold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#EEE8E4] rounded-2xl p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#555] mb-1.5">Full name</label>
                  <input
                    className="input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#555] mb-1.5">Email</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#555] mb-1.5">Subject</label>
                <select
                  className="input"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                >
                  {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#555] mb-1.5">Message</label>
                <textarea
                  className="input resize-none"
                  rows={5}
                  placeholder="Describe your issue or question in detail..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {formError && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="btn-primary w-full justify-center"
              >
                <Send size={15} />
                {sending ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </section>
      </div>

      <Footer />
    </>
  );
}
