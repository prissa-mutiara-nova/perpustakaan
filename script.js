// 1. DAFTAR BUKU LENGKAP
const books = [
    { id: 1, title: "Matematika Volume 1", author: "Kemdikbud", type: "Pelajaran", status: "Tersedia", img:"assets/matematika.jpg" },
    { id: 2, title: "Informatika & Logika", author: "Andi Offset", type: "Pelajaran", status: "Tersedia", img: "assets/informatika.jpg" },
    { id: 3, title: "Dasar-Dasar PPLG (Coding)", author: "Tim PPLG", type: "Pelajaran", status: "Tersedia", img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400" },
    { id: 4, title: "Pendidikan Agama Islam", author: "Kemdikbud", type: "Pelajaran", status: "Tersedia", img: "assets/pai.jpg" },
    { id: 5, title: "Pendidikan Pancasila (PPKn)", author: "Kemdikbud", type: "Pelajaran", status: "Tersedia", img: "assets/ppkn.jpg" },
    { id: 6, title: "Bahasa Indonesia", author: "Erlangga", type: "Pelajaran", status: "Tersedia", img: "assets/indonesia.jpg" },
    { id: 7, title: "Bahasa Inggris: English for Life", author: "Cambridge", type: "Pelajaran", status: "Tersedia", img: "assets/inggris.jpg" },
    { id: 8, title: "Sejarah Indonesia", author: "Kemdikbud", type: "Pelajaran", status: "Tersedia", img: "assets/sejarah.jpg" },
    { id: 9, title: "Pamekar Basa Sunda", author: "Dinas Pendidikan", type: "Pelajaran", status: "Tersedia", img: "assets/sunda.jpg" },
    { id: 10, title: "Seni Budaya", author: "Kurniawan", type: "Pelajaran", status: "Tersedia", img: "assets/seni rupa.jpg" },
    { id: 11, title: "PJOK (Olahraga)", author: "Sumaryoto", type: "Pelajaran", status: "Tersedia", img: "assets/pjok.jpg" },
    { id: 12, title: "Laskar Pelangi", author: "Andrea Hirata", type: "Novel", status: "Tersedia", img: "assets/laskar pelangi.jpg" },
    { id: 13, title: "Bumi (Dunia Paralel)", author: "Tere Liye", type: "Novel", status: "Tersedia", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400" },
    { id: 14, title: "Perahu Kertas", author: "Dee Lestari", type: "Novel", status: "Tersedia", img: "assets/perahu kertas.jpg" },
    { id: 15, title: "Dilan 1990", author: "Pidi Baiq", type: "Novel", status: "Tersedia", img: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400" },
    { id: 16, title: "Negeri 5 Menara", author: "A. Fuadi", type: "Novel", status: "Tersedia", img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400" },
    { id: 17, title: "Atomic Habits", author: "James Clear", type: "Non-Fiksi", status: "Tersedia", img: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400" }
];

// 2. AMBIL DATA DARI PENYIMPANAN LOKAL (BIAR DATA TIDAK HILANG SAAT PINDAH HALAMAN)
let riwayat = JSON.parse(localStorage.getItem('riwayatPerpus')) || [];

function simpanDataKeBrowser() {
    localStorage.setItem('riwayatPerpus', JSON.stringify(riwayat));
}

// 3. FUNGSI MENAMPILKAN DAFTAR BUKU (KHUSUS HALAMAN USER)
function renderBooks() {
    const container = document.getElementById('book-container');
    if (!container) return;

    container.innerHTML = '';
    
    books.forEach(book => {
        // CEK STATUS REAL-TIME: 
        // Apakah buku ini ada di riwayat saya dengan status "Dipinjam"?
        const sedangDipinjam = riwayat.some(r => r.id === book.id && r.status === "Dipinjam");
        
        // Update status buku di array utama agar konsisten
        book.status = sedangDipinjam ? "Dipinjam" : "Tersedia";

        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${book.img}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>${book.author} • <b>${book.type}</b></p>
            
            ${sedangDipinjam ? 
                `<button onclick="kembalikanBuku(${book.id})" class="btn-return">
                    <i class="fas fa-undo"></i> Kembalikan Buku
                </button>` : 
                `<button onclick="openModal(${book.id}, '${book.title}')" class="btn-available">
                    <i class="fas fa-book"></i> Pinjam Sekarang
                </button>`
            }
        `;
        container.appendChild(card);
    });
}

// 4. LOGIKA PINJAM
function openModal(id, title) {
    document.getElementById('modalPinjam').style.display = 'flex';
    document.getElementById('bookId').value = id;
    document.getElementById('bookTitle').value = title;
}

function closeModal() {
    document.getElementById('modalPinjam').style.display = 'none';
}

const formPinjam = document.getElementById('formPinjam');
if (formPinjam) {
    formPinjam.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = parseInt(document.getElementById('bookId').value);
        
        // Tambahkan ke riwayat
        riwayat.unshift({
            nama: document.getElementById('namaSiswa').value,
            kelas: document.getElementById('kelasSiswa').value,
            buku: document.getElementById('bookTitle').value,
            tglPinjam: new Date().toLocaleDateString('id-ID'),
            tglKembali: document.getElementById('tglKembali').value,
            status: "Dipinjam",
            id: id
        });

        simpanDataKeBrowser();
        renderBooks(); // Tombol akan otomatis berubah jadi "Kembalikan"
        renderRiwayat();
        closeModal();
        this.reset();
        
        alert("Buku berhasil dipinjam!");
    });
}

// 5. LOGIKA PENGEMBALIAN
function kembalikanBuku(id) {
    if (confirm(`Apakah Anda yakin ingin mengembalikan buku ini?`)) {
        // Cari riwayat buku yang statusnya masih "Dipinjam"
        const index = riwayat.findIndex(r => r.id === id && r.status === "Dipinjam");
        
        if (index !== -1) {
            riwayat[index].status = "Sudah Dikembalikan";
            simpanDataKeBrowser();
            renderBooks(); // Tombol akan balik jadi "Pinjam Sekarang"
            renderRiwayat();
            alert("Terima kasih, buku telah dikembalikan!");
        }
    }
}

// 6. FUNGSI RIWAYAT (BISA TAMPIL DI USER & ADMIN)
function renderRiwayat() {
    const tbody = document.getElementById('history-body');
    if (tbody) {
        tbody.innerHTML = riwayat.map(r => `
            <tr>
                <td><b>${r.nama}</b><br><small>${r.kelas}</small></td>
                <td>${r.buku}</td>
                <td>${r.tglPinjam}</td>
                <td>${r.tglKembali}</td>
                <td><span class="status-badge ${r.status === 'Dipinjam' ? 'status-pinjam' : 'status-kembali'}">${r.status}</span></td>
            </tr>
        `).join('');
    }

    if (document.getElementById('admin-history-body')) {
        renderAdminData();
    }
}

// 7. FUNGSI KHUSUS HALAMAN ADMIN
function renderAdminData() {
    const adminBody = document.getElementById('admin-history-body');
    if (!adminBody) return;

    let countPinjam = 0;
    let countKembali = 0;

    adminBody.innerHTML = riwayat.map(r => {
        if(r.status === "Dipinjam") countPinjam++; else countKembali++;
        return `
            <tr>
                <td><b>${r.nama}</b></td>
                <td>${r.buku}</td>
                <td>${r.kelas}</td>
                <td><span class="status-badge ${r.status === 'Dipinjam' ? 'status-pinjam' : 'status-kembali'}">${r.status}</span></td>
            </tr>`;
    }).join('');

    document.getElementById('total-pinjam').innerText = countPinjam;
    document.getElementById('total-kembali').innerText = countKembali;
}

function filterAdmin() {
    const input = document.getElementById('searchSiswa').value.toLowerCase();
    const rows = document.querySelectorAll('#admin-history-body tr');
    rows.forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(input) ? '' : 'none';
    });
}

// 8. NAVIGASI KE ADMIN DENGAN PASSWORD
function bukaAdmin() {
    const pass = prompt("Masukkan Password Admin:");
    if (pass === "admin123") {
        window.location.href = "Admin/index.html"; 
    } else {
        alert("Password Salah!");
    }
}

// --- BAGIAN AKHIR SCRIPT.JS ---

// Cek apakah ada user yang sudah login sebelumnya di LocalStorage
let userAktif = JSON.parse(localStorage.getItem('userAktif')) || null;

const formLogin = document.getElementById('formLogin');
if (formLogin) {
    formLogin.addEventListener('submit', function(e) {
        e.preventDefault();
        const nama = document.getElementById('loginNama').value;
        const kelas = document.getElementById('loginKelas').value;

        // Simpan data user ke variabel dan LocalStorage
        userAktif = { nama: nama, kelas: kelas };
        localStorage.setItem('userAktif', JSON.stringify(userAktif));
        
        // Jalankan sistem untuk menghilangkan login screen
        jalankanSistem();
    });
}

function jalankanSistem() {
    if (userAktif) {
        // 1. Sembunyikan layar login
        const loginScreen = document.getElementById('login-screen');
        if(loginScreen) loginScreen.style.display = 'none';

        // 2. Tampilkan info user di navbar
        const userInfo = document.getElementById('user-info');
        if(userInfo) userInfo.style.display = 'block';
        
        const namaAktif = document.getElementById('nama-aktif');
        if(namaAktif) namaAktif.innerText = userAktif.nama;
        
        // 3. Isi otomatis form peminjaman (agar user tidak perlu ngetik nama lagi)
        if(document.getElementById('namaSiswa')) {
            document.getElementById('namaSiswa').value = userAktif.nama;
            document.getElementById('kelasSiswa').value = userAktif.kelas;
        }

        // 4. Render data
        renderBooks();
        renderRiwayat();
    }
}

// Jalankan pengecekan saat halaman dimuat
jalankanSistem();

// Fungsi Logout
function logout() {
    // Menampilkan pesan konfirmasi sebelum benar-benar keluar
    const yakin = confirm("Apakah Anda yakin ingin keluar dari perpustakaan?");
    
    if (yakin) {
        // Hapus data login siswa dari memori browser
        localStorage.removeItem('userAktif');
        
        // Memberikan feedback singkat (opsional)
        alert("Anda telah berhasil keluar. Sampai jumpa lagi!");
        
        // Refresh halaman untuk kembali ke layar login
        location.reload();
    }
}

function hapusSemuaData() {
    if (confirm("Apakah Anda yakin ingin menghapus SEMUA riwayat peminjaman?")) {
        riwayat = []; // Kosongkan array
        localStorage.removeItem('riwayatPerpus'); // Hapus dari memori browser
        renderRiwayat(); // Update tampilan siswa
        if (typeof renderAdminData === "function") renderAdminData(); // Update tampilan admin jika ada
        alert("Semua data riwayat telah dihapus.");
    }
}

function renderAdminData() {
    const adminBody = document.getElementById('admin-history-body');
    if (!adminBody) return;

    let countPinjam = 0;
    let countKembali = 0;

    adminBody.innerHTML = riwayat.map((r, index) => {
        if(r.status === "Dipinjam") countPinjam++; else countKembali++;
        return `
            <tr>
                <td><b>${r.nama}</b></td>
                <td>${r.buku}</td>
                <td>${r.kelas}</td>
                <td><span class="status-badge ${r.status === 'Dipinjam' ? 'status-pinjam' : 'status-kembali'}">${r.status}</span></td>
                <td>
                    <button onclick="hapusSatuRiwayat(${index})" style="background:none; color:#ef4444; width:auto; padding:0;">
                        <i class="fas fa-times-circle"></i>
                    </button>
                </td>
            </tr>`;
    }).join('');

    document.getElementById('total-pinjam').innerText = countPinjam;
    document.getElementById('total-kembali').innerText = countKembali;
}

// FUNGSI 1: HAPUS SATUAN
function hapusSatuRiwayat(index) {
    if (confirm("Hapus data ini dari riwayat?")) {
        riwayat.splice(index, 1); // Menghapus 1 data berdasarkan urutannya
        simpanDataKeBrowser();
        renderAdminData();
        renderRiwayat(); // Update juga di sisi user
    }
}
