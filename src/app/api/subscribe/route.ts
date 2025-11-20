import { NextResponse } from "next/server";
import pool from "../../lib/db";
import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid"; // Generate unique IDs

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }

        // ✅ Ensure the "Newsletter" table exists
        const createTableQuery = `
        CREATE TABLE IF NOT EXISTS Newsletter (
            id UUID PRIMARY KEY,
            email TEXT UNIQUE NOT NULL,
            createdAt TIMESTAMPTZ DEFAULT NOW()
        );`;
        await pool.query(createTableQuery);

        // ✅ Insert Email
        const id = uuidv4();
        const insertQuery = `INSERT INTO Newsletter (id, email) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING RETURNING *;`;
        const values = [id, email];

        const result = await pool.query(insertQuery, values);
        if (result.rowCount === 0) {
            return NextResponse.json({ error: "Email already subscribed" }, { status: 409 });
        }

        // ✅ Email Configuration for The True Gospel Ministries
        const transporter = nodemailer.createTransport({
            host: "mail.thetruegospelministries.org",
            port: 465,
            secure: true,
            auth: {
                user: "connect@thetruegospelministries.org",
                pass: "puJcmW,KDDoN65V8",
            },
        });

        // ✅ Confirmation Email to Subscriber
        await transporter.sendMail({
            from: '"The True Gospel Ministries" <news@thetruegospelministries.org>',
            to: email,
            subject: "📖 Welcome to The True Gospel Ministries Newsletter",
            text: `Hello,\n\nThank you for subscribing to the True Gospel Ministries newsletter.\n\nWe are honored to share the Word of God with you. Expect regular updates on sermons, events, teachings, and testimonies that uplift your walk with YHWH.\n\nStay blessed in obedience and faith.\n\n- The True Gospel Ministries`,
        });

        // ✅ Notification Email to Admin
        await transporter.sendMail({
            from: '"The True Gospel Ministries" <news@thetruegospelministries.org>',
            to: ["admin@thetruegospelministries.org", "justkimtai@gmail.com"],
            subject: "New Newsletter Subscriber",
            text: `Hello Admin,\n\nA new email has been added to the newsletter list:\n\nEmail: ${email}\n\nBlessings.`,
        });

        return NextResponse.json({ success: true, message: "Subscription successful!" });
    } catch (error) {
        console.error("Database or Email error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
