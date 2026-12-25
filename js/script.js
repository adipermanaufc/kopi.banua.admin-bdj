// ============================================================
// KOPI BANUA ETALASE
// ============================================================

const KUNCI_PESANAN = "pesananKopiBanua";
const KUNCI_PRODUK = "produkKopiBanua";

// Data menu bawaan jika belum ada di localStorage atau data.js
const menuBawaan = [
  { nama: "Kopi Susu Gula Aren", kategori: "Kopi", harga: 18000, deskripsi: "Espresso robusta Pengaron dengan susu segar dan gula aren asli." },
  { nama: "Americano Panas", kategori: "Kopi", harga: 15000, deskripsi: "Seduhan robusta murni dengan rasa kuat dan aroma khas." },
  { nama: "Teh Tarik", kategori: "Non-Kopi", harga: 14000, deskripsi: "Teh hitam pilihan dicampur susu kental manis yang lembut." },
  { nama: "Es Jeruk Peras", kategori: "Non-Kopi", harga: 12000, deskripsi: "Perasan jeruk segar pelepas dahaga." },
  { nama: "Roti Bakar Srikaya", kategori: "Camilan", harga: 16000, deskripsi: "Roti panggang hangat dengan selai srikaya khas Banjar." },
  { nama: "Wadai Bingka Kentang", kategori: "Camilan", harga: 10000, deskripsi: "Kue tradisional Banjar berbahan kentang yang lembut dan gurih." }
];

// --- FUNGSI BANTU ---
function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function ambilMenu() {
  const dariStorage = JSON.parse(localStorage.getItem(KUNCI_PRODUK));
  if (Array.isArray(dariStorage) && dariStorage.length > 0) {
    return dariStorage;
  }
  if (typeof daftarMenu !== "undefined" && Array.isArray(daftarMenu)) {
    return daftarMenu;
  }
  return menuBawaan;
}

// Selalu baca data TERBARU dari localStorage agar status dari Admin tidak tertimpa
function ambilPesanan() {
  return JSON.parse(localStorage.getItem(KUNCI_PESANAN)) || [];
}

function simpanPesanan(daftar) {
  localStorage.setItem(KUNCI_PESANAN, JSON.stringify(daftar));
}

// --- 1. TEMA GELAP / TERANG ---
const tombolTema = document.querySelector(".tombol-tema");
if (tombolTema) {
  const temaTersimpan = localStorage.getItem("temaEtalase");
  if (temaTersimpan === "gelap") {
    document.body.classList.add("gelap");
    tombolTema.innerHTML = '<span aria-hidden="true">☀</span>';
  }

  tombolTema.addEventListener("click", function () {
    const jadiGelap = document.body.classList.toggle("gelap");
    localStorage.setItem("temaEtalase", jadiGelap ? "gelap" : "terang");
    tombolTema.innerHTML = jadiGelap
      ? '<span aria-hidden="true">☀</span>'
      : '<span aria-hidden="true">☾</span>';
  });
}

// --- 2. MENU NAVIGASI MOBILE ---
const tombolMenu = document.querySelector(".tombol-menu");
const menuUtama = document.querySelector("#menu-utama");
if (tombolMenu && menuUtama) {
  tombolMenu.addEventListener("click", function () {
    const terbuka = menuUtama.classList.toggle("terbuka");
    tombolMenu.setAttribute("aria-expanded", String(terbuka));
  });
}

// --- 3. TAMPILAN MENU, FILTER, PENCARIAN & URUTAN ---
const gridMenu = document.querySelector(".grid-menu");
const menuKosong = document.querySelector(".menu-kosong");
const tombolFilter = document.querySelectorAll(".filter button");
const inputCari = document.querySelector("#cari-menu");
const selectUrutkan = document.querySelector("#urutkan");
const selectPilihMenu = document.querySelector("#pilih-menu");

let kategoriAktif = "semua";

function isiPilihanMenu() {
  if (!selectPilihMenu) return;
  const nilaiLama = selectPilihMenu.value;
  const daftar = ambilMenu();

  selectPilihMenu.innerHTML = '<option value="">-- Pilih Menu --</option>';
  daftar.forEach(function (item) {
    const opsi = document.createElement("option");
    opsi.value = item.nama;
    opsi.textContent = `${item.nama} - ${formatRupiah(item.harga)}`;
    selectPilihMenu.appendChild(opsi);
  });

  if (nilaiLama) {
    selectPilihMenu.value = nilaiLama;
  }
}

