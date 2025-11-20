'use client'

import { poppins, urbanist } from "../fonts";
import Image from "next/image";
import { Carousel } from "../components/carousel";
import { BeliefsAccordion } from "../components/BeliefsAccordion";
import { beliefs } from "../lib/data";
import { useState } from "react";
import ConnectWithUsModal from "../components/ConnectWithUsModal";
import JoinUsSaturdayModal from "../components/JoinUsSaturdayModal";
import { GetPrayerModal } from "../components/GetPrayerModal";

export default function AboutPage() {

    const [isJoinUsSaturdayModalOpen, setIsJoinUsSaturdayModalOpen] = useState(false);
    const [isGetPrayerModalOpen, setIsGetPrayerModalOpen] = useState(false);
    const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);

    const handleJoinUsSaturdayModal = () => {
        setIsJoinUsSaturdayModalOpen(!isJoinUsSaturdayModalOpen)
    }
    const handleGetPrayerModal = () => {
        setIsGetPrayerModalOpen(!isGetPrayerModalOpen)
    }
    const handleConnectModal = () => {
        setIsConnectModalOpen(!isConnectModalOpen)
    }

    return (
        <div className="flex flex-col items-center justify-center bg-black">

            {/* First frame */}
            <div className="min-h-screen w-full flex flex-col items-center justify-center mt-40">
                <p className={`${poppins.className} font-black text-4xl lg:text-6xl text-white`}>About Us</p>
                <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start justify-center w-10/12 mt-16">
                    <Image src={"/aboutimage.jpg"} alt={"About image"} width={920} height={341} className="lg:w-1/2"></Image>
                    <div className="flex flex-col justify-center items-center w-full lg:w-1/2 gap-10">
                        <div className="flex flex-col items-start justify-center gap-2">
                            <p className={`${poppins.className} font-bold text-2xl lg:text-4xl text-white`}>WHO WE ARE.</p>
                            <p className={`${urbanist.className} font-semibold text-lg lg:text-xl text-white`}>True Gospel Ministries is a global body of churches, registered under the name Church of Jesus Christ — of the Prophets and Apostles, and committed to the Word, the Spirit, and the mission of Christ.</p>
                        </div>
                        <div className="flex flex-col items-start justify-center gap-2">
                            <p className={`${poppins.className} font-bold text-2xl lg:text-4xl text-white`}>OUR FOUNDATION.</p>
                            <p className={`${urbanist.className} font-semibold text-lg lg:text-xl text-white`}>We are firmly founded on the unshakable rock of God’s Word, revealed through the Spirit and anchored in the one true faith of Jesus Christ. We walk in obedience to God’s commandments, standing steadfast amid the shifting tides of the world. </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Second frame */}
            <div className="flex flex-col justify-center items-center bg-white rounded-4xl py-8 lg:h-screen w-10/12 mt-20">
                <p className="text-black font-black text-4xl lg:text-8xl place-self-start ml-10 lg:ml-20">&apos;&apos;</p>
                <p className={`${urbanist.className} font-medium text-black text-2xl lg:text-6xl w-3/4`}>Led by the Holy Spirit, we call all to turn from ungodliness and to walk faithfully in the holy ways of God’s truth.</p>
                <p className="text-black font-black text-4xl lg:text-8xl place-self-end mr-10 lg:mr-20">&apos;&apos;</p>
            </div>

            {/* Third frame */}
            <div className="lg:h-screen w-10/12 flex flex-col items-center justify-center mt-10 lg:mt-20">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start justify-center mt-10">
                    <Image src={"/saintsvisionimgmobile.jpg"} alt={"Vision image"} width={920} height={341} className="flex lg:hidden w-full rounded-tr-4xl rounded-tl-4xl"></Image>
                    <div className="flex flex-col justify-center items-center w-full lg:w-1/2 gap-10">
                        <div className="flex flex-col items-start justify-center gap-2">
                            <p className={`${poppins.className} font-bold text-2xl lg:text-4xl text-white`}>OUR VISION.</p>
                            <p className={`${urbanist.className} font-semibold ltext-lg g:text-xl text-white`}>To be the Church that fulfils God&apos;s will on Earth by Preaching the Gospel of Salvation, Healing and Deliverance in Truth to all Nations.</p>
                        </div>
                        <div className="flex flex-col items-start justify-center gap-2">
                            <p className={`${poppins.className} font-bold text-2xl lg:text-4xl text-white`}>OUR MISSION.</p>
                            <p className={`${urbanist.className} font-semibold text-lg lg:text-xl text-white`}>To go to the world and teach the nations, making them the disciples of Jesus through the preaching of God&apos;s word, Healing and Deliverance and demonstration of power and the spirit with love, charity and grace in the Name Jesus Christ.</p>
                        </div>
                    </div>
                    
                    <Image src={"/saintsvision.jpg"} alt={"Vision image"} width={920} height={341} className="hidden lg:flex lg:w-1/2 w-full"></Image>
                </div>
            </div>


            {/* Fourth frame */}
            <div id="values" className="w-10/12 flex flex-col items-start justify-start mt-20 gap-4 lg:gap-10">
                <p className={`${poppins.className} font-bold text-2xl lg:text-4xl text-white`}>OUR VALUES.</p>
                <p className={`${urbanist.className} font-semibold text-lg lg:text-xl text-white`}>At True Gospel Ministries, our values are more than principles, they are the spiritual foundation of who we are and how we live. These are the virtues that shape our worship, our fellowship, and our daily walk in faith.</p>
            </div>
            <Carousel />

            {/* Fifth frame */}
            <div id="beliefs" className="w-10/12 flex flex-col items-start justify-start mt-20 gap-10">
                <p className={`${poppins.className} font-bold text-2xl lg:text-4xl text-white`}>OUR BELIEFS.</p>
                <p className={`${urbanist.className} font-semibold text-lg lg:text-xl text-white`}>Our faith is anchored in the Word of God, revealed by the Spirit and lived through Jesus Christ. These core beliefs guide our walk with God, shape our worship, and unite us as one body in Christ. Each truth we hold is rooted in Scripture and leads us into deeper fellowship with the Lord and with one another.</p>
            </div>
            <BeliefsAccordion beliefs={beliefs} />

            {/* Sixth Frame */}
            <div className="w-10/12 flex flex-col items-center justify-center lg:h-screen mt-20 gap-10 lg:gap-16">
                <div className="flex flex-col items-center justify-center">
                    <p className={`${urbanist.className} hidden lg:flex font-bold text-4xl lg:text-6xl m-0 text-white text-center`}>Ready to experience the</p>
                    <p className={`${urbanist.className} hidden lg:flex font-bold text-4xl lg:text-6xl m-0 text-white text-center`}> power of God&apos;s truth and</p>
                    <p className={`${urbanist.className} hidden lg:flex font-bold text-4xl lg:text-6xl m-0 text-white text-center`}> love?</p>
                    <p className={`${urbanist.className} lg:hidden font-bold text-4xl lg:text-6xl m-0 text-white text-center w-full`}>Ready to experience the power of God&apos;s truth and love?</p>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <p className={`${urbanist.className} hidden lg:flex font-bold text-4xl lg:text-6xl m-0 text-white text-center`}>Let&apos;s walk this journey</p>
                    <p className={`${urbanist.className} hidden lg:flex font-bold text-4xl lg:text-6xl m-0 text-white text-center`}> together.</p>
                    <p className={`${urbanist.className} lg:hidden font-bold text-4xl lg:text-6xl m-0 text-white text-center`}>Let&apos;s walk this journey together.</p>
                </div>
                <div className="flex lg:flex-row flex-col gap-4 mt-10">
                    <button onClick={handleJoinUsSaturdayModal} className={`px-4 py-2 min-w-48 flex flex-col justify-center items-center text-[14px] border-2 border-white rounded-lg text-white ${urbanist.className} font-extrabold`}>Join Us This Saturday</button>
                    <button onClick={handleGetPrayerModal} className={`px-4 py-2 min-w-48 flex flex-col justify-center items-center text-[14px] border-2 border-white bg-white text-black rounded-lg ${urbanist.className} font-extrabold`}>Get a Prayer</button>
                    <button onClick={handleConnectModal} className={`px-4 py-2 min-w-48 flex flex-col justify-center items-center text-[14px] border-2 border-white rounded-lg text-white ${urbanist.className} font-extrabold`}>Connect With Us</button>
                </div>
                {isJoinUsSaturdayModalOpen && <JoinUsSaturdayModal isOpen={isJoinUsSaturdayModalOpen} closeModal={handleJoinUsSaturdayModal}/>}
                {isGetPrayerModalOpen && <GetPrayerModal isOpen={isGetPrayerModalOpen} closeModal={handleGetPrayerModal}/>}
                {isConnectModalOpen && <ConnectWithUsModal isOpen={isConnectModalOpen} closeModal={handleConnectModal}/>}
            </div>
        </div>
    );
}