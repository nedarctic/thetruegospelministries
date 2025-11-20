'use client';

import { useState } from 'react';
import { poppins, urbanist } from '../fonts';
import { IoIosArrowDropdown } from "react-icons/io";
import { RiArrowDropDownLine } from "react-icons/ri";
import Link from 'next/link';

interface LocationDetail {
    name: string;
    pastor: string;
    contact: string;
    email: string;
    mapEmbedUrl: string;
}

interface Region {
    region: string;
    locations: LocationDetail[];
}

const regions: Region[] = [
    {
        region: 'Nairobi',
        locations: [
            { name: 'Mathare', pastor: 'Wincer Rotich', contact: '+254712345686', email: 'wincer@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Mathare&output=embed' },
            { name: 'Komarock', pastor: 'Jonathan', contact: '+254712345686', email: 'jonathan@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Komarock&output=embed' },
            { name: 'Githurai', pastor: 'Steve', contact: '+254712345686', email: 'steve@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Githurai&output=embed' },
            { name: 'Ruiru', pastor: 'Philip Tonui', contact: '+254712345686', email: 'philip@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Ruiru&output=embed' },
            { name: 'Ngong', pastor: 'John Thiongo', contact: '+254712345686', email: 'john@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Ngong&output=embed' },
        ],
    },
    {
        region: 'Mombasa',
        locations: [
            { name: 'Miritini', pastor: 'Mordecai Kiprotich', contact: '+254712345686', email: 'mordecaikip@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Marikiti&output=embed' },
        ],
    },
    {
        region: 'Bomet',
        locations: [
            { name: 'Kapkwen', pastor: 'Weldon', contact: '+254712345686', email: 'weldon@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Kapkwen&output=embed' },
            { name: 'Olbutyo', pastor: 'Wycliffe', contact: '+254712345686', email: 'wycliffe@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Olbutyo&output=embed' },
        ],
    },
    {
        region: 'Machakos',
        locations: [
            { name: 'Tala', pastor: 'Albanus', contact: '+254712345686', email: 'albanus@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Tala&output=embed' },
            { name: 'Miuwongoni', pastor: 'Samson Adoyo', contact: '+254712345686', email: 'adoyo@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Miuwongoni&output=embed' },
            { name: 'Nthungoni', pastor: 'Ken', contact: '+254712345686', email: 'ken@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Nthungoni&output=embed' },
            { name: 'Kwa Kulomba', pastor: 'Irene', contact: '+254712345686', email: 'irene@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Kwa+Kulomba&output=embed' },
            { name: 'Mavoloni', pastor: 'Mureithi', contact: '+254712345686', email: 'mureithi@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Mavoloni&output=embed' },
            { name: 'Mwala (Kituneni)', pastor: 'Simon', contact: '+254712345686', email: 'simon@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Mwala&output=embed' },
        ],
    },
    {
        region: 'Kajiado',
        locations: [
            { name: 'Mosiro', pastor: 'Emily', contact: '+254712345686', email: 'emily@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Mosiro&output=embed' },
        ],
    },
    {
        region: 'Narok',
        locations: [
            { name: 'Olulunga', pastor: 'Gilbert', contact: '+254712345686', email: 'gilbert@thetruegospelministries.org', mapEmbedUrl: 'https://maps.google.com/?q=Narok+Town&output=embed' },
        ],
    },
];

export default function LocationsPage() {
    const [openRegion, setOpenRegion] = useState<string | null>(null);
    const [openLocation, setOpenLocation] = useState<string | null>(null);

    return (
        <div className='flex flex-col items-center justify-center w-full bg-black'>
            <div className="flex flex-col items-center justify-start w-10/12 min-h-screen pt-40 pb-20 gap-20">
                <p className={`${poppins.className} font-black text-4xl lg:text-6xl text-white`}>Our Locations</p>

                <div className="w-full max-w-4xl divide-y divide-white rounded-xl">
                    {regions.map(({ region, locations }) => (
                        <div key={region} className={`${poppins.className} py-4`}>
                            <button
                                onClick={() => setOpenRegion(openRegion === region ? null : region)}
                                className="w-full flex justify-between items-center text-left text-white font-bold text-xl"
                            >
                                <span>{region}</span>
                                <IoIosArrowDropdown
                                    className={`transition-transform ${openRegion === region ? 'rotate-180' : ''}`}
                                />
                            </button>

                            {openRegion === region && (
                                <div className="pl-4 mt-4 space-y-4">
                                    {locations.map(({ name, pastor, contact, mapEmbedUrl }) => (
                                        <div key={name}>
                                            <button
                                                onClick={() => setOpenLocation(openLocation === name ? null : name)}
                                                className="flex justify-between items-center text-white font-semibold w-full"
                                            >
                                                <span>{name}</span>
                                                <RiArrowDropDownLine
                                                    size={28}
                                                    className={`transition-transform ${openLocation === name ? 'rotate-180' : ''}`}
                                                />
                                            </button>
                                            {openLocation === name && (
                                                <div className="mt-2 space-y-2 text-white">
                                                    <iframe
                                                        src={mapEmbedUrl}
                                                        className="w-full h-64 rounded-md border-0"
                                                        loading="lazy"
                                                        referrerPolicy="no-referrer-when-downgrade"
                                                        allowFullScreen
                                                    ></iframe>
                                                    <p className={`${urbanist.className}`}><strong>Pastor:</strong> {pastor}</p>
                                                    <Link href={`https://wa.me/${contact}`} target='_blank' rel='noopener noreferrer' className={`px-2 py-1 lg:px-4 lg:py-2 bg-white w-full lg:min-w-48 flex flex-col justify-center items-center text-[10px] lg:text-[14px] border-2 border-white rounded-md lg:rounded-lg text-black ${urbanist.className} font-extrabold`}>Get in Touch</Link>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
