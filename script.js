// =============================================
// 1. DATA AWAL SISTEM
// =============================================

// Data pelanggan
let pelanggan = [
  { id_pelanggan: 1, nama_pelanggan: "Iqbal" },
  { id_pelanggan: 2, nama_pelanggan: "Hilal" },
  { id_pelanggan: 3, nama_pelanggan: "Farid" },
  { id_pelanggan: 4, nama_pelanggan: "Ana" },
];

// Data kasir
let kasir = [
  { id_kasir: 1, nama_kasir: "Mira", username: "Mira01", password: "Kasir01" },
  { id_kasir: 2, nama_kasir: "Yaya", username: "Yaya02", password: "Kasir02" },
  {
    id_kasir: 3,
    nama_kasir: "Bagus",
    username: "Bagus02",
    password: "Kasir03",
  },
];

// Data kategori
let kategori = [
  { id_kategori: 1, nama_kategori: "Alat Tulis" },
  { id_kategori: 2, nama_kategori: "Buku" },
  { id_kategori: 3, nama_kategori: "Perlengkapan Kantor" },
  { id_kategori: 4, nama_kategori: "Peralatan Gambar" },
];

// Data barang
let barang = [
  {
    id_barang: 1,
    id_kategori: 1,
    nama_barang: "Pensil",
    harga: 3000,
    stok: 100,
  },
  {
    id_barang: 2,
    id_kategori: 1,
    nama_barang: "Pulpen",
    harga: 5000,
    stok: 80,
  },
  {
    id_barang: 3,
    id_kategori: 2,
    nama_barang: "Buku Tulis",
    harga: 7000,
    stok: 60,
  },
  {
    id_barang: 4,
    id_kategori: 2,
    nama_barang: "Buku Gambar",
    harga: 10000,
    stok: 40,
  },
  {
    id_barang: 5,
    id_kategori: 3,
    nama_barang: "Penggaris",
    harga: 4000,
    stok: 50,
  },
  {
    id_barang: 6,
    id_kategori: 4,
    nama_barang: "Pensil Warna",
    harga: 15000,
    stok: 30,
  },
  {
    id_barang: 7,
    id_kategori: 3,
    nama_barang: "Penghapus",
    harga: 2000,
    stok: 90,
  },
];

// Data penjualan dan detail dimulai kosong.
// Transaksi dapat ditambahkan melalui website.
// Detail penjualan dibuat OTOMATIS saat penjualan disimpan.
let penjualan = [];
let detail = [];

// =============================================
// 2. PENGATURAN DATA DAN LOCAL STORAGE
// =============================================

// Mengambil data yang tersimpan di browser
function ambilData() {
  let dataLama = localStorage.getItem("sipenbar");

  if (dataLama !== null) {
    let data = JSON.parse(dataLama);

    pelanggan = data.pelanggan;
    kasir = data.kasir;
    kategori = data.kategori;
    barang = data.barang;
    penjualan = data.penjualan;
    detail = data.detail;
  } else {
    simpanData();
  }
}

// Menyimpan data ke browser
function simpanData() {
  let data = {
    pelanggan: pelanggan,
    kasir: kasir,
    kategori: kategori,
    barang: barang,
    penjualan: penjualan,
    detail: detail,
  };

  localStorage.setItem("sipenbar", JSON.stringify(data));
}

// =============================================
// 3. PENGATURAN HALAMAN
// =============================================

let jenisData = "";
let idEdit = null;

// Fungsi untuk membuka halaman
function bukaHalaman(namaHalaman) {
  let semuaHalaman = document.getElementsByClassName("halaman");

  for (let i = 0; i < semuaHalaman.length; i++) {
    semuaHalaman[i].classList.remove("aktif");
  }

  if (namaHalaman === "beranda") {
    document.getElementById("beranda").classList.add("aktif");
  } else if (namaHalaman === "laporan") {
    document.getElementById("laporan").classList.add("aktif");
  } else {
    jenisData = namaHalaman;

    document.getElementById("halamanData").classList.add("aktif");

    document.getElementById("pencarian").value = "";

    tampilkanData();
  }

  // Mengubah menu yang sedang aktif
  let semuaMenu = document.getElementsByClassName("menu-link");

  for (let i = 0; i < semuaMenu.length; i++) {
    semuaMenu[i].classList.remove("aktif-menu");
  }

  let menuAktif = document.querySelector(
    `.menu-link[onclick="bukaHalaman('${namaHalaman}')"]`,
  );

  if (menuAktif !== null) {
    menuAktif.classList.add("aktif-menu");
  }

  updateDashboard();
}

