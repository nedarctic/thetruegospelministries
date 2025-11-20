import { poppins, urbanist } from "../fonts";
import { faqs } from "../lib/data";
import { FaqsAccordion } from "../components/FaqsAccordion";
import Link from "next/link";

export default function FaqsPage() {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className="w-10/12 mx-auto flex flex-col items-center justify-center gap-10 mt-40">
                <p className={`${poppins.className} font-black text-4xl lg:text-6xl text-white`}>Frequently Asked Questions</p>
                <div className="flex flex-col items-start justify-center gap-4">
                    <p className={`${urbanist.className} font-black text-xl lg:text-2xl text-white`}>Have Questions? We&apos;re Here to Help.</p>
                    <p className={`${urbanist.className} font-medium text-md lg:text-lg text-white`}>Explore answers to common questions about our church, beliefs, and how you can connect, grow, and serve. Whether you&apos;re new or have been with us a while, this is a great place to find clarity and direction.</p>
                </div>
            </div>

            {/* FAQs accordion section */}
            <div className="w-10/12 flex flex-col mt-10 justify-center items-center">
                < FaqsAccordion faqs={faqs} />
            </div>

            {/* CTA */}
            <div className="flex flex-col w-10/12 mt-20 items-center justify-center lg:h-screen">
                <div className="flex flex-col gap-20 lg:gap-40  items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className={`${urbanist.className} hidden lg:flex font-bold text-6xl m-0 text-white text-center`}>Still have questions or need prayer?</p>
                        <p className={`${urbanist.className} hidden lg:flex font-bold text-6xl m-0 text-white text-center`}>We&apos;d love to connect with you, </p>
                        <p className={`${urbanist.className} hidden lg:flex font-bold text-6xl m-0 text-white text-center`}>reach out today and let us walk </p>
                        <p className={`${urbanist.className} hidden lg:flex font-bold text-6xl m-0 text-white text-center`}>this journey of faith with you</p>
                        <p className={`${urbanist.className} flex lg:hidden font-bold text-4xl text-white text-center`}>Still have questions or need prayer? We&apos;d love to connect with you, reach out today and let us walk this journey of faith with you</p>
                    </div>
                    <Link href={"/contact"} className={`px-4 py-2 w-full lg:w-1/4 flex flex-col justify-center items-center text-[12px] lg:text-[14px] border-2 border-white bg-white text-black rounded-md lg:rounded-lg ${urbanist.className} font-extrabold`}>Contact Us</Link>
                </div>
            </div>
        </div>
    )
}