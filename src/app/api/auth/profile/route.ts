import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db";
import bcrypt from "bcryptjs";

// =========================
// GET — Ambil semua user
// =========================
export async function GET() {
  try {
    const [rows]: any = await db.query(
      "SELECT id, username, noHP, email, role FROM user"
    );

    return NextResponse.json(
      { status: true, data: rows },
      { status: 200 }
    );

  } catch (error: any) {
    return NextResponse.json(
      { status: false, message: error.message },
      { status: 500 }
    );
  }
}

// =========================
// POST — Tambah user baru
// =========================
export async function POST(req: NextRequest) {
  try {
    const { username, noHP, email, password } = await req.json();

    if (!username || !noHP || !email || !password) {
      return NextResponse.json(
        { status: false, message: "Semua field harus diisi" },
        { status: 400 }
      );
    }

    // cek email
    const [exist]: any = await db.query(
      "SELECT id FROM user WHERE email = ?",
      [email]
    );

    if (exist.length > 0) {
      return NextResponse.json(
        { status: false, message: "Email sudah digunakan" },
        { status: 400 }
      );
    }

    const hashed = await bcrypt.hash(password, 10);
    const role = "users";

    await db.query(
      "INSERT INTO user (username, noHP, email, password, role) VALUES (?, ?, ?, ?, ?)",
      [username, noHP, email, hashed, role]
    );

    return NextResponse.json(
      { status: true, message: "User berhasil ditambahkan", role },
      { status: 201 }
    );

  } catch (error: any) {
    return NextResponse.json(
      { status: false, message: error.message },
      { status: 500 }
    );
  }
}