// =============================================
// 4. KONFIGURASI DATA
// =============================================

// Menentukan nama tabel dan kolom
const konfigurasi = {
  pelanggan: {
    judul: "Data Pelanggan",
    id: "id_pelanggan",
    kolom: [
      ["id_pelanggan", "ID Pelanggan"],
      ["nama_pelanggan", "Nama Pelanggan"],
    ],
    form: [["nama_pelanggan", "Nama Pelanggan", "text"]],
  },

  kasir: {
    judul: "Data Kasir",
    id: "id_kasir",
    kolom: [
      ["id_kasir", "ID Kasir"],
      ["nama_kasir", "Nama Kasir"],
      ["username", "Username"],
      ["password", "Password"],
    ],
    form: [
      ["nama_kasir", "Nama Kasir", "text"],
      ["username", "Username", "text"],
      ["password", "Password", "password"],
    ],
  },

  kategori: {
    judul: "Data Kategori",
    id: "id_kategori",
    kolom: [
      ["id_kategori", "ID Kategori"],
      ["nama_kategori", "Nama Kategori"],
    ],
    form: [["nama_kategori", "Nama Kategori", "text"]],
  },

  barang: {
    judul: "Data Barang",
    id: "id_barang",
    kolom: [
      ["id_barang", "ID Barang"],
      ["nama_barang", "Nama Barang"],
      ["kategori", "Kategori"],
      ["harga", "Harga"],
      ["stok", "Stok"],
    ],
    form: [
      ["id_kategori", "Kategori", "selectKategori"],
      ["nama_barang", "Nama Barang", "text"],
      ["harga", "Harga", "number"],
      ["stok", "Stok", "number"],
    ],
  },

  // PENJUALAN: ditambah daftar barang yang dibeli
  penjualan: {
    judul: "Data Penjualan",
    id: "id_penjualan",
    kolom: [
      ["id_penjualan", "ID Penjualan"],
      ["pelanggan", "Pelanggan"],
      ["kasir", "Kasir"],
      ["tanggal_transaksi", "Tanggal Transaksi"],
      ["barang_dibeli", "Barang Dibeli"],
      ["total_bayar", "Total Bayar"],
    ],
    form: [
      ["id_pelanggan", "Pelanggan", "selectPelanggan"],
      ["id_kasir", "Kasir", "selectKasir"],
      ["tanggal_transaksi", "Tanggal Transaksi", "date"],
      ["barang_dibeli", "Barang yang Dibeli", "itemPenjualan"],
    ],
  },

  // DETAIL: hanya untuk dilihat, terisi otomatis dari penjualan
  detail: {
    judul: "Detail Penjualan",
    id: "id_detail",
    kolom: [
      ["id_detail", "ID Detail"],
      ["id_penjualan", "ID Penjualan"],
      ["barang", "Nama Barang"],
      ["jumlah", "Jumlah"],
      ["harga_satuan", "Harga Satuan"],
      ["subtotal", "Subtotal"],
    ],
    form: [],
  },
};

// =============================================
// 5. MEMILIH DATA BERDASARKAN MENU
// =============================================

function ambilArray() {
  if (jenisData === "pelanggan") return pelanggan;
  if (jenisData === "kasir") return kasir;
  if (jenisData === "kategori") return kategori;
  if (jenisData === "barang") return barang;
  if (jenisData === "penjualan") return penjualan;
  if (jenisData === "detail") return detail;

  return [];
}

// =============================================
// 6. FUNGSI FORMAT RUPIAH
// =============================================

function rupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

// Menghindari karakter HTML yang tidak diinginkan
function aman(nilai) {
  return String(nilai ?? "").replace(/[&<>"']/g, function (karakter) {
    let pengganti = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return pengganti[karakter];
  });
}

// =============================================
// 7. MENAMPILKAN DATA DALAM TABEL
// =============================================

