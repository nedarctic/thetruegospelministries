import { NextResponse } from "next/server";
import pool from "@/app/lib/db";
import { v4 as uuidv4 } from "uuid";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ message: "Missing required fields." }, { status: 400 });
    }

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS JoinSaturday (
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
      INSERT INTO JoinSaturday (id, name, email, phone, message)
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

    // Confirmation email to the user
    await transporter.sendMail({
      from: '"The True Gospel Ministries" <connect@thetruegospelministries.org>',
      to: email,
      subject: "🙏 Thank You for Planning Your Visit",
      text: `Hello ${name},

Thank you for letting us know that you plan to join us this Saturday!

Message: ${message}
Phone Number: ${phone || "Not provided"}

We look forward to welcoming you warmly.

Blessings,
The True Gospel Ministries
`,
    });

    // Admin notification
    await transporter.sendMail({
      from: '"The True Gospel Ministries" <connect@thetruegospelministries.org>',
      to: ["admin@thetruegospelministries.org", "justkimtai@gmail.com"],
      subject: `📥 New Saturday Visit Planned - ${name}`,
      text: `A new "Join Us This Saturday" submission was received.

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Message: ${message}

- TGM Server
`,
    });

    return NextResponse.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error("Join Saturday API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
