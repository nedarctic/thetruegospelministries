'use client';

import { urbanist, poppins } from "../fonts";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import GetInvolvedModal from "./GetInvolvedModal";
import NewsletterModal from "./NewsLetterModal";

export const Footer = () => {

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success] = useState(false);

    const [isNewsletterModalOpen, setIsNewsletterModalOpen] = useState(false);
    const [newsletterState, setNewsletterState] = useState<"loading" | "success" | "error">("loading");

    const [isGetInvolvedModalOpen, setIsGetInvolvedModalOpen] = useState(false);

    const toggleGetInvolvedModal = () => {
        setIsGetInvolvedModalOpen(!isGetInvolvedModalOpen)
    }

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsNewsletterModalOpen(true);
        setNewsletterState("loading");
        setLoading(true);
        setError(""); // clear previous error

        try {
            const response = await fetch("/api/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data?.error || "Failed to subscribe. Please try again.");
            }

            setEmail("");
            setNewsletterState("success");
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message || "Something went wrong");
            } else {
                setError("Something went wrong");
            }
            setNewsletterState("error");
        } finally {
            setLoading(false);
        }
    };

return (
    <footer className="bg-black w-full flex flex-col items-center justify-center">
        {/* Subscribe section */}
        <div className="flex flex-col md:flex md:flex-row gap-10 bg-white w-10/12 rounded-xl md:rounded-4xl mt-20 min-h-[400px] items-center justify-center py-12 px-8 md:p-10">
            <div className="w-full md:w-1/2 flex items-center justify-center">
                <div className="flex flex-col gap-4 w-full sm:w-1/2 md:w-3/4">
                    <div>
                        <p className={`${urbanist.className} hidden md:flex font-bold text-lg md:text-2xl text-black`}>Subscribe to</p>
                        <p className={`${urbanist.className} hidden font-bold md:flex text-lg md:text-2xl text-black`}>Our Newsletter.</p>
                        <p className={`${urbanist.className} md:hidden font-bold text-lg md:text-2xl text-black`}>Subscribe to Our Newsletter.</p>
                    </div>
                    <p className={`${urbanist.className} font-semibolc text-sm md:text-md text-black`}>Sign up to receive uplifting messages, ministry updates, upcoming events, and powerful testimonies, delivered straight to your inbox. Let’s grow together in faith and purpose.</p>
                </div>
            </div>
            <div className="w-full sm:w-1/2 gap-6 flex flex-col">
                <p className={`${urbanist.className} font-bold text-md md:text-xl text-black`}>Stay Connected to What God is Doing.</p>
                <form onSubmit={handleSubscribe} className="flex flex-col lg:flex lg:flex-row gap-2 md:gap-4 md:w-full">
                    <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className={`p-4 text-black border-2 border-black rounded-md md:rounded-lg placeholder-gray-600 ${urbanist.className} font-normal text-black w-full lg:w-2/3 text-[14px] md:text-md`}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className={`${urbanist.className} text-white bg-black p-4 font-semibold flex justify-center items-center text-[12px] md:text-md rounded-md w-full lg:w-1/3 md:rounded-lg`}
                    >
                        {loading ? "Subscribing..." : "Subscribe Now"}
                    </button>
                </form>
                <div className="md:flex gap-2">
                    <p className={`${urbanist.className} font-normal text-black text-sm`}>By Subscribing, you agree to our <Link href={"/privacy-policy"} className={`md:text-lg text-sm ${urbanist.className} font-bold text-black underline`}>Pivacy Policy</Link></p>
                </div>
                {success && <p className={`text-green-500 text-sm ${urbanist.className}`}>✅ Subscription successful!</p>}
                {error && <p className={`text-red-500 text-sm ${urbanist.className}`}>{error}</p>}
            </div>
        </div>
        {isNewsletterModalOpen && (
            <NewsletterModal
                isOpen={isNewsletterModalOpen}
                closeModal={() => setIsNewsletterModalOpen(false)}
                state={newsletterState}
                errorMessage={error}
            />
        )}

        {/* Links */}
        <div className="lg:flex lg:flex-row flex flex-col justify-center gap-10 md:gap-20 items-center w-11/12 mt-10 min-h-[300px]">
            <Image src={"/truegospelwhitelogo.svg"} alt="Logo at the footer section" width={220} height={200} className="hidden md:flex"></Image>
            <div className="flex flex-col gap-2 md:gap-4 text-center lg:text-start">
                <h1 className={`underline font-bold underline-offset-2 ${urbanist.className} text-[14px] sm:text-lg md:text-xl text-white`}>Main Menu</h1>
                <div className="flex flex-col gap-2 md:gap-4">
                    <Link href={"/"} className={`${urbanist.className} text-sm md:text-md text-white`}>Home</Link>
                    <Link href={"/about"} className={`${urbanist.className} text-sm md:text-md text-white`}>About Us</Link>
                    <Link href={"/calendar"} className={`${urbanist.className} text-sm md:text-md text-white`}>Our Calendar</Link>
                    <Link href={"/staffandleaders"} className={`${urbanist.className} text-sm md:text-md text-white`}>Our Staff and Leaders</Link>
                    <Link href={"/locations"} className={`${urbanist.className} text-sm md:text-md text-white`}>Our Locations</Link>
                </div>
            </div>
            {/* <div className="flex flex-col gap-2 md:gap-4 text-center lg:text-start">
                <h1 className={`underline font-bold underline-offset-2 ${urbanist.className} text-[14px] sm:text-lg md:text-xl text-white`}>Resources</h1>
                <div className="flex flex-col gap-2 md:gap-4">
                    <Link href={"/resources/sermons"} className={`${urbanist.className} text-sm md:text-md text-white`}>Sermons</Link>
                    <Link href={"/resources/events"} className={`${urbanist.className} text-sm md:text-md text-white`}>Events</Link>
                    <Link href={"/resources/blogs"} className={`${urbanist.className} text-sm md:text-md text-white`}>Blogs</Link>
                    <Link href={"/resources/testimonies"} className={`${urbanist.className} text-sm md:text-md text-white`}>Testimonies</Link>
                    <Link href={"/resources/announcements"} className={`${urbanist.className} text-sm md:text-md text-white`}>Announcements</Link>
                </div>
            </div> */}
            <div className="flex flex-col gap-2 md:gap-4 text-center lg:text-start">
                <h1 className={`underline font-bold underline-offset-2 ${urbanist.className} text-[14px] sm:text-lg md:text-xl text-white`}>Quick Links</h1>
                <div className="flex flex-col lg:items-start gap-2 md:gap-4">
                    <Link href="/about/#beliefs" className={`${urbanist.className} text-sm md:text-md text-white`}>Our Beliefs</Link>
                    <Link href="/about/#values" className={`${urbanist.className} text-sm md:text-md text-white`}>Our Values</Link>
                    <button onClick={toggleGetInvolvedModal} className={`${urbanist.className} text-sm md:text-md text-white`}>Get Involved</button>
                    <Link href="/faqs" className={`${urbanist.className} text-sm md:text-md text-white`}>FAQs</Link>
                    <Link href="/privacy-policy" className={`${urbanist.className} text-sm md:text-md text-white`}>Privacy Policy</Link>
                </div>
            </div>
            <Image src={"/truegospelwhitelogo.svg"} alt="Logo at the footer section" width={170} height={150} className="md:hidden flex"></Image>
        </div>
        {isGetInvolvedModalOpen && <GetInvolvedModal isOpen={isGetInvolvedModalOpen} closeModal={toggleGetInvolvedModal} />}

        {/* Social Media Icons */}
        <div className="flex w-1/2 mt-10 justify-center items-center gap-4 md:gap-8">
            {/* WhatsApp */}
            <Link
                href="https://wa.me/254721174008"
                target="_blank"
                rel="noopener noreferrer"
            >
                <Image
                    src="/whatsappicon.svg"
                    alt="WhatsApp icon"
                    width={30}
                    height={30}
                />
            </Link>

            {/* YouTube */}
            <Link
                href="https://www.youtube.com/@thetruegospel-oftheprophet575"
                target="_blank"
                rel="noopener noreferrer"
            >
                <Image
                    src="/youtubeicon.svg"
                    alt="YouTube icon"
                    width={30}
                    height={30}
                />
            </Link>

            {/* Facebook */}
            <Link
                href="https://web.facebook.com/TheTrueheavenlyGospel"
                target="_blank"
                rel="noopener noreferrer"
            >
                <Image
                    src="/facebookicon.svg"
                    alt="Facebook icon"
                    width={30}
                    height={30}
                />
            </Link>

            {/* Call (click-to-call link) */}
            <Link href="tel:+254721174008">
                <Image
                    src="/callicon.svg"
                    alt="Call icon"
                    width={30}
                    height={30}
                />
            </Link>
        </div>


        {/* Copyright */}
        <div className="flex mt-10 mb-10 w-3/4 justify-center items-center">
            <p className={`${urbanist.className} text-white text-[14px] sm:text-md md:text-lg text-center`}>&copy; <span className={`${poppins.className} font-bold text-white text-md md:text-lg`}>{new Date().getFullYear()}</span> True Gospel Ministries. All rights reserved.</p>
        </div>
    </footer>
);
}