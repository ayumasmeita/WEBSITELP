/* ================= REGISTRASI ================= */
function register() {
  // Ambil value input
  const namaVal = nama.value.trim();
  const nikVal = nik.value.trim();
  const wbpVal = wbp.value.trim();
  const userVal = username.value.trim();
  const passVal = password.value.trim();

  // Validasi kosong
  if (!namaVal || !nikVal || !wbpVal || !userVal || !passVal) {
    alert("⚠️ Semua data wajib diisi!");
    return;
  }

  // Validasi NIK 16 digit
  if (nikVal.length !== 16 || isNaN(nikVal)) {
    alert("⚠️ NIK harus 16 digit angka");
    return;
  }

  // Cek apakah akun sudah ada
  if (localStorage.getItem("user")) {
    if (!confirm("Akun sudah ada. Ganti dengan akun baru?")) {
      return;
    }
  }

  // Simpan data user
  const userData = {
    nama: namaVal,
    nik: nikVal,
    wbp: wbpVal,
    username: userVal,
    password: passVal,
    dibuat: new Date().toLocaleString()
  };

  localStorage.setItem("user", JSON.stringify(userData));

  // Konfirmasi berhasil
  alert("✅ Akun berhasil dibuat!\nSilakan login.");

  // Redirect ke login
  window.location.href = "login.html";
}

/* ================= LOGIN ================= */
function login() {
  const u = JSON.parse(localStorage.getItem("user"));

  if (!u) {
    alert("⚠️ Akun belum terdaftar!");
    return;
  }

  if (
    loginUser.value === u.username &&
    loginPass.value === u.password
  ) {
    alert("✅ Login berhasil!");
    window.location.href = "dashboard.html";
  } else {
    alert("❌ Username atau password salah");
  }
}

/* ================= BUAT TIKET ================= */
function buatTiket(jenis) {
  const u = JSON.parse(localStorage.getItem("user"));
  if (!u) {
    alert("⚠️ Silakan login terlebih dahulu");
    return;
  }

  const tiket = {
    jenis: jenis,
    nama: u.nama,
    wbp: u.wbp,
    waktu: new Date().toLocaleString()
  };

  let riwayat = JSON.parse(localStorage.getItem("riwayat") || "[]");
  riwayat.push(tiket);

  localStorage.setItem("tiket", JSON.stringify(tiket));
  localStorage.setItem("riwayat", JSON.stringify(riwayat));

  window.location.href = "tiket.html";
}

/* ================= LOAD TIKET ================= */
function loadTiket() {
  const t = JSON.parse(localStorage.getItem("tiket"));
  if (!t) return;

  tiketBox.innerHTML = `
    <h3>${t.jenis}</h3>
    <p><b>Nama:</b> ${t.nama}</p>
    <p><b>WBP:</b> ${t.wbp}</p>
    <small>${t.waktu}</small>
  `;
}

/* ================= LOAD RIWAYAT ================= */
function loadRiwayat() {
  const r = JSON.parse(localStorage.getItem("riwayat") || "[]");
  if (!r.length) {
    riwayat.innerHTML = "<small>Belum ada riwayat</small>";
    return;
  }

  riwayat.innerHTML = r.map(x => `
    <div class="info-card">
      <b>${x.jenis}</b><br>
      <small>${x.waktu}</small>
    </div>
  `).join("");
}
function daftarKunjungan(){
  const jumlah = jumlahInput = document.getElementById("jumlah").value;
  const tanggal = document.getElementById("tanggal").value;
  const sesi = document.getElementById("sesi").value;
  const jam = document.getElementById("jam").value;

  const key = tanggal + sesi + jam;
  let kuota = JSON.parse(localStorage.getItem("kuota") || "{}");

  if(!kuota[key]) kuota[key] = 0;

  if(kuota[key] >= 30){
    alert("Kuota jam ini sudah penuh, silakan pilih jam lain.");
    return;
  }

  kuota[key]++;
  localStorage.setItem("kuota", JSON.stringify(kuota));

  const user = JSON.parse(localStorage.getItem("user"));

  const tiket = {
    jenis: "Kunjungan",
    nama: user.nama,
    wbp: user.wbp,
    tanggal,
    sesi,
    jam,
    jumlah,
    antrean: kuota[key]
  };

  localStorage.setItem("tiket", JSON.stringify(tiket));
  location.href = "tiket.html";
}

function daftarPenitipan(){
  const barang = document.getElementById("barang").value;
  const user = JSON.parse(localStorage.getItem("user"));

  const tiket = {
    jenis: "Penitipan Barang",
    nama: user.nama,
    wbp: user.wbp,
    barang,
    waktu: new Date().toLocaleString()
  };

  localStorage.setItem("tiket", JSON.stringify(tiket));
  location.href = "tiket.html";
}

function loadTiket(){
  const t = JSON.parse(localStorage.getItem("tiket"));
  const box = document.getElementById("tiketBox");

  box.innerHTML = `
    <h2>Tiket ${t.jenis}</h2>
    <div class="row"><span>Nama</span><b>${t.nama}</b></div>
    <div class="row"><span>WBP</span><b>${t.wbp}</b></div>
    ${t.tanggal ? `<div class="row"><span>Tanggal</span><b>${t.tanggal}</b></div>` : ""}
    ${t.sesi ? `<div class="row"><span>Sesi</span><b>${t.sesi}</b></div>` : ""}
    ${t.jam ? `<div class="row"><span>Jam</span><b>${t.jam}</b></div>` : ""}
    ${t.jumlah ? `<div class="row"><span>Pengikut</span><b>${t.jumlah}</b></div>` : ""}
    ${t.antrean ? `<div class="row"><span>No Antrean</span><b>${t.antrean}</b></div>` : ""}
    <hr>
    <center>📊 ▓▓ ░░ ▓▓ ░░ ▓▓<br><small>Barcode</small></center>
  `;
}
