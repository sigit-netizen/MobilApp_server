// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    let { username, password, role, email, noHp } = await req.json();

    // Normalisasi input
    username = username?.trim().toLowerCase();
    email = email?.trim().toLowerCase();

    // Validasi wajib
    if (!username || !password) {
      return NextResponse.json(
        { message: "Username dan password wajib diisi", status: false },
        { status: 400 }
      );
    }

    // Validasi format email jika ada
    if (email) {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { message: "Format email tidak valid", status: false },
          { status: 400 }
        );
      }
    }

    // Validasi nomor HP: angka saja 10–13 digit
    if (noHp) {
      const hpRegex = /^[0-9]{10,13}$/;
      if (!hpRegex.test(noHp)) {
        return NextResponse.json(
          {
            message:
              "Nomor HP harus 10–13 digit dan hanya berisi angka.",
            status: false,
          },
          { status: 400 }
        );
      }
    }

    // Validasi password: huruf + angka, minimal 8 karakter
    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{4,}$/;

    if (!passwordRegex.test(password)) {
      return NextResponse.json(
        {
          message:
            "Password minimal 4 karakter dan harus mengandung huruf serta angka.",
          status: false,
        },
        { status: 400 }
      );
    }

    // Cek email unik
    if (email) {
      const [existing] = await db.query(
        "SELECT id FROM user WHERE email = ? LIMIT 1",
        [email]
      );
      if ((existing as any[]).length > 0) {
        return NextResponse.json(
          { message: "Email sudah digunakan.", status: false },
          { status: 409 }
        );
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    const userRole = role || "user";

    // Insert user
    const [result] = await db.query(
      "INSERT INTO user (username, password, role, email, noHp) VALUES (?, ?, ?, ?, ?)",
      [username, hashedPassword, userRole, email || null, noHp || null]
    );

    return NextResponse.json({
      message: "User registered successfully",
      status: true,
      data: {
        id: (result as any).insertId,
        username,
        email: email || null,
        noHp: noHp || null,
        role: userRole,
      },
    });
  } catch (error: any) {
    console.error("Error in register:", error);
    return NextResponse.json(
      {
        message: error.message || "Error registering user",
        status: false,
      },
      { status: 500 }
    );
  }
}
