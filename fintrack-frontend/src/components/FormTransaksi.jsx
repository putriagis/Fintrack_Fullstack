import { useState } from "react";
import { formatRupiah } from "../utils/format";

const daftarKategori = [
  "Uang Saku",
  "Makanan",
  "Transportasi",
  "Kebutuhan Bulanan",
  "Tabungan",
  "Hiburan",
];

function FormTransaksi({ transaksiAwal, onSimpan, onSarankan, onPindah }) {
  const modeUbah = transaksiAwal !== undefined;

  const [tanggal, setTanggal] = useState(modeUbah ? transaksiAwal.tanggal : "");
  const [nominal, setNominal] = useState(
    modeUbah ? String(transaksiAwal.nominal) : "",
  );
  const [keterangan, setKeterangan] = useState(
    modeUbah ? transaksiAwal.keterangan : "",
  );
  const [jenis, setJenis] = useState(modeUbah ? transaksiAwal.jenis : "");
  const [kategori, setKategori] = useState(
    modeUbah ? transaksiAwal.kategori : "",
  );
  const [catatan, setCatatan] = useState(modeUbah ? transaksiAwal.catatan : "");
  const [prioritas, setPrioritas] = useState(
    modeUbah ? (transaksiAwal.prioritas ?? "medium") : "",
  );
  const [alasanAi, setAlasanAi] = useState("");
  const [sedangMenyaran, setSedangMenyaran] = useState(false);
  const [kolomKosong, setKolomKosong] = useState([]);
  const [pesanError, setPesanError] = useState(null);
  const [transaksiTersimpan, setTransaksiTersimpan] = useState(null);

  const kosongkanForm = () => {
    setTanggal("");
    setNominal("");
    setKeterangan("");
    setJenis("");
    setKategori("");
    setCatatan("");
    setPrioritas("");
    setAlasanAi("");
    setKolomKosong([]);
  };

  const sarankan = async () => {
    if (keterangan.trim().length < 3) {
      setPesanError("Isi keterangan minimal 3 karakter dulu.");
      return;
    }
    setSedangMenyaran(true);
    setPesanError(null);
    setAlasanAi("");
    try {
      const hasil = await onSarankan({
        title: keterangan.trim(),
        description: catatan.trim(),
      });
      setPrioritas(hasil.priority);
      setAlasanAi(hasil.reason);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setSedangMenyaran(false);
    }
  };

  const simpan = async (e) => {
    e.preventDefault();

    const kosong = [];
    if (tanggal === "") kosong.push("Tanggal");
    if (nominal === "" || Number(nominal) <= 0) kosong.push("Nominal");
    if (keterangan.trim() === "") kosong.push("Keterangan");
    if (jenis === "") kosong.push("Jenis Transaksi");
    if (kategori === "") kosong.push("Kategori");

    setKolomKosong(kosong);
    setPesanError(null);
    setTransaksiTersimpan(null);
    if (kosong.length > 0) return;

    const data = {
      tanggal,
      keterangan: keterangan.trim(),
      jenis,
      kategori,
      nominal: Number(nominal),
      catatan: catatan.trim(),
      prioritas: prioritas || "medium",
    };

    try {
      const hasil = await onSimpan(data);
      setTransaksiTersimpan(hasil);
      if (!modeUbah) kosongkanForm();
    } catch (err) {
      setPesanError(err.message);
    }
  };

  const reset = () => {
    kosongkanForm();
    setPesanError(null);
    setTransaksiTersimpan(null);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <h1 className="h3 fw-bold mb-1">
          {modeUbah ? "Ubah Transaksi" : "Tambah Transaksi"}
        </h1>
        <p className="text-muted mb-4">
          {modeUbah
            ? "Perbarui data transaksi yang sudah dicatat"
            : "Catat pemasukan atau pengeluaran baru"}
        </p>

        <div className="card shadow-sm">
          <div className="card-body p-4">
            {kolomKosong.length > 0 && (
              <div className="alert alert-danger">
                <strong>Data belum lengkap.</strong> Mohon isi:{" "}
                {kolomKosong.join(", ")}
              </div>
            )}

            {pesanError && (
              <div className="alert alert-danger">
                <strong>Gagal menyimpan.</strong> {pesanError}
              </div>
            )}

            {transaksiTersimpan && (
              <div className="alert alert-success">
                <strong>
                  {modeUbah
                    ? "Perubahan berhasil disimpan:"
                    : "Transaksi berhasil disimpan:"}
                </strong>{" "}
                {transaksiTersimpan.keterangan} (
                {formatRupiah(transaksiTersimpan.nominal)}).{" "}
                <button
                  type="button"
                  className="btn btn-link alert-link p-0 align-baseline"
                  onClick={() => onPindah("riwayat")}
                >
                  Lihat di Riwayat Transaksi
                </button>
              </div>
            )}

            <form onSubmit={simpan} onReset={reset} noValidate>
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="tanggal" className="form-label fw-semibold">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    id="tanggal"
                    className="form-control"
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="nominal" className="form-label fw-semibold">
                    Nominal
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">Rp</span>
                    <input
                      type="number"
                      id="nominal"
                      className="form-control"
                      placeholder="10000"
                      min="0"
                      value={nominal}
                      onChange={(e) => setNominal(e.target.value)}
                    />
                  </div>
                  <div className="form-text">
                    Tulis tanpa titik, contoh: 10000
                  </div>
                </div>

                <div className="col-12">
                  <label
                    htmlFor="keterangan"
                    className="form-label fw-semibold"
                  >
                    Keterangan
                  </label>
                  <input
                    type="text"
                    id="keterangan"
                    className="form-control"
                    placeholder="Contoh: Sarapan"
                    value={keterangan}
                    onChange={(e) => setKeterangan(e.target.value)}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold d-block">
                    Jenis Transaksi
                  </label>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      id="pemasukan"
                      value="pemasukan"
                      checked={jenis === "pemasukan"}
                      onChange={(e) => setJenis(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="pemasukan">
                      Pemasukan
                    </label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      id="pengeluaran"
                      value="pengeluaran"
                      checked={jenis === "pengeluaran"}
                      onChange={(e) => setJenis(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="pengeluaran">
                      Pengeluaran
                    </label>
                  </div>
                </div>

                <div className="col-12 col-md-6">
                  <label htmlFor="kategori" className="form-label fw-semibold">
                    Kategori
                  </label>
                  <select
                    id="kategori"
                    className="form-select"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                  >
                    <option value="">-- Pilih Kategori --</option>
                    {daftarKategori.map((nama) => (
                      <option key={nama} value={nama}>
                        {nama}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12">
                  <label htmlFor="prioritas" className="form-label fw-semibold">
                    Prioritas
                  </label>
                  <div className="input-group">
                    <select
                      id="prioritas"
                      className="form-select"
                      value={prioritas}
                      onChange={(e) => setPrioritas(e.target.value)}
                    >
                      {!modeUbah && <option value="">-- Pilih Prioritas --</option>}
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={sarankan}
                      disabled={sedangMenyaran}
                    >
                      {sedangMenyaran ? "Menganalisis..." : "Saran Prioritas AI"}
                    </button>
                  </div>
                  {alasanAi && <div className="form-text">{alasanAi}</div>}
                </div>

                <div className="col-12">
                  <label htmlFor="catatan" className="form-label fw-semibold">
                    Catatan
                  </label>
                  <textarea
                    id="catatan"
                    className="form-control"
                    rows="3"
                    placeholder="Tambahkan catatan jika diperlukan"
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                  ></textarea>
                </div>
              </div>

              <div className="d-flex flex-column flex-sm-row justify-content-end gap-2 mt-4">
                {!modeUbah && (
                  <button type="reset" className="btn btn-light border">
                    Reset
                  </button>
                )}
                <button type="submit" className="btn btn-fintrack">
                  {modeUbah ? "Simpan Perubahan" : "Tambah Transaksi"}
                </button>
              </div>
            </form>
          </div>
        </div>

        <p className="mt-3 mb-0">
          <button
            type="button"
            className="btn btn-link p-0"
            onClick={() => onPindah("riwayat")}
          >
            &larr; Kembali ke Riwayat Transaksi
          </button>
        </p>
      </div>
    </div>
  );
}

export default FormTransaksi;
