"use client";

import { useEffect, useState } from "react";

/* ====== Tipe Data User ====== */
interface User {
  id: number;
  username: string;
  noHP: string;
  email: string;
  role: string;
}

export default function CrudUserPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  // Form state
  const [username, setUsername] = useState("");
  const [noHP, setNoHP] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ====== Fetch Data User ====== */
  const getUsers = async () => {
    try {
      const res = await fetch("/api/auth/profile");
      const data = await res.json();

      if (data.status) {
        setUsers(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  /* ===== Modal Add ===== */
  const openAddModal = () => {
    setIsEditing(false);
    setCurrentUserId(null);
    setUsername("");
    setNoHP("");
    setEmail("");
    setPassword("");
    setMessage("");
    setIsModalOpen(true);
  };

  /* ===== Modal Edit ===== */
  const openEditModal = (user: User) => {
    setIsEditing(true);
    setCurrentUserId(user.id);
    setUsername(user.username);
    setNoHP(user.noHP);
    setEmail(user.email);
    setPassword("");
    setMessage("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setMessage("");
  };

  /* ===== Create / Update ===== */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const payload: any = { username, noHP, email };
    if (!isEditing) payload.password = password;

    let url = "/api/auth/profile";
    let method = "POST";

    if (isEditing && currentUserId) {
      url = `/api/auth/profile/${currentUserId}`;
      method = "PUT";
    }

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!data.status) {
      setMessage(data.message);
      return;
    }

    closeModal();
    getUsers();
  };

  /* ===== Delete ===== */
  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus user ini?")) return;

    const res = await fetch(`/api/auth/profile/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (data.status) {
      getUsers();
    } else {
      alert(data.message);
    }
  };

  /* ================================================================== */
  /* =========================== RETURN UI ============================ */
  /* ================================================================== */

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", color: "#000" }}>
      <h1 style={{ fontSize: 24, fontWeight: "bold", marginBottom: 16 }}>
        Kelola Pengguna
      </h1>

      {/* Tombol Tambah */}
      <button
        onClick={openAddModal}
        style={{
          padding: "8px 14px",
          backgroundColor: "#2563eb",
          color: "white",
          borderRadius: 6,
          border: "none",
          cursor: "pointer",
          marginBottom: 20,
        }}
      >
        + Tambah Pengguna
      </button>

      {/* Tabel */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div
          style={{
            overflowX: "auto",
            borderRadius: 8,
            width: "850px", // ukuran tabel diperkecil
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            background: "#fff",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              color: "#000",
              fontSize: 14,
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f1f5f9" }}>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Username</th>
                <th style={thStyle}>No HP</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Role</th>
                <th style={thStyle}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((u) => (
                  <tr
                    key={u.id}
                    style={{
                      ...trStyle,
                    }}
                  >
                    <td style={tdStyle}>{u.id}</td>
                    <td style={tdStyle}>{u.username}</td>
                    <td style={tdStyle}>{u.noHP}</td>
                    <td style={tdStyle}>{u.email}</td>
                    <td style={tdStyle}>{u.role}</td>
                    <td style={tdStyle}>
                      <button
                        onClick={() => openEditModal(u)}
                        style={btnEdit}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(u.id)}
                        style={btnDelete}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 20 }}>
                    Tidak ada data pengguna.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h2 style={{ marginBottom: 16 }}>
              {isEditing ? "Edit Pengguna" : "Tambah Pengguna"}
            </h2>

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              <input
                type="text"
                placeholder="Username"
                style={inputStyle}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Nomor HP"
                style={inputStyle}
                value={noHP}
                onChange={(e) => setNoHP(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email"
                style={inputStyle}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {!isEditing && (
                <input
                  type="password"
                  placeholder="Password"
                  style={inputStyle}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              )}

              {message && <p style={{ color: "red" }}>{message}</p>}

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button type="button" onClick={closeModal} style={btnCancel}>
                  Batal
                </button>
                <button type="submit" style={btnSubmit}>
                  {isEditing ? "Simpan Perubahan" : "Tambah"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* =============================== */
/* ========== STYLING ============ */
/* =============================== */

const thStyle: React.CSSProperties = {
  padding: "10px 12px",
  borderBottom: "2px solid #e2e8f0",
  textAlign: "left",
  fontWeight: 600,
  color: "#000",
};

const tdStyle: React.CSSProperties = {
  padding: "10px 12px",
  borderBottom: "1px solid #e2e8f0",
  color: "#000",
};

const trStyle: React.CSSProperties = {
  transition: "0.2s",
};

const btnEdit: React.CSSProperties = {
  padding: "6px 10px",
  background: "#3b82f6",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
  marginRight: 6,
};

const btnDelete: React.CSSProperties = {
  padding: "6px 10px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};

const inputStyle: React.CSSProperties = {
  padding: 10,
  borderRadius: 6,
  border: "1px solid #cbd5e1",
  color: "#000",
};

const modalOverlay: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalBox: React.CSSProperties = {
  background: "#fff",
  padding: 24,
  borderRadius: 10,
  width: "90%",
  maxWidth: 400,
  color: "#000",
};

const btnCancel: React.CSSProperties = {
  padding: "8px 14px",
  background: "#d1d5db",
  borderRadius: 6,
  border: "none",
  cursor: "pointer",
};

const btnSubmit: React.CSSProperties = {
  padding: "8px 14px",
  background: "#2563eb",
  color: "#fff",
  borderRadius: 6,
  border: "none",
  cursor: "pointer",
};
