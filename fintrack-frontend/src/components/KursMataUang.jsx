import { useEffect, useState } from "react";
import { formatRupiah, formatTanggalPanjang } from "../utils/format";

const URL_KURS =
  "https://api.frankfurter.dev/v1/latest?base=IDR&symbols=USD,EUR,SGD,MYR,JPY,AUD";

const namaMataUang = {
  USD: "Dolar Amerika Serikat",
  EUR: "Euro",
  SGD: "Dolar Singapura",
  MYR: "Ringgit Malaysia",
  JPY: "Yen Jepang",
  AUD: "Dolar Australia",
};

function KursMataUang() {
  const [daftarKurs, setDaftarKurs] = useState([]);
  const [tanggalKurs, setTanggalKurs] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [percobaan, setPercobaan] = useState(0);

  useEffect(() => {
    async function ambilKurs() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(URL_KURS);
        if (!response.ok) {
          throw new Error("HTTP error, status " + response.status);
        }
        const data = await response.json();

        const hasil = Object.keys(data.rates).map((kode) => ({
          kode: kode,
          nama: namaMataUang[kode],
          nilai: Math.round(1 / data.rates[kode]),
        }));

        setDaftarKurs(hasil);
        setTanggalKurs(data.date);
      } catch (err) {
        setError("Gagal memuat data kurs (" + err.message + ").");
      } finally {
        setLoading(false);
      }
    }

    ambilKurs();
  }, [percobaan]);

  return (
    <div className="card shadow-sm mt-3">
      <div className="card-body">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-1 mb-3">
          <h2 className="h6 fw-bold mb-0">Kurs Mata Uang Hari Ini</h2>
          {tanggalKurs && !loading && !error && (
            <small className="text-muted">
              Data per {formatTanggalPanjang(tanggalKurs)} &middot; Sumber:
              Frankfurter API
            </small>
          )}
        </div>

        {loading && (
          <div className="d-flex align-items-center gap-2 text-muted py-3">
            <div
              className="spinner-border spinner-border-sm text-warning"
              role="status"
            ></div>
            <span>Memuat data kurs...</span>
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-danger d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-0">
            <span>{error} Periksa koneksi internet lalu coba lagi.</span>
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
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 table-fintrack text-nowrap">
              <thead>
                <tr>
                  <th scope="col">Kode</th>
                  <th scope="col">Mata Uang</th>
                  <th scope="col" className="text-end">
                    Kurs ke Rupiah
                  </th>
                </tr>
              </thead>
              <tbody>
                {daftarKurs.map((kurs) => (
                  <tr key={kurs.kode}>
                    <td>
                      <span className="badge bg-warning-subtle text-warning-emphasis">
                        {kurs.kode}
                      </span>
                    </td>
                    <td>{kurs.nama}</td>
                    <td className="text-end fw-semibold">
                      1 {kurs.kode} = {formatRupiah(kurs.nilai)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default KursMataUang;
