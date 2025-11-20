import { NextResponse } from "next/server";
import pool from "@/app/lib/db";
import { v4 as uuidv4 } from "uuid";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ message: "Missing required fields." }, { status: 400 });
    }

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS Connections (
        id UUID PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        createdAt TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await pool.query(createTableQuery);

    const id = uuidv4();
    const insertQuery = `
      INSERT INTO Connections (id, name, email, message)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [id, name, email, message];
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
      subject: "We've Received Your Message",
      text: `Hello ${name},

Thank you for reaching out to The True Gospel Ministries. We’ve received your message and someone from our team will respond as soon as possible.

Your Message: ${message}

Grace and Peace,
The True Gospel Ministries
`,
    });

    // Admin notification
    await transporter.sendMail({
      from: '"The True Gospel Ministries" <connect@thetruegospelministries.org>',
      to: ["admin@thetruegospelministries.org", "justkimtai@gmail.com"],
      subject: `📥 New Connection Submission - ${name}`,
      text: `A new connection message was submitted.

Name: ${name}
Email: ${email}
Message: ${message}

- TGM Server
`,
    });

    return NextResponse.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error("Connect With Us API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