function tampilkanData() {
  let data = ambilArray();
  let pengaturan = konfigurasi[jenisData];

  // Halaman detail hanya untuk dilihat (tanpa tombol tambah/edit/hapus)
  let modeDetail = jenisData === "detail";

  document.getElementById("judulHalaman").innerHTML = pengaturan.judul;

  // Mengatur tombol Tambah Data dan keterangan khusus detail
  let tombolTambah = document.querySelector("#halamanData .btn-primary");
  let keterangan = document.getElementById("keteranganDetail");

  if (keterangan === null) {
    keterangan = document.createElement("div");
    keterangan.id = "keteranganDetail";
    keterangan.className = "alert alert-info mt-3 mb-0";
    keterangan.innerHTML =
      '<i class="bi bi-info-circle"></i> Data detail terisi ' +
      "<b>otomatis</b> dari menu Penjualan. Untuk menambah atau " +
      "mengubah, silakan lakukan di menu Penjualan.";

    let halamanData = document.getElementById("halamanData");
    halamanData.insertBefore(keterangan, halamanData.children[1]);
  }

  keterangan.style.display = modeDetail ? "block" : "none";

  if (tombolTambah !== null) {
    tombolTambah.style.display = modeDetail ? "none" : "";
  }

  // Membuat judul kolom
  let kepala = "<tr>";

  for (let i = 0; i < pengaturan.kolom.length; i++) {
    kepala += `<th>${pengaturan.kolom[i][1]}</th>`;
  }

  if (!modeDetail) {
    kepala += "<th>Aksi</th>";
  }

  kepala += "</tr>";

  document.getElementById("judulTabel").innerHTML = kepala;

  // Membuat isi tabel
  let isi = "";

  for (let i = 0; i < data.length; i++) {
    isi += "<tr>";

    for (let j = 0; j < pengaturan.kolom.length; j++) {
      let kolom = pengaturan.kolom[j][0];
      let nilai = data[i][kolom];
      let tampilHTML = false;

      // Menampilkan nama kategori
      if (kolom === "kategori") {
        let dataKategori = kategori.find(
          (item) => item.id_kategori == data[i].id_kategori,
        );

        nilai = dataKategori ? dataKategori.nama_kategori : "-";
      }

      // Menampilkan nama pelanggan
      if (kolom === "pelanggan") {
        let dataPelanggan = pelanggan.find(
          (item) => item.id_pelanggan == data[i].id_pelanggan,
        );

        nilai = dataPelanggan ? dataPelanggan.nama_pelanggan : "-";
      }

      // Menampilkan nama kasir
      if (kolom === "kasir") {
        let dataKasir = kasir.find((item) => item.id_kasir == data[i].id_kasir);

        nilai = dataKasir ? dataKasir.nama_kasir : "-";
      }

      // Menampilkan nama barang
      if (kolom === "barang") {
        let dataBarang = barang.find(
          (item) => item.id_barang == data[i].id_barang,
        );

        nilai = dataBarang ? dataBarang.nama_barang : "-";
      }

      // Menampilkan ringkasan barang yang dibeli pada penjualan
      if (kolom === "barang_dibeli") {
        let daftar = detail.filter(
          (item) => item.id_penjualan == data[i].id_penjualan,
        );

        let teks = [];

        for (let k = 0; k < daftar.length; k++) {
          let dataBarang = barang.find(
            (item) => item.id_barang == daftar[k].id_barang,
          );

          let namaBarang = dataBarang ? dataBarang.nama_barang : "-";

          teks.push(
            aman(namaBarang) +
              " (" +
              daftar[k].jumlah +
              " x " +
              rupiah(daftar[k].harga_satuan) +
              ")",
          );
        }

        nilai = teks.length > 0 ? teks.join("<br>") : "-";
        tampilHTML = true;
      }

      // Format rupiah
      if (
        kolom === "harga" ||
        kolom === "harga_satuan" ||
        kolom === "subtotal" ||
        kolom === "total_bayar"
      ) {
        nilai = rupiah(nilai);
      }

      // Menyembunyikan password pada tabel
      if (kolom === "password") {
        nilai = "********";
      }

      isi += `<td>${tampilHTML ? nilai : aman(nilai)}</td>`;
    }

    if (!modeDetail) {
      isi += `
                <td class="text-nowrap">

                    <button class="btn btn-warning btn-sm"
                        onclick="editData(${data[i][pengaturan.id]})">
                        <i class="bi bi-pencil"></i>
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="hapusData(${data[i][pengaturan.id]})">
                        <i class="bi bi-trash"></i>
                    </button>

                </td>
            `;
    }

    isi += "</tr>";
  }

  if (data.length === 0) {
    let jumlahKolom = pengaturan.kolom.length + (modeDetail ? 0 : 1);

    isi = `
            <tr>
                <td colspan="${jumlahKolom}"
                    class="text-center">
                    Belum ada data.
                </td>
            </tr>
        `;
  }

  document.getElementById("isiTabel").innerHTML = isi;
}

