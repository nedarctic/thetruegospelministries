'use client';

import { urbanist } from "../fonts";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again later.");

      setFormData({ name: "", email: "", message: "" });
      setStatus("success");
    } catch (error) {
      setStatus("error");
      if (error instanceof Error) setErrorMsg(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start bg-black min-h-screen pt-40 gap-12 px-6 lg:px-0">
      <div className="text-center text-white max-w-2xl flex flex-col items-center justify-center gap-4">
        <p className={`${urbanist.className} font-black text-3xl md:text-6xl text-white`}>Have questions? We&apos;ve got answers </p>
        <p className={`${urbanist.className} font-bold text-xl`}>We&apos;re here to listen and walk with you. Reach out and let us connect in faith and purpose.</p>
      </div>

      <div className="w-11/12 max-w-2xl bg-white rounded-2xl p-6 lg:p-12 shadow-xl">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label htmlFor="name" className={`${urbanist.className} text-sm text-black font-bold flex flex-col gap-1`}>Full name
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className={`px-4 py-2 rounded-lg border border-black text-black placeholder-gray-600 ${urbanist.className}`}
          /></label>
          <label htmlFor="email" className={`${urbanist.className} text-sm text-black font-bold flex flex-col gap-1`}>Email
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className={`px-4 py-2 rounded-lg border border-black text-black placeholder-gray-600 ${urbanist.className}`}
          /></label>
          <label htmlFor="message" className={`${urbanist.className} text-sm text-black font-bold flex flex-col gap-1`}>Message
          <textarea
            name="message"
            id="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={6}
            required
            className={`px-4 py-2 rounded-lg border border-black text-black placeholder-gray-600 resize-none ${urbanist.className}`}
          /></label>
          <button
            type="submit"
            disabled={status === "loading"}
            className={`bg-black text-white py-2 px-6 rounded-xl font-bold ${urbanist.className}`}
          >
            {status === "loading" ? "Sending..." : "Send Message"}
          </button>
          {status === "success" && <p className={`${urbanist.className} text-green-600`}>Message sent successfully!</p>}
          {status === "error" && <p className="text-red-600">{errorMsg}</p>}
        </form>
      </div>
      
    </div>
  );
}
