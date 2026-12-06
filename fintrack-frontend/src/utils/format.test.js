import { describe, it, expect } from "vitest";
import { formatRupiah, formatTanggal } from "./format";

describe("formatRupiah", () => {
  it("mengubah angka menjadi format Rupiah", () => {
    const angka = 1500000;

    const hasil = formatRupiah(angka);

    expect(hasil).toBe("Rp1.500.000");
  });

  it("mengubah angka 0 menjadi Rp0", () => {
    const angka = 0;

    const hasil = formatRupiah(angka);

    expect(hasil).toBe("Rp0");
  });

  it("tidak memakai pemisah ribuan untuk angka di bawah 1000", () => {
    const angka = 500;

    const hasil = formatRupiah(angka);

    expect(hasil).toBe("Rp500");
  });
});

describe("formatTanggal", () => {
  it("mengubah format tahun-bulan-hari menjadi hari-bulan-tahun", () => {
    const tanggal = "2026-12-05";

    const hasil = formatTanggal(tanggal);

    expect(hasil).toBe("05-12-2026");
  });

  it("tetap benar untuk tanggal di awal tahun", () => {
    const tanggal = "2026-01-01";

    const hasil = formatTanggal(tanggal);

    expect(hasil).toBe("01-01-2026");
  });

  it("mengembalikan string kosong jika tanggal kosong", () => {
    const tanggal = "";

    const hasil = formatTanggal(tanggal);

    expect(hasil).toBe("");
  });
});