// =============================================
// 8. MENAMPILKAN FORM TAMBAH DATA
// =============================================

function tampilkanForm() {
  // Detail tidak bisa ditambah manual
  if (jenisData === "detail") return;

  idEdit = null;

  document.getElementById("halamanData").classList.remove("aktif");

  document.getElementById("halamanForm").classList.add("aktif");

  document.getElementById("judulForm").innerHTML =
    "Form Tambah " + konfigurasi[jenisData].judul;

  buatForm({});
}

// =============================================
// 9. MEMBUAT KOLOM FORMULIR
// =============================================

function buatForm(data) {
  let pengaturan = konfigurasi[jenisData];

  let isiForm = "";

  for (let i = 0; i < pengaturan.form.length; i++) {
    let namaKolom = pengaturan.form[i][0];
    let label = pengaturan.form[i][1];
    let tipe = pengaturan.form[i][2];

    let nilai = data[namaKolom] ?? "";

    // Daftar barang yang dibeli (khusus penjualan)
    if (tipe === "itemPenjualan") {
      isiForm += `
                <div class="col-12">

                    <div class="d-flex justify-content-between
                        align-items-center mb-2">

                        <h6 class="mb-0">${label}</h6>

                        <button type="button" class="btn btn-success btn-sm"
                            onclick="tambahBaris()">
                            <i class="bi bi-plus-circle"></i> Tambah Barang
                        </button>

                    </div>

                    <div class="table-responsive">
                        <table class="table table-bordered align-middle mb-0">
                            <thead class="table-light">
                                <tr>
                                    <th style="width:38%">Nama Barang</th>
                                    <th>Harga Satuan</th>
                                    <th style="width:14%">Jumlah</th>
                                    <th>Subtotal</th>
                                    <th style="width:6%"></th>
                                </tr>
                            </thead>
                            <tbody id="barisBarang"></tbody>
                        </table>
                    </div>

                    <h5 class="text-end mt-3">
                        Total Bayar: <span id="totalForm">Rp0</span>
                    </h5>

                </div>
            `;

      continue;
    }

    // Tanggal otomatis hari ini saat tambah data
    if (tipe === "date" && nilai === "") {
      nilai = new Date().toISOString().slice(0, 10);
    }

    isiForm += `
            <div class="col-md-6">

                <label class="form-label">${label}</label>
        `;

    // Pilihan kategori
    if (tipe === "selectKategori") {
      isiForm += `
                <select class="form-select" id="${namaKolom}" required>
                    <option value="">Pilih Kategori</option>
            `;

      for (let j = 0; j < kategori.length; j++) {
        isiForm += `
                    <option value="${kategori[j].id_kategori}"
                        ${kategori[j].id_kategori == nilai ? "selected" : ""}>
                        ${aman(kategori[j].nama_kategori)}
                    </option>
                `;
      }

      isiForm += "</select>";
    }

    // Pilihan pelanggan
    else if (tipe === "selectPelanggan") {
      isiForm += `
                <select class="form-select" id="${namaKolom}" required>
                    <option value="">Pilih Pelanggan</option>
            `;

      for (let j = 0; j < pelanggan.length; j++) {
        isiForm += `
                    <option value="${pelanggan[j].id_pelanggan}"
                        ${pelanggan[j].id_pelanggan == nilai ? "selected" : ""}>
                        ${aman(pelanggan[j].nama_pelanggan)}
                    </option>
                `;
      }

      isiForm += "</select>";
    }

    // Pilihan kasir
    else if (tipe === "selectKasir") {
      isiForm += `
                <select class="form-select" id="${namaKolom}" required>
                    <option value="">Pilih Kasir</option>
            `;

      for (let j = 0; j < kasir.length; j++) {
        isiForm += `
                    <option value="${kasir[j].id_kasir}"
                        ${kasir[j].id_kasir == nilai ? "selected" : ""}>
                        ${aman(kasir[j].nama_kasir)}
                    </option>
                `;
      }

      isiForm += "</select>";
    }

    // Input biasa
    else {
      isiForm += `
                <input type="${tipe}"
                    class="form-control"
                    id="${namaKolom}"
                    value="${aman(nilai)}"
                    ${tipe === "number" ? 'min="0"' : ""}
                    required>
            `;
    }

    isiForm += "</div>";
  }

  document.getElementById("kolomForm").innerHTML = isiForm;

  // Mengisi baris barang pada form penjualan
  if (jenisData === "penjualan") {
    let daftar = [];

    if (data.id_penjualan !== undefined) {
      daftar = detail.filter((item) => item.id_penjualan === data.id_penjualan);
    }

    if (daftar.length === 0) {
      tambahBaris();
    } else {
      for (let i = 0; i < daftar.length; i++) {
        tambahBaris(daftar[i].id_barang, daftar[i].jumlah);
      }
    }
  }
}

