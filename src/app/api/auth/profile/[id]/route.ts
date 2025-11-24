// /app/api/auth/profile/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../lib/db";
import bcrypt from "bcryptjs";
import { RowDataPacket, OkPacket } from "mysql2";

// Helper: parse ID safely
async function getIdFromParams(paramsPromise: Promise<{ id: string }>): Promise<number | null> {
  try {
    const params = await paramsPromise;
    const id = Number(params.id);
    return isNaN(id) ? null : id;
  } catch {
    return null;
  }
}

// GET user by ID
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } // <-- params is a Promise
) {
  try {
    const id = await getIdFromParams(params);
    if (id === null) {
      return NextResponse.json({ status: false, message: "Invalid ID" }, { status: 400 });
    }

    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT id, username, noHP, email, role FROM user WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ status: false, message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ status: true, data: rows[0] });
  } catch (error: any) {
    return NextResponse.json({ status: false, message: error.message }, { status: 500 });
  }
}

// UPDATE user
// UPDATE user
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = await getIdFromParams(params);
    if (id === null) {
      return NextResponse.json({ status: false, message: "Invalid ID" }, { status: 400 });
    }

    const { username, noHP, email, password } = await req.json();

    const fields: string[] = [];
    const values: any[] = [];

    // VALIDASI EMAIL (jika ada)
    if (email !== undefined) {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { status: false, message: "Format email tidak valid" },
          { status: 400 }
        );
      }

      fields.push("email = ?");
      values.push(email);
    }

    // VALIDASI PASSWORD (jika dikirim)
    if (password !== undefined) {
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{4,}$/;
      if (!passwordRegex.test(password)) {
        return NextResponse.json(
          {
            status: false,
            message: "Password minimal 4 karakter dan harus mengandung huruf serta angka.",
          },
          { status: 400 }
        );
      }

      const hashed = await bcrypt.hash(password, 12);
      fields.push("password = ?");
      values.push(hashed);
    }

    // VALIDASI nomor HP (ANGKA SAJA, 10-13 digit)
    if (noHP !== undefined) {
      const hpRegex = /^[0-9]{10,13}$/;
      if (!hpRegex.test(noHP)) {
        return NextResponse.json(
          {
            status: false,
            message: "Nomor HP harus 10–13 digit dan hanya berisi angka.",
          },
          { status: 400 }
        );
      }

      fields.push("noHP = ?");
      values.push(noHP);
    }

    // username optional
    if (username !== undefined) {
      fields.push("username = ?");
      values.push(username);
    }

    if (fields.length === 0) {
      return NextResponse.json(
        { status: false, message: "Tidak ada data yang diupdate" },
        { status: 400 }
      );
    }

    const query = `UPDATE user SET ${fields.join(", ")} WHERE id = ?`;
    values.push(id);

    const [result] = await db.query<OkPacket>(query, values);

    if ((result as OkPacket).affectedRows === 0) {
      return NextResponse.json(
        { status: false, message: "User tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: true,
      message: "User updated successfully",
    });

  } catch (err: any) {
    return NextResponse.json(
      { status: false, message: err.message },
      { status: 500 }
    );
  }
}





// DELETE user
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = await getIdFromParams(params);
    if (id === null) {
      return NextResponse.json({ status: false, message: "Invalid ID" }, { status: 400 });
    }

    const [result] = await db.query<OkPacket>("DELETE FROM user WHERE id = ?", [id]);
    const okPacket = result as OkPacket;

    if (okPacket.affectedRows === 0) {
      return NextResponse.json({ status: false, message: "User tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ status: true, message: "User deleted" });
  } catch (error: any) {
    return NextResponse.json({ status: false, message: error.message }, { status: 500 });
  }
}