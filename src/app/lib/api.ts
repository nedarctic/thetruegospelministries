import { fetchJSON } from "../utils/fetcher";
import { Event, Blog, Announcement, Sermon, Testimony, Location } from "./types";

const {
    NEXT_PUBLIC_VERIFY_TOKEN_URL,
    NEXT_PUBLIC_REFRESH_TOKEN_URL,
    NEXT_PUBLIC_ANNOUNCEMENTS_URL,
    NEXT_PUBLIC_BLOGS_URL,
    NEXT_PUBLIC_EVENTS_URL,
    NEXT_PUBLIC_SERMONS_URL,
    NEXT_PUBLIC_TESTIMONIES_URL,
    NEXT_PUBLIC_NEWSLETTER_URL,
    NEXT_PUBLIC_LOCATIONS_URL,
    NEXT_PUBLIC_ANNOUNCEMENTS_PREVIEW_URL,
    NEXT_PUBLIC_BLOGS_PREVIEW_URL,
    NEXT_PUBLIC_EVENTS_PREVIEW_URL,
    NEXT_PUBLIC_SERMONS_PREVIEW_URL,
    NEXT_PUBLIC_TESTIMONIES_PREVIEW_URL,
} = process.env;

if (
    !NEXT_PUBLIC_VERIFY_TOKEN_URL ||
    !NEXT_PUBLIC_REFRESH_TOKEN_URL ||
    !NEXT_PUBLIC_ANNOUNCEMENTS_URL ||
    !NEXT_PUBLIC_BLOGS_URL ||
    !NEXT_PUBLIC_EVENTS_URL ||
    !NEXT_PUBLIC_SERMONS_URL ||
    !NEXT_PUBLIC_TESTIMONIES_URL ||
    !NEXT_PUBLIC_NEWSLETTER_URL ||
    !NEXT_PUBLIC_LOCATIONS_URL ||
    !NEXT_PUBLIC_ANNOUNCEMENTS_PREVIEW_URL ||
    !NEXT_PUBLIC_BLOGS_PREVIEW_URL ||
    !NEXT_PUBLIC_EVENTS_PREVIEW_URL ||
    !NEXT_PUBLIC_SERMONS_PREVIEW_URL ||
    !NEXT_PUBLIC_TESTIMONIES_PREVIEW_URL
) {
    throw new Error("One or more required NEXT_PUBLIC_* environment variables are missing.");
}

// Auth
export const verifyToken = async (token: string) => {
    try {
        await fetchJSON(NEXT_PUBLIC_VERIFY_TOKEN_URL, {
            method: "POST",
            body: JSON.stringify({ token }),
        });
        return true;
    } catch {
        return false;
    }
};

export const refreshToken = async (refreshToken: string) => {
    return await fetchJSON<{ access: string }>(NEXT_PUBLIC_REFRESH_TOKEN_URL, {
        method: "POST",
        body: JSON.stringify({ token: refreshToken }),
    });
};

// Fetching content
export const fetchAnnouncements = () => fetchJSON<Announcement[]>(NEXT_PUBLIC_ANNOUNCEMENTS_URL);
export const fetchBlogs = () => fetchJSON<Blog[]>(NEXT_PUBLIC_BLOGS_URL);
export const fetchEvents = () => fetchJSON<Event[]>(NEXT_PUBLIC_EVENTS_URL);
export const fetchSermons = () => fetchJSON<Sermon[]>(NEXT_PUBLIC_SERMONS_URL);
export const fetchTestimonies = () => fetchJSON<Testimony[]>(NEXT_PUBLIC_TESTIMONIES_URL);
export const fetchLocations = () => fetchJSON<Location[]>(NEXT_PUBLIC_LOCATIONS_URL);

// Previews
export const fetchAnnouncementsPreview = () => fetchJSON<Announcement[]>(NEXT_PUBLIC_ANNOUNCEMENTS_PREVIEW_URL);
export const fetchBlogsPreview = () => fetchJSON<Blog[]>(NEXT_PUBLIC_BLOGS_PREVIEW_URL);
export const fetchEventsPreview = () => fetchJSON<Event[]>(NEXT_PUBLIC_EVENTS_PREVIEW_URL);
export const fetchSermonsPreview = () => fetchJSON<Sermon[]>(NEXT_PUBLIC_SERMONS_PREVIEW_URL);
export const fetchTestimoniesPreview = () => fetchJSON<Testimony[]>(NEXT_PUBLIC_TESTIMONIES_PREVIEW_URL);

// Newsletter
export const subscribe = async (email: string) => {
    return await fetchJSON<{ message: string }>(NEXT_PUBLIC_NEWSLETTER_URL, {
        method: "POST",
        body: JSON.stringify({ email }),
    });
};