function tampilkanMenu() {
  if (!gridMenu) return;
  const kataKunci = (inputCari ? inputCari.value : "").trim().toLowerCase();
  const urutan = selectUrutkan ? selectUrutkan.value : "bawaan";

  let hasil = ambilMenu().filter(function (item) {
    const cocokKategori = kategoriAktif === "semua" || item.kategori === kategoriAktif;
    const cocokCari = item.nama.toLowerCase().includes(kataKunci);
    return cocokKategori && cocokCari;
  });

  if (urutan === "termurah") {
    hasil.sort((a, b) => a.harga - b.harga);
  } else if (urutan === "termahal") {
    hasil.sort((a, b) => b.harga - a.harga);
  }

  gridMenu.innerHTML = "";

  if (hasil.length === 0) {
    if (menuKosong) menuKosong.hidden = false;
    return;
  }

  if (menuKosong) menuKosong.hidden = true;

  hasil.forEach(function (item) {
    const kartu = document.createElement("article");
    kartu.className = "kartu-menu";
    kartu.innerHTML = `
      <span class="kategori">${item.kategori}</span>
      <h3>${item.nama}</h3>
      <p>${item.deskripsi || "Menu pilihan dari Kopi Banua."}</p>
      <p class="harga">${formatRupiah(item.harga)}</p>
    `;
    gridMenu.appendChild(kartu);
  });
}

