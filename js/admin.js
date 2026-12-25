// ============================================================
// KOPI BANUA ADMIN - js/admin.js
// Satu berkas untuk dua halaman. Setiap bagian hanya berjalan
// bila elemen miliknya ada di halaman yang sedang dibuka.
// Bagian 1-3: Tabel dan Data (Pertemuan 11) + Memori Status Admin
// Bagian 4-5: Modal dan Toast (Pertemuan 12)
// Bagian 6: Form produk (Pertemuan 13)
// Bagian 7-8: Mode gelap, progress (Pertemuan 14)
// Bagian 9: Sinkronisasi & pemberitahuan pesanan baru
// ============================================================

// 1. Fungsi bantu (Pertemuan 11) + Memori Status Admin
const KUNCI = "pesananKopiBanua"; // sama dengan kunci di etalase kopi-banua
const KUNCI_STATUS_ADMIN = "statusAdminKopiBanua";

function buatKunciPesanan(p) {
  return String(p.id || `${p.nama}-${p.menu}-${p.waktu}-${p.total}`);
}

function ambilMemoriStatus() {
  return JSON.parse(localStorage.getItem(KUNCI_STATUS_ADMIN)) || {};
}

function simpanMemoriStatus(memori) {
  localStorage.setItem(KUNCI_STATUS_ADMIN, JSON.stringify(memori));
}

function ambilPesanan() {
  const data = JSON.parse(localStorage.getItem(KUNCI)) || [];
  const memoriStatus = ambilMemoriStatus();
  let perluSimpan = false;

  const hasil = data.map(function (p, index) {
    // Pastikan setiap pesanan memiliki id unik
    if (!p.id) {
      p.id = Date.now() + index;
      perluSimpan = true;
    }

    const kunciItem = buatKunciPesanan(p);

    // Pertahankan status yang pernah disimpan Admin agar tidak tertimpa Etalase
    if (memoriStatus[kunciItem] && p.status !== memoriStatus[kunciItem]) {
      p.status = memoriStatus[kunciItem];
      perluSimpan = true;
    } else if (!p.status || p.status === "Menunggu") {
      p.status = "Baru";
      perluSimpan = true;
    }

    return p;
  });

  if (perluSimpan) {
    simpanPesanan(hasil);
  }
  return hasil;
}

function simpanPesanan(daftar) {
  localStorage.setItem(KUNCI, JSON.stringify(daftar));
}

function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

// Warna badge Bootstrap untuk setiap status pesanan
const warnaStatus = {
  "Baru": "warning",
  "Diproses": "info",
  "Selesai": "success"
};

// 2. Kartu statistik (Pertemuan 11)
function isiStatistik() {
  const semua = ambilPesanan();
  let pendapatan = 0;
  let baru = 0;
  const pelanggan = [];

  semua.forEach(function (p) {
    pendapatan = pendapatan + Number(p.total || 0);
    if (p.status === "Baru") baru = baru + 1;
    if (!pelanggan.includes(p.wa)) {
      pelanggan.push(p.wa);
    }
  });

  document.querySelector("#stat-pesanan").textContent = semua.length;
  document.querySelector("#stat-baru").textContent = baru;
  document.querySelector("#stat-pendapatan").textContent = formatRupiah(pendapatan);
  document.querySelector("#stat-pelanggan").textContent = pelanggan.length;
}

// 3. Tabel pesanan (Pertemuan 11)
const isiTabel = document.querySelector("#isi-tabel");

function isiTabelPesanan() {
  const semua = ambilPesanan().reverse(); // pesanan terbaru di atas
  isiTabel.innerHTML = "";

  if (semua.length === 0) {
    isiTabel.innerHTML = `<tr><td colspan="6" class="text-center text-secondary py-4">Belum ada pesanan.</td></tr>`;
  }

  semua.forEach(function (p) {
    const baris = document.createElement("tr");
    baris.innerHTML = `
      <td class="fw-semibold text-nowrap"></td>
      <td>${p.menu}</td>
      <td class="text-end">${p.jumlah}</td>
      <td class="text-end text-nowrap">${formatRupiah(p.total)}</td>
      <td><span class="badge text-bg-${warnaStatus[p.status] || "warning"}">${p.status}</span></td>
      <td class="text-end">
        <div class="btn-group btn-group-sm">
          <button type="button" class="btn btn-outline-primary" data-aksi="Diproses" data-id="${p.id}">Proses</button>
          <button type="button" class="btn btn-outline-success" data-aksi="Selesai" data-id="${p.id}">Selesai</button>
          <button type="button" class="btn btn-outline-danger" data-aksi="hapus" data-id="${p.id}">Hapus</button>
        </div>
      </td>
    `;
    baris.querySelector("td").textContent = p.nama; // isian pengguna: pakai textContent
    isiTabel.appendChild(baris);
  });

  document.querySelector("#jumlah-pesanan").textContent = semua.length + " Pesanan";
}