// =============================================
// 10. BARIS BARANG PADA FORM PENJUALAN
// =============================================

// Menambah satu baris barang
function tambahBaris(idBarang, jumlah) {
  let tbody = document.getElementById("barisBarang");

  let pilihan = '<option value="">Pilih Barang</option>';

  for (let i = 0; i < barang.length; i++) {
    pilihan += `
            <option value="${barang[i].id_barang}"
                ${barang[i].id_barang == idBarang ? "selected" : ""}>
                ${aman(barang[i].nama_barang)} - Stok: ${barang[i].stok}
            </option>
        `;
  }

  let baris = document.createElement("tr");

  baris.innerHTML = `
        <td>
            <select class="form-select form-select-sm pilih-barang"
                required onchange="hitungBaris(this)">
                ${pilihan}
            </select>
        </td>

        <td class="harga-baris">Rp0</td>

        <td>
            <input type="number" class="form-control form-control-sm
                jumlah-baris" min="1" value="${jumlah || 1}" required
                oninput="hitungBaris(this)">
        </td>

        <td class="subtotal-baris">Rp0</td>

        <td>
            <button type="button" class="btn btn-danger btn-sm"
                onclick="hapusBaris(this)">
                <i class="bi bi-x-lg"></i>
            </button>
        </td>
    `;

  tbody.appendChild(baris);

  hitungBaris(baris.querySelector("select"));
}

// Menghapus satu baris barang
function hapusBaris(tombol) {
  let semuaBaris = document.querySelectorAll("#barisBarang tr");

  if (semuaBaris.length <= 1) {
    alert("Minimal harus ada satu barang!");
    return;
  }

  tombol.closest("tr").remove();

  hitungTotalForm();
}

// Menghitung harga dan subtotal pada satu baris
function hitungBaris(elemen) {
  let baris = elemen.closest("tr");

  let idBarang = Number(baris.querySelector(".pilih-barang").value);
  let jumlah = Number(baris.querySelector(".jumlah-baris").value);

  let dataBarang = barang.find((item) => item.id_barang === idBarang);

  let harga = dataBarang ? dataBarang.harga : 0;

  baris.querySelector(".harga-baris").innerHTML = rupiah(harga);
  baris.querySelector(".subtotal-baris").innerHTML = rupiah(harga * jumlah);

  hitungTotalForm();
}

// Menghitung total bayar pada form
function hitungTotalForm() {
  let total = 0;

  let semuaBaris = document.querySelectorAll("#barisBarang tr");

  for (let i = 0; i < semuaBaris.length; i++) {
    let idBarang = Number(semuaBaris[i].querySelector(".pilih-barang").value);
    let jumlah = Number(semuaBaris[i].querySelector(".jumlah-baris").value);

    let dataBarang = barang.find((item) => item.id_barang === idBarang);

    if (dataBarang) {
      total += dataBarang.harga * jumlah;
    }
  }

  let tampilan = document.getElementById("totalForm");

  if (tampilan !== null) {
    tampilan.innerHTML = rupiah(total);
  }
}

