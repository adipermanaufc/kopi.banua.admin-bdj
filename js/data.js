
const daftarMenu = [

    // =====================================
    // KATEGORI 1: KOPI
    // =====================================

    {
        id: 1,
        nama: "Americano",
        kategori: "Kopi",
        harga: 15000,
        gambar: "img/americano.jpg",
        deskripsi: "Kopi hitam dengan rasa kuat dan aroma khas."
    },
    {
        id: 2,
        nama: "Cappuccino",
        kategori: "Kopi",
        harga: 18000,
        gambar: "img/cappuccino.jpg",
        deskripsi: "Perpaduan espresso, susu, dan foam lembut."
    },
    {
        id: 3,
        nama: "Kopi Susu Gula Aren",
        kategori: "Kopi",
        harga: 18000,
        gambar: "img/kopi-susu.jpeg",
        deskripsi: "Kopi susu dengan manis alami gula aren."
    },
    {
        id: 4,
        nama: "Kopi Tubruk Banua",
        kategori: "Kopi",
        harga: 12000,
        gambar: "img/kopi-tubruk-banua.jpg",
        deskripsi: "Kopi robusta lokal dengan cita rasa tradisional."
    },
    {
        id: 5,
        nama: "Cafe Latte",
        kategori: "Kopi",
        harga: 28000,
        gambar: "img/cafe-latte.jpg",
        deskripsi: "Espresso dengan campuran susu steamed yang lembut dan rasa kopi seimbang."
    },
    {
        id: 6,
        nama: "Caramel Macchiato",
        kategori: "Kopi",
        harga: 30000,
        gambar: "img/caramel-macchiato.jpg",
        deskripsi: "Perpaduan espresso, susu segar, es batu, dan saus karamel."
    },
    {
        id: 16,
        nama: "Vanilla Latte",
        kategori: "Kopi",
        harga: 28000,
        gambar: "img/vanilla-latte.jpg",
        deskripsi: "Espresso dengan susu segar dan sirup vanilla yang memberikan rasa manis lembut."
    },


    // =====================================
    // KATEGORI 2: NON-KOPI
    // =====================================

    {
        id: 7,
        nama: "Teh Tarik",
        kategori: "Non-Kopi",
        harga: 12000,
        gambar: "img/teh-tarik.jpg",
        deskripsi: "Teh susu dengan tekstur lembut dan aroma khas."
    },
    {
        id: 8,
        nama: "Matcha Latte",
        kategori: "Non-Kopi",
        harga: 30000,
        gambar: "img/matcha-latte.jpg",
        deskripsi: "Minuman teh hijau premium dengan susu segar yang lembut."
    },
    {
        id: 9,
        nama: "Chocolate Latte",
        kategori: "Non-Kopi",
        harga: 28000,
        gambar: "img/chocolate-latte.jpg",
        deskripsi: "Minuman cokelat pekat dengan susu segar, es batu, whipped cream, dan taburan cokelat."
    },
    {
        id: 13,
        nama: "Es Lemon Tea",
        kategori: "Non-Kopi",
        harga: 18000,
        gambar: "img/es-lemon-tea.jpg",
        deskripsi: "Teh segar dengan perasan lemon asli yang menyegarkan."
    },
    {
        id: 15,
        nama: "Red Velvet Latte",
        kategori: "Non-Kopi",
        harga: 30000,
        gambar: "img/red-velvet-latte.jpg",
        deskripsi: "Minuman creamy dengan rasa red velvet yang lembut dan manis."
    },
    {
        id: 17,
        nama: "Strawberry Latte",
        kategori: "Non-Kopi",
        harga: 28000,
        gambar: "img/strawberry-latte.jpg",
        deskripsi: "Perpaduan susu segar dan sirup stroberi dengan rasa manis dan creamy."
    },
    {
        id: 18,
        nama: "Thai Tea Latte",
        kategori: "Non-Kopi",
        harga: 25000,
        gambar: "img/thai-tea-latte.jpg",
        deskripsi: "Teh Thailand dengan campuran susu creamy dan aroma khas."
    },
    {
        id: 19,
        nama: "Taro Latte",
        kategori: "Non-Kopi",
        harga: 25000,
        gambar: "img/taro-latte.jpg",
        deskripsi: "Minuman taro dengan susu segar, rasa manis lembut dan tekstur creamy."
    },
    {
        id: 23,
        nama: "Strawberry Milkshake",
        kategori: "Non-Kopi",
        harga: 28000,
        gambar: "img/strawberry-milkshake.jpg",
        deskripsi: "Susu dan stroberi yang diblender hingga lembut dengan topping whipped cream."
    },


    // =====================================
    // KATEGORI 3: CAMILAN
    // =====================================

    {
        id: 10,
        nama: "Roti Bakar Srikaya",
        kategori: "Camilan",
        harga: 15000,
        gambar: "img/roti-bakar-srikaya.jpg",
        deskripsi: "Roti bakar renyah dengan selai srikaya."
    },
    {
        id: 11,
        nama: "Kentang Goreng",
        kategori: "Camilan",
        harga: 20000,
        gambar: "img/kentang-goreng.jpg",
        deskripsi: "Kentang goreng renyah dengan taburan bumbu pilihan dan saus tomat."
    },
    {
        id: 12,
        nama: "Pisang Goreng Cokelat Keju",
        kategori: "Camilan",
        harga: 20000,
        gambar: "img/pisang-goreng.jpg",
        deskripsi: "Pisang goreng renyah dan hangat dengan saus cokelat serta taburan keju parut."
    },
    {
        id: 14,
        nama: "Waffle Cokelat",
        kategori: "Camilan",
        harga: 25000,
        gambar: "img/waffle-cokelat.jpg",
        deskripsi: "Waffle lembut dengan topping saus cokelat dan es krim vanilla."
    },
    {
        id: 20,
        nama: "Croissant Cokelat",
        kategori: "Camilan",
        harga: 22000,
        gambar: "img/croissant-cokelat.jpg",
        deskripsi: "Pastry berlapis yang renyah di luar dengan isian cokelat manis."
    },
    {
        id: 21,
        nama: "Cheesecake Berry",
        kategori: "Camilan",
        harga: 30000,
        gambar: "img/cheesecake-berry.jpg",
        deskripsi: "Cheesecake lembut dan creamy dengan topping saus berry dan buah segar."
    },
    {
        id: 22,
        nama: "Cake Cokelat",
        kategori: "Camilan",
        harga: 25000,
        gambar: "img/cake-cokelat.jpg",
        deskripsi: "Kue cokelat lembut dengan lapisan krim dan ganache cokelat."
    }

];