function muatDashboard() {
  isiStatistik();
  isiTabelPesanan();
  isiProgress(); // fungsi ini ditulis di bagian 8
}

let jumlahPesananSebelumnya = ambilPesanan().length;

if (isiTabel) {
  muatDashboard();

  // Pemberitahuan toast saat dashboard dibuka jika ada pesanan berstatus "Baru"
  const jumlahBaru = ambilPesanan().filter(function (p) {
    return p.status === "Baru";
  }).length;

  if (jumlahBaru > 0) {
    beriTahu("Ada " + jumlahBaru + " pesanan baru masuk!");
  }
}

// 4. Notifikasi singkat pesan toast (Pertemuan 12)
function beriTahu(pesan) {
  document.querySelector("#toastPesan").textContent = pesan;
  bootstrap.Toast.getOrCreateInstance("#toastInfo").show();
}

// 5. Ubah status dan hapus pesanan (Pertemuan 12)
let idDihapus = null;

function ubahStatus(id, statusBaru) {
  const semua = ambilPesanan();
  const memoriStatus = ambilMemoriStatus();

  semua.forEach(function (p) {
    if (String(p.id) === String(id)) {
      p.status = statusBaru;
      // Simpan ke memori khusus Admin agar tidak tertimpa oleh Etalase
      memoriStatus[buatKunciPesanan(p)] = statusBaru;
    }
  });

  simpanMemoriStatus(memoriStatus);
  simpanPesanan(semua);
  muatDashboard();
  beriTahu("Status pesanan menjadi " + statusBaru + ".");
}

if (isiTabel) {
  const modalHapus = new bootstrap.Modal("#modalHapus");

  // Satu penangan untuk semua tombol di dalam tabel (event delegation)
  isiTabel.addEventListener("click", function (e) {
    const tombol = e.target.closest("button");
    if (!tombol) return;

    const id = tombol.dataset.id;
    if (tombol.dataset.aksi === "hapus") {
      idDihapus = id;
      modalHapus.show();
    } else {
      ubahStatus(id, tombol.dataset.aksi);
    }
  });

  document.querySelector("#konfirmasi-hapus").addEventListener("click", function () {
    const semua = ambilPesanan();
    const memoriStatus = ambilMemoriStatus();

    const sisa = semua.filter(function (p) {
      if (String(p.id) === String(idDihapus)) {
        delete memoriStatus[buatKunciPesanan(p)];
        return false;
      }
      return true;
    });

    simpanMemoriStatus(memoriStatus);
    simpanPesanan(sisa);
    jumlahPesananSebelumnya = sisa.length;
    modalHapus.hide();
    muatDashboard();
    beriTahu("Pesanan dihapus.");
  });
}

// 6. Halaman produk (Pertemuan 13)
const KUNCI_PRODUK = "produkKopiBanua";

// Warna badge Bootstrap untuk setiap kategori
const warnaKategori = {
  "Kopi": "primary",
  "Non-Kopi": "info",
  "Camilan": "warning",
  "Makanan": "success"
};

const produkAwal = [
  { nama: "Kopi Susu Gula Aren", kategori: "Kopi", harga: 18000 },
  { nama: "Americano Panas", kategori: "Kopi", harga: 15000 },
  { nama: "Teh Tarik", kategori: "Non-Kopi", harga: 14000 },
  { nama: "Es Jeruk Peras", kategori: "Non-Kopi", harga: 12000 },
  { nama: "Roti Bakar Srikaya", kategori: "Camilan", harga: 16000 },
  { nama: "Wadai Bingka Kentang", kategori: "Camilan", harga: 10000 }
];

