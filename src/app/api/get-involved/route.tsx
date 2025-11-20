import { NextResponse } from "next/server";
import pool from "@/app/lib/db";
import { v4 as uuidv4 } from "uuid";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
    try {
        const { name, email, interest, message } = await req.json();

        if (!name || !email || !interest) {
            return NextResponse.json({ message: "Missing required fields." }, { status: 400 });
        }

        // ✅ Ensure the GetInvolved table exists
        const createTableQuery = `
      CREATE TABLE IF NOT EXISTS GetInvolved (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        interest TEXT NOT NULL,
        message TEXT,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;
        await pool.query(createTableQuery);

        // ✅ Insert data
        const id = uuidv4();
        const insertQuery = `
      INSERT INTO GetInvolved (id, name, email, interest, message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
        const values = [id, name, email, interest, message || null];
        const result = await pool.query(insertQuery, values);

        // ✅ Send email notifications
        const transporter = nodemailer.createTransport({
            host: "mail.thetruegospelministries.org",
            port: 465,
            secure: true,
            auth: {
                user: "connect@thetruegospelministries.org",
                pass: "puJcmW,KDDoN65V8",
            },
        });

        // Confirmation to the user
        await transporter.sendMail({
            from: '"The True Gospel Ministries" <connect@thetruegospelministries.org>',
            to: email,
            subject: "We’ve Received Your Submission",
            text: `Hello ${name},

            Thank you for your willingness to get involved with The True Gospel Ministries.

            Area of Interest: ${interest}
            Message: ${message || "No message submitted."}

            We will get back to you soon.

            Blessings,
            The True Gospel Ministries
            `,
        });

        // Notification to Admin
        await transporter.sendMail({
            from: '"The True Gospel Ministries" <connect@thetruegospelministries.org>',
            to: ["admin@thetruegospelministries.org", "justkimtai@gmail.com"],
            subject: `New Get Involved Submission - ${name}`,
            text: `A new "Get Involved" submission was received.

            Name: ${name}
            Email: ${email}
            Interest: ${interest}
            Message: ${message || "None"}

            Visit the dashboard or check the database to view more.

            - TGM Server`,
        });

        return NextResponse.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error("Get Involved API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