tombolFilter.forEach(function (btn) {
  btn.addEventListener("click", function () {
    tombolFilter.forEach(function (b) {
      b.classList.remove("aktif");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("aktif");
    btn.setAttribute("aria-pressed", "true");
    kategoriAktif = btn.dataset.kategori;
    tampilkanMenu();
  });
});

if (inputCari) inputCari.addEventListener("input", tampilkanMenu);
if (selectUrutkan) selectUrutkan.addEventListener("change", tampilkanMenu);

// --- 4. FORM PEMESANAN ---
const formPesan = document.querySelector("#form-pesan");
const inputNama = document.querySelector("#nama");
const inputWa = document.querySelector("#wa");
const inputJumlah = document.querySelector("#jumlah");
const inputCatatan = document.querySelector("#catatan");
const perkiraanTotal = document.querySelector("#perkiraan-total");
const pesanGalat = document.querySelector("#pesan-galat");
const pesanSukses = document.querySelector("#pesan-sukses");

function hitungPerkiraan() {
  if (!selectPilihMenu || !inputJumlah || !perkiraanTotal) return 0;
  const menuDipilih = ambilMenu().find((m) => m.nama === selectPilihMenu.value);
  const jumlah = Number(inputJumlah.value) || 0;
  const total = menuDipilih ? menuDipilih.harga * jumlah : 0;
  perkiraanTotal.textContent = formatRupiah(total);
  return total;
}

if (selectPilihMenu) selectPilihMenu.addEventListener("change", hitungPerkiraan);
if (inputJumlah) inputJumlah.addEventListener("input", hitungPerkiraan);

if (formPesan) {
  formPesan.addEventListener("submit", function (e) {
    e.preventDefault();
    if (pesanGalat) pesanGalat.hidden = true;
    if (pesanSukses) pesanSukses.hidden = true;

    const nama = inputNama.value.trim();
    const wa = inputWa.value.trim();
    const menu = selectPilihMenu.value;
    const jumlah = Number(inputJumlah.value);
    const caraEl = document.querySelector('input[name="cara"]:checked');
    const cara = caraEl ? caraEl.value : "Ambil di kedai";
    const catatan = inputCatatan ? inputCatatan.value.trim() : "";

    const galat = [];
    if (nama.length < 3) galat.push("Nama minimal 3 huruf.");
    if (!/^08[0-9]{8,11}$/.test(wa)) galat.push("Nomor WhatsApp harus diawali 08 (10–13 digit).");
    if (!menu) galat.push("Silakan pilih menu terlebih dahulu.");
    if (jumlah < 1 || jumlah > 20) galat.push("Jumlah pesanan antara 1 sampai 20.");

    if (galat.length > 0) {
      if (pesanGalat) {
        pesanGalat.innerHTML = galat.join("<br>");
        pesanGalat.hidden = false;
      }
      return;
    }

    const total = hitungPerkiraan();
    const sekarang = new Date();
    const waktu = sekarang.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

    const pesananBaru = {
      id: Date.now(),
      waktu: waktu,
      nama: nama,
      wa: wa,
      menu: menu,
      jumlah: jumlah,
      cara: cara,
      catatan: catatan,
      total: total,
      status: "Baru"
    };

    // Baca data TERBARU dari localStorage, tambahkan pesanan baru, lalu simpan
    const daftarTerbaru = ambilPesanan();
    daftarTerbaru.push(pesananBaru);
    simpanPesanan(daftarTerbaru);

    formPesan.reset();
    hitungPerkiraan();
    tampilkanPesanan();

    if (pesanSukses) {
      pesanSukses.textContent = `Terima kasih, ${nama}! Pesanan ${menu} (${jumlah}x) berhasil dikirim.`;
      pesanSukses.hidden = false;
    }
  });
}

// --- 5. RIWAYAT PESANAN SAYA ---
const tbodyPesanan = document.querySelector("#tabel-pesanan tbody");
const totalSemuaEl = document.querySelector("#total-semua");
const jumlahPesananEl = document.querySelector("#jumlah-pesanan");
const tabelKosong = document.querySelector(".tabel-kosong");
const tombolKosongkan = document.querySelector("#kosongkan");

function tampilkanPesanan() {
  if (!tbodyPesanan) return;
  const semua = ambilPesanan();
  tbodyPesanan.innerHTML = "";

  let totalKeseluruhan = 0;

  if (semua.length === 0) {
    if (tabelKosong) tabelKosong.hidden = false;
  } else {
    if (tabelKosong) tabelKosong.hidden = true;

    semua.forEach(function (p) {
      totalKeseluruhan += Number(p.total || 0);
      const baris = document.createElement("tr");
      baris.innerHTML = `
        <td>${p.waktu || "-"}</td>
        <td></td>
        <td>${p.menu}</td>
        <td>${p.jumlah}</td>
        <td>${formatRupiah(p.total)}</td>
        <td>${p.status || "Baru"}</td>
        <td>
          <button type="button" class="tombol-hapus" data-id="${p.id}">Hapus</button>
        </td>
      `;
      baris.children[1].textContent = p.nama;
      tbodyPesanan.appendChild(baris);
    });
  }

  if (totalSemuaEl) totalSemuaEl.textContent = formatRupiah(totalKeseluruhan);
  if (jumlahPesananEl) jumlahPesananEl.textContent = `${semua.length} pesanan`;
}

if (tbodyPesanan) {
  tbodyPesanan.addEventListener("click", function (e) {
    if (!e.target.classList.contains("tombol-hapus")) return;
    const id = e.target.dataset.id;
    const sisa = ambilPesanan().filter((p) => String(p.id) !== String(id));
    simpanPesanan(sisa);
    tampilkanPesanan();
  });
}

if (tombolKosongkan) {
  tombolKosongkan.addEventListener("click", function () {
    if (ambilPesanan().length === 0) return;
    if (confirm("Kosongkan semua riwayat pesanan?")) {
      simpanPesanan([]);
      tampilkanPesanan();
    }
  });
}

// --- 6. SINKRONISASI OTOMATIS DENGAN DASHBOARD ADMIN ---
window.addEventListener("storage", function (e) {
  if (e.key === KUNCI_PESANAN) {
    tampilkanPesanan();
  }
  if (e.key === KUNCI_PRODUK) {
    isiPilihanMenu();
    tampilkanMenu();
  }
});

// --- 7. INISIALISASI HALAMAN ---
const tahunEl = document.querySelector("#tahun");
if (tahunEl) tahunEl.textContent = new Date().getFullYear();

isiPilihanMenu();
tampilkanMenu();
hitungPerkiraan();
tampilkanPesanan();