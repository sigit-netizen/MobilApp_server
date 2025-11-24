// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    // Validasi input
    if (!username || !password) {
      return NextResponse.json(
        {
          status: false,
          message: "Username atau password harus diisi",
          data: null,
        },
        { status: 400 }
      );
    }

    // Ambil user berdasarkan username
    const [rows]: any = await db.query(
      "SELECT * FROM user WHERE username = ?",
      [username]
    );

    if (!rows.length) {
      return NextResponse.json(
        { status: false, message: "User tidak ditemukan", data: null },
        { status: 404 }
      );
    }

    const user = rows[0];

    // Bandingkan password (input vs hash)
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { status: false, message: "Password salah", data: null },
        { status: 401 }
      );
    }

    // Hilangkan password dari data response utama
    const { password: _, ...userWithoutPassword } = user; // Ini menghapus hash password

    // Kirim response lengkap TANPA password
    return NextResponse.json({
      status: true,
      message: "Login berhasil",
      data: userWithoutPassword, // <= TIDAK ADA PASSWORD
    });

  } catch (error: any) {
    console.error("Error login:", error);
    return NextResponse.json(
      {
        status: false,
        message: error.message || "Terjadi kesalahan saat login",
        data: null,
      },
      { status: 500 }
    );
  }
}