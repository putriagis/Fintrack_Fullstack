import { formatRupiah, formatTanggal } from "../utils/format";

function BarisTransaksi({
  nomor,
  tanggal,
  keterangan,
  jenis,
  kategori,
  nominal,
  prioritas,
  onDetail,
  onUbah,
  onHapus,
}) {
  const isPemasukan = jenis === "pemasukan";

  return (
    <tr>
      <td>{nomor}</td>
      <td>{formatTanggal(tanggal)}</td>
      <td className="fw-semibold">{keterangan}</td>
      <td>
        <span
          className={`badge ${isPemasukan ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`}
        >
          {isPemasukan ? "Pemasukan" : "Pengeluaran"}
        </span>
      </td>
      <td>{kategori}</td>
      <td className="text-end fw-semibold">{formatRupiah(nominal)}</td>
      <td>
        <span
          className={`badge ${{ low: "bg-secondary-subtle text-secondary", medium: "bg-warning-subtle text-warning-emphasis", high: "bg-danger-subtle text-danger" }[prioritas] ?? "bg-warning-subtle text-warning-emphasis"}`}
        >
          {{ low: "Rendah", medium: "Sedang", high: "Tinggi" }[prioritas] ?? "Sedang"}
        </span>
      </td>
      <td className="text-center">
        <button
          type="button"
          className="btn btn-sm btn-light border me-1"
          onClick={onDetail}
        >
          Detail
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-warning me-1"
          onClick={onUbah}
        >
          Ubah
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={onHapus}
        >
          Hapus
        </button>
      </td>
    </tr>
  );
}

export default BarisTransaksi;