function ambilProduk() {
  return JSON.parse(localStorage.getItem(KUNCI_PRODUK)) || produkAwal;
}

function simpanProduk(daftar) {
  localStorage.setItem(KUNCI_PRODUK, JSON.stringify(daftar));
}

const isiProduk = document.querySelector("#isi-produk");

function tampilkanProduk() {
  const semua = ambilProduk();
  isiProduk.innerHTML = "";

  semua.forEach(function (p, urutan) {
    const baris = document.createElement("tr");
    baris.innerHTML = `
      <td class="fw-semibold"></td>
      <td><span class="badge text-bg-${warnaKategori[p.kategori] || "secondary"}">${p.kategori}</span></td>
      <td class="text-end text-nowrap">${formatRupiah(p.harga)}</td>
      <td class="text-end">
        <button type="button" class="btn btn-outline-danger btn-sm" data-urutan="${urutan}">Hapus</button>
      </td>
    `;
    baris.querySelector("td").textContent = p.nama; // isian pengguna: pakai textContent
    isiProduk.appendChild(baris);
  });

  document.querySelector("#jumlah-produk").textContent = semua.length + " Produk";
}

if (isiProduk) {
  const formProduk = document.querySelector("#form-produk");

  // Pola validasi Bootstrap: periksa, lalu tandai dengan class was-validated
  formProduk.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!formProduk.checkValidity()) {
      formProduk.classList.add("was-validated");
      return;
    }

    const semua = ambilProduk();
    semua.push({
      nama: document.querySelector("#nama-produk").value.trim(),
      kategori: document.querySelector("#kategori-produk").value,
      harga: Number(document.querySelector("#harga-produk").value)
    });
    simpanProduk(semua);
    formProduk.reset();
    formProduk.classList.remove("was-validated");
    tampilkanProduk();
    beriTahu("Produk berhasil disimpan.");
  });

  isiProduk.addEventListener("click", function (e) {
    if (e.target.dataset.urutan === undefined) return;

    if (confirm("Hapus produk ini?")) {
      const semua = ambilProduk();
      semua.splice(Number(e.target.dataset.urutan), 1);
      simpanProduk(semua);
      tampilkanProduk();
      beriTahu("Produk dihapus.");
    }
  });

  tampilkanProduk();
}

// 7. Mode gelap bawaan Bootstrap (Pertemuan 14)
const tombolTema = document.querySelector("#tombol-tema");

function terapkanTema(tema) {
  // Bootstrap 5.3 membaca atribut data-bs-theme pada <html>
  document.documentElement.setAttribute("data-bs-theme", tema);
  if (tombolTema) {
    tombolTema.textContent = tema === "dark" ? "Mode Terang" : "Mode Gelap";
  }
}

terapkanTema(localStorage.getItem("temaAdmin") || "light");

if (tombolTema) {
  tombolTema.addEventListener("click", function () {
    const sekarang = document.documentElement.getAttribute("data-bs-theme");
    const baru = sekarang === "dark" ? "light" : "dark";
    localStorage.setItem("temaAdmin", baru);
    terapkanTema(baru);
  });
}

// 8. Progress komposisi status (Pertemuan 14)
function isiProgress() {
  const semua = ambilPesanan();
  ["Baru", "Diproses", "Selesai"].forEach(function (status) {
    const jumlah = semua.filter(function (p) {
      return p.status === status;
    }).length;
    const persen = semua.length > 0 ? Math.round((jumlah / semua.length) * 100) : 0;
    const wadah = document.querySelector("#progress-" + status);
    wadah.style.width = persen + "%"; // lebar batang = persentase
    wadah.setAttribute("aria-valuenow", persen);
    wadah.querySelector(".progress-bar").textContent = persen > 0 ? persen + "%" : "";
  });
}

// 9. Sinkronisasi & pemberitahuan otomatis saat ada pesanan baru dari Etalase
window.addEventListener("storage", function (e) {
  if (e.key === KUNCI && isiTabel) {
    const sekarang = ambilPesanan();
    muatDashboard();

    if (sekarang.length > jumlahPesananSebelumnya) {
      const terbaru = sekarang[sekarang.length - 1];
      beriTahu("Pesanan baru masuk dari " + terbaru.nama + " (" + terbaru.menu + ")!");
    }

    jumlahPesananSebelumnya = sekarang.length;
  }
});