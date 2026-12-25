
document.addEventListener("DOMContentLoaded", function () {

    const gridMenu = document.querySelector(".grid-menu");
    const filterButtons = document.querySelectorAll("[data-kategori]");
    const cariMenu = document.getElementById("cari-menu");
    const urutkan = document.getElementById("urutkan");

    const pilihMenu = document.getElementById("pilih-menu");
    const jumlahInput = document.getElementById("jumlah");
    const perkiraanTotal = document.getElementById("perkiraan-total");

    const formPesan = document.getElementById("form-pesan");
    const pesanGalat = document.getElementById("pesan-galat");
    const pesanSukses = document.getElementById("pesan-sukses");

    const tabelBody = document.querySelector("#tabel-pesanan tbody");
    const totalSemua = document.getElementById("total-semua");
    const jumlahPesanan = document.getElementById("jumlah-pesanan");
    const tabelKosong = document.querySelector(".tabel-kosong");

    const tombolKosongkan = document.getElementById("kosongkan");

    let kategoriAktif = "semua";

    const formatRupiah = function (angka) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(angka);
    };

    // DATA RIWAYAT PESANAN
    function ambilPesanan() {
        try {
            const data = JSON.parse(
                localStorage.getItem("pesananKopiBanua")
            );

            return Array.isArray(data) ? data : [];
        } catch (error) {
            return [];
        }
    }

    let riwayatPesanan = ambilPesanan();

    function simpanPesanan() {
        localStorage.setItem(
            "pesananKopiBanua",
            JSON.stringify(riwayatPesanan)
        );
    }

    // MENAMPILKAN MENU
    function tampilkanMenu() {

        const kataKunci = cariMenu.value.toLowerCase();

        let hasil = daftarMenu.filter(function (menu) {

            const cocokKategori =
                kategoriAktif === "semua" ||
                menu.kategori === kategoriAktif;

            const cocokPencarian =
                menu.nama.toLowerCase().includes(kataKunci) ||
                menu.deskripsi.toLowerCase().includes(kataKunci);

            return cocokKategori && cocokPencarian;
        });

        if (urutkan.value === "termurah") {
            hasil.sort((a, b) => a.harga - b.harga);
        }

        if (urutkan.value === "termahal") {
            hasil.sort((a, b) => b.harga - a.harga);
        }

        gridMenu.innerHTML = "";

        document.querySelector(".menu-kosong").hidden =
            hasil.length !== 0;

        hasil.forEach(function (menu) {

            const kartu = document.createElement("article");
            kartu.className = "kartu-menu";

            const gambar = document.createElement("img");
            gambar.src = menu.gambar;
            gambar.alt = menu.nama;
            gambar.loading = "lazy";

            gambar.onerror = function () {
                gambar.alt = "Gambar tidak ditemukan: " + menu.nama;
                gambar.classList.add("gambar-error");
            };

            const isi = document.createElement("div");
            isi.className = "isi-menu";

            const kategori = document.createElement("span");
            kategori.className = "kategori-menu";
            kategori.textContent = menu.kategori;

            const judul = document.createElement("h3");
            judul.textContent = menu.nama;

            const deskripsi = document.createElement("p");
            deskripsi.textContent = menu.deskripsi;

            const harga = document.createElement("h4");
            harga.textContent = formatRupiah(menu.harga);

            const tombol = document.createElement("button");
            tombol.type = "button";
            tombol.className = "tombol tombol-utama";
            tombol.textContent = "Pesan Sekarang";

            tombol.addEventListener("click", function () {
                pilihMenu.value = String(menu.id);
                hitungTotal();

                document.getElementById("pesan").scrollIntoView({
                    behavior: "smooth"
                });
            });

            isi.append(kategori, judul, deskripsi, harga, tombol);
            kartu.append(gambar, isi);
            gridMenu.appendChild(kartu);
        });
    }

    // FILTER KATEGORI
    filterButtons.forEach(function (tombol) {

        tombol.addEventListener("click", function () {

            kategoriAktif = tombol.dataset.kategori;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("aktif");
                btn.setAttribute("aria-pressed", "false");
            });

            tombol.classList.add("aktif");
            tombol.setAttribute("aria-pressed", "true");

            tampilkanMenu();
        });
    });

    cariMenu.addEventListener("input", tampilkanMenu);
    urutkan.addEventListener("change", tampilkanMenu);

    // ISI PILIHAN MENU PADA FORM
    daftarMenu.forEach(function (menu) {

        const option = document.createElement("option");

        option.value = menu.id;
        option.textContent =
            menu.nama + " - " + formatRupiah(menu.harga);

        pilihMenu.appendChild(option);
    });

    // HITUNG TOTAL
    function hitungTotal() {

        const idMenu = Number(pilihMenu.value);

        const menu = daftarMenu.find(function (item) {
            return item.id === idMenu;
        });

        const jumlah = Number(jumlahInput.value);

        if (!menu || !Number.isInteger(jumlah) ||
            jumlah < 1 || jumlah > 20) {
            perkiraanTotal.textContent = formatRupiah(0);
            return;
        }

        perkiraanTotal.textContent =
            formatRupiah(menu.harga * jumlah);
    }

    pilihMenu.addEventListener("change", hitungTotal);
    jumlahInput.addEventListener("input", hitungTotal);

    // MENAMPILKAN RIWAYAT PESANAN
    function tampilkanPesanan() {

        tabelBody.innerHTML = "";

        let total = 0;

        tabelKosong.hidden = riwayatPesanan.length !== 0;

        riwayatPesanan.forEach(function (pesanan) {

            total += pesanan.total;

            const baris = document.createElement("tr");

            const data = [
                pesanan.waktu,
                pesanan.nama,
                pesanan.menu,
                pesanan.jumlah,
                formatRupiah(pesanan.total),
                pesanan.status
            ];

            data.forEach(function (nilai) {
                const td = document.createElement("td");
                td.textContent = nilai;
                baris.appendChild(td);
            });

            const kolomAksi = document.createElement("td");

            const tombolHapus = document.createElement("button");
            tombolHapus.type = "button";
            tombolHapus.textContent = "Hapus";
            tombolHapus.className = "tombol-hapus";

            tombolHapus.addEventListener("click", function () {
                riwayatPesanan = riwayatPesanan.filter(function (item) {
                    return item.id !== pesanan.id;
                });

                simpanPesanan();
                tampilkanPesanan();
            });

            kolomAksi.appendChild(tombolHapus);
            baris.appendChild(kolomAksi);

            tabelBody.appendChild(baris);
        });

        totalSemua.textContent = formatRupiah(total);

        jumlahPesanan.textContent =
            riwayatPesanan.length + " pesanan";
    }

    // FORM PEMESANAN
    formPesan.addEventListener("submit", function (event) {

        event.preventDefault();

        pesanGalat.hidden = true;
        pesanSukses.hidden = true;

        const nama = document.getElementById("nama").value.trim();
        const wa = document.getElementById("wa").value.trim();
        const idMenu = Number(pilihMenu.value);
        const jumlah = Number(jumlahInput.value);
        const catatan = document.getElementById("catatan").value.trim();

        const menu = daftarMenu.find(function (item) {
            return item.id === idMenu;
        });

        const cara = document.querySelector(
            'input[name="cara"]:checked'
        ).value;

        let kesalahan = "";

        if (nama.length < 3 || nama.length > 50) {
            kesalahan = "Nama harus terdiri dari 3 sampai 50 karakter.";
        } else if (!/^08[0-9]{8,11}$/.test(wa)) {
            kesalahan = "Nomor WhatsApp harus diawali 08 dan terdiri dari 10-13 digit.";
        } else if (!menu) {
            kesalahan = "Silakan pilih menu terlebih dahulu.";
        } else if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 20) {
            kesalahan = "Jumlah pesanan harus antara 1 sampai 20.";
        } else if (catatan.length > 200) {
            kesalahan = "Catatan maksimal 200 karakter.";
        }

        if (kesalahan) {
            pesanGalat.textContent = kesalahan;
            pesanGalat.hidden = false;
            pesanGalat.focus();
            return;
        }

        const pesananBaru = {
            id: Date.now() + Math.random(),
            waktu: new Date().toLocaleString("id-ID"),
            nama: nama,
            wa: wa,
            menu: menu.nama,
            jumlah: jumlah,
            harga: menu.harga,
            total: menu.harga * jumlah,
            cara: cara,
            catatan: catatan,
            status: "Menunggu"
        };

        riwayatPesanan.push(pesananBaru);

        simpanPesanan();
        tampilkanPesanan();

        pesanSukses.textContent =
            "Pesanan berhasil disimpan! Total pembayaran: " +
            formatRupiah(pesananBaru.total);

        pesanSukses.hidden = false;

        formPesan.reset();

        pilihMenu.value = "";
        jumlahInput.value = 1;

        hitungTotal();

        document.getElementById("pesanan-saya").scrollIntoView({
            behavior: "smooth"
        });
    });

    // KOSONGKAN SEMUA PESANAN
    tombolKosongkan.addEventListener("click", function () {

        if (riwayatPesanan.length === 0) {
            alert("Belum ada pesanan untuk dihapus.");
            return;
        }

        const yakin = confirm(
            "Apakah kamu yakin ingin menghapus semua pesanan?"
        );

        if (yakin) {
            riwayatPesanan = [];
            simpanPesanan();
            tampilkanPesanan();
        }
    });

    // MODE GELAP
    const tombolTema = document.querySelector(".tombol-tema");

    if (localStorage.getItem("temaKopiBanua") === "gelap") {
        document.body.classList.add("gelap");
        tombolTema.textContent = "☀";
    }

    tombolTema.addEventListener("click", function () {

        document.body.classList.toggle("gelap");

        const gelap = document.body.classList.contains("gelap");

        localStorage.setItem(
            "temaKopiBanua",
            gelap ? "gelap" : "terang"
        );

        tombolTema.textContent = gelap ? "☀" : "☾";
        tombolTema.setAttribute("aria-pressed", String(gelap));
    });

    // NAVIGASI MOBILE
    const tombolMenu = document.querySelector(".tombol-menu");
    const menuUtama = document.getElementById("menu-utama");

    tombolMenu.addEventListener("click", function () {

        const terbuka = menuUtama.classList.toggle("terbuka");

        tombolMenu.setAttribute("aria-expanded", String(terbuka));
        tombolMenu.setAttribute(
            "aria-label",
            terbuka ? "Tutup navigasi" : "Buka navigasi"
        );
    });

    menuUtama.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menuUtama.classList.remove("terbuka");
            tombolMenu.setAttribute("aria-expanded", "false");
        });
    });

    // TAHUN OTOMATIS
    document.getElementById("tahun").textContent =
        new Date().getFullYear();

    // JALANKAN SEMUA FITUR
    tampilkanMenu();
    tampilkanPesanan();
    hitungTotal();

});
