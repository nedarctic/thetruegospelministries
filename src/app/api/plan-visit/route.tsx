import { NextResponse } from "next/server";
import pool from "@/app/lib/db";
import { v4 as uuidv4 } from "uuid";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // ✅ Ensure table exists
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS VisitRequests (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        message TEXT NOT NULL,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await pool.query(createTableQuery);

    const id = uuidv4();
    const insertQuery = `
      INSERT INTO VisitRequests (id, name, email, phone, message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const values = [id, name, email, phone || null, message];
    const result = await pool.query(insertQuery, values);

    const transporter = nodemailer.createTransport({
          host: "mail.thetruegospelministries.org",
          port: 465,
          secure: true,
          auth: {
            user: "connect@thetruegospelministries.org",
            pass: "puJcmW,KDDoN65V8",
          },
        });

    // ✅ Send confirmation to visitor
    await transporter.sendMail({
      from: '"The True Gospel Ministries" <visits@thetruegospelministries.org>',
      to: email,
      subject: "🙏 Your Visit Request Has Been Received",
      text: `Hello ${name},\n\nThank you for letting us know you're planning a visit! We’re honored and excited to welcome you.\n\nWe'll review your message and reach out soon if needed.\n\nGod bless,\nTrue Gospel Ministries`,
    });

    // ✅ Notify admin team
    await transporter.sendMail({
      from: '"The True Gospel Ministries" <visits@thetruegospelministries.org>',
      to: ["admin@thetruegospelministries.org", "justkimtai@gmail.com"],
      subject: `📥 New Visit Request from ${name}`,
      text: `A new visit request has been submitted:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nMessage:\n${message}\n\nPlease follow up as needed.`,
    });

    return NextResponse.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error("Visit request error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request." },
      { status: 500 }
    );
  }
}
