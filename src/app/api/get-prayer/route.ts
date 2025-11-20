import { NextResponse } from "next/server";
import pool from "@/app/lib/db";
import { v4 as uuidv4 } from "uuid";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, prayerRequest } = await req.json();

    if (!name || !email || !prayerRequest) {
      return NextResponse.json({ message: "Missing required fields." }, { status: 400 });
    }

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS PrayerRequests (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        prayerRequest TEXT NOT NULL,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await pool.query(createTableQuery);

    const id = uuidv4();
    const insertQuery = `
      INSERT INTO PrayerRequests (id, name, email, prayerRequest)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [id, name, email, prayerRequest];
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

    // Confirmation email to the user
    await transporter.sendMail({
      from: '"The True Gospel Ministries" <connect@thetruegospelministries.org>',
      to: email,
      subject: "We've Received Your Prayer Request",
      text: `Hello ${name},

Thank you for submitting your prayer request. We stand with you in faith and will be lifting your request before God.

Prayer Request: ${prayerRequest}

Grace and Peace,
The True Gospel Ministries
`,
    });

    // Admin notification
    await transporter.sendMail({
      from: '"The True Gospel Ministries" <connect@thetruegospelministries.org>',
      to: ["admin@thetruegospelministries.org", "justkimtai@gmail.com"],
      subject: `📥 New Prayer Request - ${name}`,
      text: `A new prayer request was received.

Name: ${name}
Email: ${email}
Prayer Request: ${prayerRequest}

- TGM Server
`,
    });

    return NextResponse.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error("Get Prayer API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
