import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import RiwayatTransaksi from "./components/RiwayatTransaksi";
import BarisTransaksi from "./components/BarisTransaksi";
import DetailTransaksi from "./components/DetailTransaksi";
import FormTransaksi from "./components/FormTransaksi";
import Footer from "./components/Footer";

const URL_API = "http://localhost:3000/transaksi";

async function bacaPesanError(response) {
  const data = await response.json();
  return Array.isArray(data.message) ? data.message.join(", ") : data.message;
}

function App() {
  const [daftarTransaksi, setDaftarTransaksi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [percobaan, setPercobaan] = useState(0);
  const [halamanAktif, setHalamanAktif] = useState("dashboard");
  const [filterAktif, setFilterAktif] = useState("semua");
  const [idDetail, setIdDetail] = useState(null);
  const [idUbah, setIdUbah] = useState(null);

  useEffect(() => {
    async function ambilTransaksi() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(URL_API);
        if (!response.ok) {
          throw new Error("HTTP error, status " + response.status);
        }
        const data = await response.json();

        setDaftarTransaksi(data);
      } catch (err) {
        setError("Gagal memuat data transaksi dari server (" + err.message + ").");
      } finally {
        setLoading(false);
      }
    }

    ambilTransaksi();
  }, [percobaan]);

  const tambahTransaksi = async (dataBaru) => {
    const response = await fetch(URL_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataBaru),
    });
    if (!response.ok) {
      throw new Error(await bacaPesanError(response));
    }
    const transaksiBaru = await response.json();

    setDaftarTransaksi([transaksiBaru, ...daftarTransaksi]);
    return transaksiBaru;
  };

  const ubahTransaksi = async (id, dataUbah) => {
    const response = await fetch(`${URL_API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataUbah),
    });
    if (!response.ok) {
      throw new Error(await bacaPesanError(response));
    }
    const transaksiBaru = await response.json();

    setDaftarTransaksi(daftarTransaksi.map((t) => (t.id === id ? transaksiBaru : t)));
    return transaksiBaru;
  };

  const hapusTransaksi = async (id) => {
    const response = await fetch(`${URL_API}/${id}`, { method: "DELETE" });
    if (!response.ok) {
      alert(await bacaPesanError(response));
      return;
    }

    setDaftarTransaksi(daftarTransaksi.filter((t) => t.id !== id));
  };

  const bukaDetail = (id) => {
    setIdDetail(id);
    setHalamanAktif("detail");
  };

  const bukaUbah = (id) => {
    setIdUbah(id);
    setHalamanAktif("ubah");
  };

  const transaksiTerurut = [...daftarTransaksi].sort((a, b) =>
    b.tanggal.localeCompare(a.tanggal),
  );

  const transaksiTampil =
    filterAktif === "semua"
      ? transaksiTerurut
      : transaksiTerurut.filter((t) => t.jenis === filterAktif);

  const transaksiDetail = daftarTransaksi.find((t) => t.id === idDetail);
  const transaksiUbah = daftarTransaksi.find((t) => t.id === idUbah);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        halamanAktif={
          halamanAktif === "detail" || halamanAktif === "ubah" ? "riwayat" : halamanAktif
        }
        onPindah={setHalamanAktif}
      />

      <main className="container-fluid px-4 my-4 flex-grow-1">
        {loading && (
          <div className="d-flex align-items-center gap-2 text-muted py-5 justify-content-center">
            <div className="spinner-border spinner-border-sm text-warning" role="status"></div>
            <span>Memuat data transaksi...</span>
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-danger d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
            <span>{error} Pastikan backend sudah dijalankan.</span>
            <button
              type="button"
              className="btn btn-sm btn-danger text-nowrap"
              onClick={() => setPercobaan(percobaan + 1)}
            >
              Coba Lagi
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {halamanAktif === "dashboard" && (
              <Dashboard
                daftarTransaksi={transaksiTerurut}
                onPindah={setHalamanAktif}
              />
            )}

            {halamanAktif === "riwayat" && (
              <RiwayatTransaksi
                filterAktif={filterAktif}
                onFilter={setFilterAktif}
                jumlahTampil={transaksiTampil.length}
                onMuatUlang={() => setPercobaan(percobaan + 1)}
                onPindah={setHalamanAktif}
              >
                {transaksiTampil.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">
                      Belum ada data transaksi
                    </td>
                  </tr>
                ) : (
                  transaksiTampil.map((t, index) => (
                    <BarisTransaksi
                      key={t.id}
                      nomor={index + 1}
                      tanggal={t.tanggal}
                      keterangan={t.keterangan}
                      jenis={t.jenis}
                      kategori={t.kategori}
                      nominal={t.nominal}
                      onDetail={() => bukaDetail(t.id)}
                      onUbah={() => bukaUbah(t.id)}
                      onHapus={() => hapusTransaksi(t.id)}
                    />
                  ))
                )}
              </RiwayatTransaksi>
            )}

            {halamanAktif === "detail" && transaksiDetail && (
              <DetailTransaksi
                transaksi={transaksiDetail}
                onKembali={() => setHalamanAktif("riwayat")}
              />
            )}

            {halamanAktif === "tambah" && (
              <FormTransaksi onSimpan={tambahTransaksi} onPindah={setHalamanAktif} />
            )}

            {halamanAktif === "ubah" && transaksiUbah && (
              <FormTransaksi
                key={transaksiUbah.id}
                transaksiAwal={transaksiUbah}
                onSimpan={(dataUbah) => ubahTransaksi(transaksiUbah.id, dataUbah)}
                onPindah={setHalamanAktif}
              />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;