// =============================================
// 11. MENYIMPAN PENJUALAN + DETAIL OTOMATIS
// =============================================

function simpanPenjualan() {
  let idPelanggan = Number(document.getElementById("id_pelanggan").value);
  let idKasir = Number(document.getElementById("id_kasir").value);
  let tanggal = document.getElementById("tanggal_transaksi").value;

  let semuaBaris = document.querySelectorAll("#barisBarang tr");

  if (semuaBaris.length === 0) {
    alert("Tambahkan minimal satu barang!");
    return;
  }

  // Stok sementara (stok lama dikembalikan dulu jika sedang edit)
  let stokSementara = {};

  for (let i = 0; i < barang.length; i++) {
    stokSementara[barang[i].id_barang] = barang[i].stok;
  }

  if (idEdit !== null) {
    let detailLama = detail.filter((item) => item.id_penjualan === idEdit);

    for (let i = 0; i < detailLama.length; i++) {
      if (stokSementara[detailLama[i].id_barang] !== undefined) {
        stokSementara[detailLama[i].id_barang] += detailLama[i].jumlah;
      }
    }
  }

  // Memeriksa setiap baris barang
  let daftarBaru = [];
  let sudahDipilih = [];

  for (let i = 0; i < semuaBaris.length; i++) {
    let idBarang = Number(semuaBaris[i].querySelector(".pilih-barang").value);
    let jumlah = Number(semuaBaris[i].querySelector(".jumlah-baris").value);

    let dataBarang = barang.find((item) => item.id_barang === idBarang);

    if (!dataBarang) {
      alert("Pilih barang pada setiap baris!");
      return;
    }

    if (!Number.isInteger(jumlah) || jumlah < 1) {
      alert("Jumlah barang minimal 1 dan harus bilangan bulat!");
      return;
    }

    if (sudahDipilih.includes(idBarang)) {
      alert(
        'Barang "' +
          dataBarang.nama_barang +
          '" dipilih dua kali. Gabungkan jumlahnya dalam satu baris!',
      );
      return;
    }

    if (jumlah > stokSementara[idBarang]) {
      alert(
        "Stok " +
          dataBarang.nama_barang +
          " tidak mencukupi! Sisa stok: " +
          stokSementara[idBarang],
      );
      return;
    }

    sudahDipilih.push(idBarang);
    stokSementara[idBarang] -= jumlah;

    daftarBaru.push({
      id_barang: idBarang,
      jumlah: jumlah,
      harga_satuan: dataBarang.harga,
      subtotal: dataBarang.harga * jumlah,
    });
  }

  // Menentukan ID penjualan
  let id = idEdit;

  if (id === null) {
    let semuaID = penjualan.map((item) => item.id_penjualan);

    id = semuaID.length > 0 ? Math.max(...semuaID) + 1 : 1;
  }

  // Memperbarui stok barang
  for (let i = 0; i < barang.length; i++) {
    barang[i].stok = stokSementara[barang[i].id_barang];
  }

  // Menghapus detail lama (jika edit), lalu membuat detail baru otomatis
  detail = detail.filter((item) => item.id_penjualan !== id);

  let idDetail =
    detail.length > 0 ? Math.max(...detail.map((item) => item.id_detail)) : 0;

  for (let i = 0; i < daftarBaru.length; i++) {
    idDetail++;

    detail.push({
      id_detail: idDetail,
      id_penjualan: id,
      id_barang: daftarBaru[i].id_barang,
      jumlah: daftarBaru[i].jumlah,
      harga_satuan: daftarBaru[i].harga_satuan,
      subtotal: daftarBaru[i].subtotal,
    });
  }

  // Menyimpan data penjualan
  let dataBaru = {
    id_penjualan: id,
    id_pelanggan: idPelanggan,
    id_kasir: idKasir,
    tanggal_transaksi: tanggal,
    total_bayar: hitungTotalPenjualan(id),
  };

  if (idEdit === null) {
    penjualan.push(dataBaru);
  } else {
    let index = penjualan.findIndex((item) => item.id_penjualan === idEdit);

    if (index !== -1) {
      penjualan[index] = dataBaru;
    }
  }

  simpanData();

  alert("Data berhasil disimpan!");

  kembaliData();

  updateDashboard();
}

