import { useState } from "react";
import { API_URL } from "../lib/api.js";

const URL_AUTH = `${API_URL}/auth`;

function FormAuth({ onBerhasilLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [konfirmasi, setKonfirmasi] = useState("");
  const [lihatPassword, setLihatPassword] = useState(false);
  const [pesan, setPesan] = useState(null);
  const [error, setError] = useState(null);
  const [sedangKirim, setSedangKirim] = useState(false);

  const kirim = async (e) => {
    e.preventDefault();
    setPesan(null);
    setError(null);

    if (mode === "register" && password !== konfirmasi) {
      setError("Konfirmasi password tidak sama.");
      return;
    }

    setSedangKirim(true);

    try {
      const response = await fetch(`${URL_AUTH}/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.status === 429) {
        throw new Error("Terlalu banyak percobaan, coba lagi sebentar lagi.");
      }

      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message) ? data.message.join(", ") : data.message,
        );
      }

      if (mode === "login") {
        onBerhasilLogin(data.accessToken);
      } else {
        setPesan("Registrasi berhasil, silakan login.");
        setMode("login");
        setPassword("");
        setKonfirmasi("");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSedangKirim(false);
    }
  };

  const gantiMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setPesan(null);
    setError(null);
    setKonfirmasi("");
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow-sm w-100" style={{ maxWidth: "420px" }}>
        <div className="card-body p-4">
          <div className="text-center mb-4">
            <img
              src="/logo-fintrack.png"
              alt="Logo FinTrack"
              width="56"
              height="56"
              className="mb-2"
            />
            <h1 className="h4 fw-bold mb-0">
              {mode === "login" ? "Masuk ke FinTrack" : "Daftar Akun FinTrack"}
            </h1>
          </div>

          {pesan && <div className="alert alert-success">{pesan}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={kirim}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type={lihatPassword ? "text" : "password"}
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {mode === "register" && (
                <div className="form-text">Minimal 8 karakter.</div>
              )}
            </div>

            {mode === "register" && (
              <div className="mb-3">
                <label htmlFor="konfirmasi" className="form-label">
                  Konfirmasi Password
                </label>
                <input
                  id="konfirmasi"
                  type={lihatPassword ? "text" : "password"}
                  className="form-control"
                  value={konfirmasi}
                  onChange={(e) => setKonfirmasi(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-check mb-3">
              <input
                id="lihatPassword"
                type="checkbox"
                className="form-check-input"
                checked={lihatPassword}
                onChange={(e) => setLihatPassword(e.target.checked)}
              />
              <label htmlFor="lihatPassword" className="form-check-label">
                Tampilkan password
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-fintrack w-100"
              disabled={sedangKirim}
            >
              {sedangKirim
                ? "Memproses..."
                : mode === "login"
                  ? "Masuk"
                  : "Daftar"}
            </button>
          </form>

          <div className="text-center mt-3">
            <button type="button" className="btn btn-link" onClick={gantiMode}>
              {mode === "login"
                ? "Belum punya akun? Daftar"
                : "Sudah punya akun? Masuk"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormAuth;
