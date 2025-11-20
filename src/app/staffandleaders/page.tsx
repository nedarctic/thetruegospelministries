import { poppins, urbanist } from "../fonts";
import { staffAndLeaders } from "../lib/data";
import Image from "next/image";
import Link from "next/link";

export default function StaffAndLeadersPage() {
    return (
        <div className="flex flex-col justify-center items-center">
            <div className="w-10/12 mx-auto flex flex-col items-center justify-center gap-10 mt-40">
                <p className={`${poppins.className} font-black text-4xl lg:text-6xl text-white`}>Staff & Leaders</p>
                <div className="flex flex-col items-start justify-center gap-2 lg:gap-4">
                    <p className={`${urbanist.className} font-black text-xl lg:text-2xl text-white`}>Guided by the Spirit. United in Purpose.</p>
                    <p className={`${urbanist.className} font-medium text-md lg:text-lg text-white`}>At the heart of The True Gospel Ministries is a leadership rooted in the Word, filled with the Spirit, and devoted to the call of Christ. From the prophets and apostles to our ministry staff and support teams, each servant-leader plays a vital role in nurturing the body of Christ, stewarding God’s vision, and guiding the church in truth, righteousness, and love.</p>
                </div>

                {/* Grid */}
                <div className="grid lg:grid-cols-4 grid-cols-2 gap-4 lg:gap-6">
                    {staffAndLeaders.map((leader, index) => (
                        <div className="flex flex-col gap-2 lg:gap-4" key={index}>
                            <Image src={leader.image} alt={leader.name} width={288} height={288}></Image>
                            <div className="flex flex-col gap-1 lg:gap-2">
                                <p className={`${urbanist.className} font-black text-[12px] lg:text-2xl text-white`}>{leader.name}</p>
                                <p className={`px-2 py-1 lg:px-4 lg:py-2 w-full lg:min-w-48 flex flex-col justify-center items-center text-[10px] lg:text-[14px] border-2 border-white bg-white text-black rounded-md lg:rounded-lg ${urbanist.className} font-extrabold`}>{leader.designation}</p>
                                <Link href="https://wa.me/+254721174008" target='_blank' rel='noopener noreferrer' className={`px-2 py-1 lg:px-4 lg:py-2 w-full lg:min-w-48 flex flex-col justify-center items-center text-[10px] lg:text-[14px] border-2 border-white rounded-md lg:rounded-lg text-white ${urbanist.className} font-extrabold`}>Get in Touch</Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="flex flex-col w-full mt-20 items-center justify-center lg:h-screen">
                    <div className="flex flex-col gap-10 lg:gap-40  items-center w-full justify-center">
                        <div className="flex flex-col items-center justify-center">
                            <p className={`${urbanist.className} hidden lg:flex font-bold text-6xl m-0 text-white text-center`}>Want to connect with our leadership </p>
                            <p className={`${urbanist.className} hidden lg:flex font-bold text-6xl m-0 text-white text-center`}>or learn more? Contact us, we’d </p>
                            <p className={`${urbanist.className} hidden lg:flex font-bold text-6xl m-0 text-white text-center`}>love to hear from you!</p>
                            <p className={`${urbanist.className} lg:hidden font-bold text-4xl m-0 text-white text-center`}>Want to connect with our leadership or learn more? Contact us, we’d love to hear from you!</p>
                        </div>
                        <Link href="https://wa.me/+254721174008" target='_blank' rel='noopener noreferrer' className={`px-4 py-2 w-full lg:w-1/4 flex flex-col justify-center items-center text-[12px] lg:text-[14px] border-2 border-white bg-white text-black rounded-lg ${urbanist.className} font-extrabold`}>Get in Contact</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}