// lib/db.ts
import mysql from "mysql2/promise";

// Membaca environment variables
const host = process.env.DB_HOST || "localhost";
const user = process.env.DB_USER || "root";
const password = process.env.DB_PASSWORD || "";
const database = process.env.DB_NAME || "gantengin";
const port = Number(process.env.DB_PORT) || 3306;

// Membuat pool koneksi
export const db = mysql.createPool({
  host,
  user,
  password,
  database,
  port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