// =============================================
// 12. MENYIMPAN DATA BARU DAN EDIT
// =============================================

document
  .getElementById("formData")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    // Penjualan memiliki proses simpan sendiri (beserta detailnya)
    if (jenisData === "penjualan") {
      simpanPenjualan();
      return;
    }

    let pengaturan = konfigurasi[jenisData];

    let data = ambilArray();

    let dataBaru = {};

    // Membuat ID otomatis
    let id = idEdit;

    if (id === null) {
      let semuaID = data.map((item) => item[pengaturan.id]);

      id = semuaID.length > 0 ? Math.max(...semuaID) + 1 : 1;
    }

    dataBaru[pengaturan.id] = Number(id);

    // Mengambil nilai dari formulir
    for (let i = 0; i < pengaturan.form.length; i++) {
      let namaKolom = pengaturan.form[i][0];

      let input = document.getElementById(namaKolom);

      let nilai = input.value;

      if (
        namaKolom === "id_kategori" ||
        namaKolom === "harga" ||
        namaKolom === "stok"
      ) {
        nilai = Number(nilai);
      }

      dataBaru[namaKolom] = nilai;
    }

    // Validasi barang
    if (jenisData === "barang") {
      let stok = dataBaru.stok;

      if (!Number.isInteger(stok) || stok < 0) {
        alert("Stok harus berupa bilangan bulat dan tidak boleh negatif!");
        return;
      }

      if (dataBaru.harga < 0) {
        alert("Harga tidak boleh negatif!");
        return;
      }
    }

    // Menyimpan atau mengubah data
    if (idEdit === null) {
      data.push(dataBaru);
    } else {
      let index = data.findIndex((item) => item[pengaturan.id] === idEdit);

      if (index !== -1) {
        data[index] = dataBaru;
      }
    }

    simpanData();

    alert("Data berhasil disimpan!");

    kembaliData();

    updateDashboard();
  });

// =============================================
// 13. MENGHITUNG TOTAL PENJUALAN
// =============================================

function hitungTotalPenjualan(id) {
  let total = 0;

  for (let i = 0; i < detail.length; i++) {
    if (detail[i].id_penjualan === id) {
      total += detail[i].subtotal;
    }
  }

  return total;
}

// =============================================
// 14. MENGUBAH DATA
// =============================================

function editData(id) {
  // Detail tidak bisa diedit manual
  if (jenisData === "detail") return;

  let pengaturan = konfigurasi[jenisData];

  let data = ambilArray();

  let dataDipilih = data.find((item) => item[pengaturan.id] === id);

  if (!dataDipilih) return;

  idEdit = id;

  document.getElementById("halamanData").classList.remove("aktif");

  document.getElementById("halamanForm").classList.add("aktif");

  document.getElementById("judulForm").innerHTML = "Edit " + pengaturan.judul;

  buatForm(dataDipilih);
}

// =============================================
// 15. MENGHAPUS DATA
// =============================================

