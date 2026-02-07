"use client";
import { supabase } from "@/lib/supabaseClient";
import { useState, ChangeEvent, FormEvent } from "react";

type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

const initialState: ContactFormData = {
  name: "",
  email: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>(initialState);
  const [loading, setLoading] = useState<boolean>(false);
  const [sent, setSent] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

 const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);
  setSent(false);

  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  setLoading(false);

  if (!res.ok) {
    alert("Something went wrong ❌");
    return;
  }

  setSent(true);
  setFormData(initialState);
};


  return (
    <section id="contact" className="relative w-full overflow-hidden bg-gradient-to-br from-[#1b0f2e] via-[#3b1a6e] to-[#6d28d9] py-24 px-4">
      
      {/* Glow effects */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-purple-500/30 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        
        {/* Text Content */}
        <div className="text-white">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Let’s build something  
            <span className="block bg-gradient-to-r from-purple-300 to-indigo-300 bg-clip-text text-transparent">
              amazing together
            </span>
          </h2>

          <p className="mt-6 max-w-md text-white/80">
            Have an idea, a project, or just want to connect?  
            Drop a message and I’ll get back to you shortly.
          </p>

          <div className="mt-10 space-y-4 text-sm text-white/80">
            <p>📧 your@email.com</p>
            <p>🌍 Available worldwide</p>
          </div>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl"
        >
          <div>
            <label className="text-sm text-white/80">Name</label>
            <input
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="mt-2 w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label className="text-sm text-white/80">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label className="text-sm text-white/80">Message</label>
            <textarea
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className="mt-2 w-full resize-none rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <button
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {sent && (
            <p className="text-center text-sm text-green-300">
              ✅ Message sent successfully
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
