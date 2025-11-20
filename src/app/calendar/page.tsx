import { poppins, urbanist } from "../fonts";
import Image from "next/image";
import Link from "next/link";
import { events } from "../lib/data";

export default async function CalendarPage() {

    const dateObj = new Date();
    const upcomingEvents = events.filter((event) => {
        if (dateObj < new Date(event.endDate)) {
            return event;
        }
    })
    const pastEvents = events.filter((event) => {
        if (dateObj > new Date(event.endDate)) {
            return event;
        }
    })

    return (
        <div className="flex flex-col items-center justify-center gap-10">
            <div className="w-10/12 mx-auto flex flex-col items-center justify-center gap-10 mt-40">
                <p className={`${poppins.className} font-black text-3xl lg:text-6xl text-white`}>Our Calendar</p>
                <p className={`${urbanist.className} font-black text-xl lg:text-2xl text-white place-self-start`}>Stay connected with upcoming services, gatherings, and special events.</p>
            </div>

            {/* Upcoming Events Grids */}
            {upcomingEvents && <div className="flex flex-col w-10/12 gap-4 mt-10 md:mt-20">
                <p className={`${urbanist.className} ${upcomingEvents ? 'flex' : 'hidden'} place-self-start text-xl lg:text-3xl font-semibold text-white`}>Upcoming events</p>
                <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 lg:gap-6">
                    {upcomingEvents.length ? upcomingEvents.map((upcomingEvent, index) => (
                        <div className="flex flex-col bg-white w-full h-min-[400px] items-center justify-between rounded-2xl" key={index}>
                            <Image
                                src={upcomingEvent.poster}
                                alt={upcomingEvent.place + upcomingEvent.year}
                                height={1600}
                                width={1160}
                                className="rounded-2xl"
                            />
                            <Link href={'/'} className={`${urbanist.className} w-full font-medium text-md text-black py-2 flex flex-col items-center justify-center border-t-4 border-black`}>View More</Link>
                        </div>
                    )) : <p className={`${urbanist.className} place-self-start text-md lg:text-lg font-semibold text-white`}>No events at this time.</p>}
                </div>
            </div>}

            {/* Upcoming Events Grids */}
            <div className="flex flex-col w-10/12 gap-4 mt-20 items-center justify-center">
                <p className={`${urbanist.className} place-self-start text-xl lg:text-3xl font-semibold text-white`}>Past events</p>
                <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 lg:gap-6">
                    {pastEvents?.map((pastEvent, index) => (
                        <div className="flex flex-col bg-white w-full h-min-[400px] items-center justify-between rounded-2xl" key={index}>
                            <Image
                                src={pastEvent.poster}
                                alt={pastEvent.place + pastEvent.year}
                                height={1600}
                                width={1160}
                                className="rounded-2xl"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}