function hapusData(id) {
  // Detail tidak bisa dihapus manual
  if (jenisData === "detail") return;

  let konfirmasi = confirm("Apakah Anda yakin ingin menghapus data ini?");

  if (konfirmasi !== true) return;

  // Data pelanggan tidak boleh dihapus jika masih digunakan
  if (jenisData === "pelanggan") {
    if (penjualan.some((item) => item.id_pelanggan === id)) {
      alert("Pelanggan masih memiliki transaksi!");
      return;
    }
  }

  // Data kasir tidak boleh dihapus jika masih digunakan
  if (jenisData === "kasir") {
    if (penjualan.some((item) => item.id_kasir === id)) {
      alert("Kasir masih memiliki transaksi!");
      return;
    }
  }

  // Kategori tidak boleh dihapus jika masih digunakan
  if (jenisData === "kategori") {
    if (barang.some((item) => item.id_kategori === id)) {
      alert("Kategori masih digunakan oleh barang!");
      return;
    }
  }

  // Barang tidak boleh dihapus jika masih digunakan
  if (jenisData === "barang") {
    if (detail.some((item) => item.id_barang === id)) {
      alert("Barang masih digunakan dalam detail penjualan!");
      return;
    }
  }

  // Jika penjualan dihapus: stok dikembalikan dan detailnya ikut terhapus
  if (jenisData === "penjualan") {
    let detailTerkait = detail.filter((item) => item.id_penjualan === id);

    for (let i = 0; i < detailTerkait.length; i++) {
      let barangTerkait = barang.find(
        (item) => item.id_barang === detailTerkait[i].id_barang,
      );

      if (barangTerkait) {
        barangTerkait.stok += detailTerkait[i].jumlah;
      }
    }

    detail = detail.filter((item) => item.id_penjualan !== id);
  }

  let data = ambilArray();

  let index = data.findIndex((item) => item[konfigurasi[jenisData].id] === id);

  if (index !== -1) {
    data.splice(index, 1);
  }

  simpanData();

  tampilkanData();

  updateDashboard();

  alert("Data berhasil dihapus!");
}

// =============================================
// 16. KEMBALI KE HALAMAN DATA
// =============================================

function kembaliData() {
  document.getElementById("halamanForm").classList.remove("aktif");

  document.getElementById("halamanData").classList.add("aktif");

  tampilkanData();
}

// =============================================
// 17. FITUR PENCARIAN DATA
// =============================================

function cariData() {
  let kataKunci = document.getElementById("pencarian").value.toLowerCase();

  let baris = document.getElementById("isiTabel").getElementsByTagName("tr");

  for (let i = 0; i < baris.length; i++) {
    let teks = baris[i].innerText.toLowerCase();

    if (teks.includes(kataKunci)) {
      baris[i].style.display = "";
    } else {
      baris[i].style.display = "none";
    }
  }
}

// =============================================
// 18. DASHBOARD DAN LAPORAN
// =============================================

function updateDashboard() {
  // Menghitung total pendapatan
  let totalPendapatan = 0;

  for (let i = 0; i < penjualan.length; i++) {
    totalPendapatan += Number(penjualan[i].total_bayar);
  }

  // Menampilkan ringkasan pada dashboard
  document.getElementById("jumlahBarang").innerHTML = barang.length;

  document.getElementById("jumlahPelanggan").innerHTML = pelanggan.length;

  document.getElementById("jumlahTransaksi").innerHTML = penjualan.length;

  document.getElementById("jumlahPendapatan").innerHTML =
    rupiah(totalPendapatan);

  // Menampilkan ringkasan laporan
  document.getElementById("lapBarang").innerHTML = barang.length;

  document.getElementById("lapTransaksi").innerHTML = penjualan.length;

  document.getElementById("lapPendapatan").innerHTML = rupiah(totalPendapatan);

  // Menampilkan riwayat transaksi
  let isi = "";

  for (let i = 0; i < penjualan.length; i++) {
    let namaPelanggan = pelanggan.find(
      (item) => item.id_pelanggan === penjualan[i].id_pelanggan,
    );

    let namaKasir = kasir.find(
      (item) => item.id_kasir === penjualan[i].id_kasir,
    );

    isi += `
            <tr>
                <td>${penjualan[i].id_penjualan}</td>
                <td>${aman(namaPelanggan ? namaPelanggan.nama_pelanggan : "-")}</td>
                <td>${aman(namaKasir ? namaKasir.nama_kasir : "-")}</td>
                <td>${aman(penjualan[i].tanggal_transaksi)}</td>
                <td>${rupiah(penjualan[i].total_bayar)}</td>
            </tr>
        `;
  }

  if (penjualan.length === 0) {
    isi = `
            <tr>
                <td colspan="5" class="text-center">
                    Belum ada transaksi penjualan.
                </td>
            </tr>
        `;
  }

  document.getElementById("isiLaporan").innerHTML = isi;
}

// =============================================
// 19. MENJALANKAN PROGRAM
// =============================================

// Mengambil data yang tersimpan
ambilData();

// Menampilkan dashboard
updateDashboard();

// Membuka halaman pertama
bukaHalaman("beranda");
