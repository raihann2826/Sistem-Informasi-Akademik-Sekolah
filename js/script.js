// Database Initialization & Helper Functions
const DB = {
    get(key) {
        return JSON.parse(localStorage.getItem(`siakad_${key}`)) || null;
    },
    set(key, val) {
        localStorage.setItem(`siakad_${key}`, JSON.stringify(val));
    },
    init() {
        const defaultSiswa = [
            { nis: "10001", nama: "Budi Santoso", gender: "Laki-laki", kelas: "X-IPA-1", alamat: "Jl. Sudirman No. 12, Jakarta" },
            { nis: "10002", nama: "Siti Aminah", gender: "Perempuan", kelas: "XI-IPA-2", alamat: "Jl. Gajah Mada No. 45, Bandung" },
            { nis: "10003", nama: "Andi Wijaya", gender: "Laki-laki", kelas: "X-IPA-1", alamat: "Jl. Merdeka No. 8, Yogyakarta" },
            { nis: "10004", nama: "Rini Astuti", gender: "Perempuan", kelas: "XII-IPS-1", alamat: "Jl. Pahlawan No. 22, Surabaya" },
            { nis: "10005", nama: "Eko Prasetyo", gender: "Laki-laki", kelas: "XI-IPS-2", alamat: "Jl. Pemuda No. 17, Semarang" }
        ];

        const defaultGuru = [
            { nip: "19850101", nama: "Ahmad Fauzi, S.Pd.", mapel: "Matematika", hp: "081234567890" },
            { nip: "19880202", nama: "Dewi Lestari, M.Pd.", mapel: "Bahasa Inggris", hp: "082198765432" },
            { nip: "19900303", nama: "Hendra Gunawan, S.Si.", mapel: "Fisika", hp: "085711223344" },
            { nip: "19830404", nama: "Sri Wahyuni, S.Pd.", mapel: "Kimia", hp: "081344556677" }
        ];

        const defaultKelas = [
            { kelas: "X-IPA-1", wali_kelas: "Ahmad Fauzi, S.Pd.", jumlah_siswa: 32 },
            { kelas: "XI-IPA-2", wali_kelas: "Hendra Gunawan, S.Si.", jumlah_siswa: 30 },
            { kelas: "XII-IPS-1", wali_kelas: "Dewi Lestari, M.Pd.", jumlah_siswa: 28 }
        ];

        const defaultJadwal = [
            { hari: "Senin", mapel: "Matematika", guru: "Ahmad Fauzi, S.Pd.", kelas: "X-IPA-1", jam_mulai: "07:30", jam_selesai: "09:00", ruangan: "Ruang 101" },
            { hari: "Senin", mapel: "Fisika", guru: "Hendra Gunawan, S.Si.", kelas: "X-IPA-1", jam_mulai: "09:15", jam_selesai: "10:45", ruangan: "Lab Fisika" },
            { hari: "Selasa", mapel: "Bahasa Inggris", guru: "Dewi Lestari, M.Pd.", kelas: "XI-IPA-2", jam_mulai: "08:00", jam_selesai: "09:30", ruangan: "Ruang 102" },
            { hari: "Rabu", mapel: "Kimia", guru: "Sri Wahyuni, S.Pd.", kelas: "XII-IPS-1", jam_mulai: "10:00", jam_selesai: "11:30", ruangan: "Lab Kimia" }
        ];

        const defaultNilai = [
            { nis: "10001", nama: "Budi Santoso", kelas: "X-IPA-1", mapel: "Matematika", tugas: 80, uts: 75, uas: 85, akhir: 80, status: "Lulus" },
            { nis: "10002", nama: "Siti Aminah", kelas: "XI-IPA-2", mapel: "Bahasa Inggris", tugas: 90, uts: 85, uas: 88, akhir: 87.6, status: "Lulus" },
            { nis: "10003", nama: "Andi Wijaya", kelas: "X-IPA-1", mapel: "Fisika", tugas: 60, uts: 70, uas: 65, akhir: 65, status: "Tidak Lulus" },
            { nis: "10004", nama: "Rini Astuti", kelas: "XII-IPS-1", mapel: "Kimia", tugas: 78, uts: 80, uas: 82, akhir: 80.2, status: "Lulus" }
        ];

        const defaultAbsensi = [
            { nis: "10001", nama: "Budi Santoso", kelas: "X-IPA-1", tanggal: "2026-07-15", status: "Hadir" },
            { nis: "10002", nama: "Siti Aminah", kelas: "XI-IPA-2", tanggal: "2026-07-15", status: "Hadir" },
            { nis: "10003", nama: "Andi Wijaya", kelas: "X-IPA-1", tanggal: "2026-07-15", status: "Izin" },
            { nis: "10004", nama: "Rini Astuti", kelas: "XII-IPS-1", tanggal: "2026-07-15", status: "Sakit" },
            { nis: "10005", nama: "Eko Prasetyo", kelas: "XI-IPS-2", tanggal: "2026-07-15", status: "Alpha" }
        ];

        const defaultMapel = [
            { kode: "M-101", nama: "Matematika", kkm: 75, jam: 4 },
            { kode: "BI-102", nama: "Bahasa Indonesia", kkm: 75, jam: 3 },
            { kode: "ING-103", nama: "Bahasa Inggris", kkm: 75, jam: 3 },
            { kode: "F-201", nama: "Fisika", kkm: 70, jam: 4 },
            { kode: "K-202", nama: "Kimia", kkm: 70, jam: 4 }
        ];

        const defaultTahunAjaran = [
            { id: "TA-1", tahun: "2025/2026", semester: "Genap", status: "Tidak Aktif" },
            { id: "TA-2", tahun: "2026/2027", semester: "Ganjil", status: "Aktif" }
        ];

        const defaultPengguna = [
            { id: "U-1", username: "kepsek", role: "kepsek", nama: "Drs. H. Mulyadi, M.Pd." },
            { id: "U-2", username: "tu", role: "tu", nama: "Admin TU" },
            { id: "U-3", username: "guru", role: "guru", nama: "Ahmad Fauzi, S.Pd." },
            { id: "U-4", username: "wali", role: "wali", nama: "Dewi Lestari, M.Pd." },
            { id: "U-5", username: "siswa", role: "siswa", nama: "Budi Santoso" },
            { id: "U-6", username: "ortu", role: "ortu", nama: "Bp. Santoso" }
        ];

        const defaultPengumuman = [
            { id: 1, judul: "Persiapan Ujian Tengah Semester", isi: "Diberitahukan kepada seluruh siswa bahwa UTS akan diselenggarakan secara online pada tanggal 20-25 Oktober 2026.", tanggal: "2026-07-10", target: "Semua" },
            { id: 2, judul: "Rapat Koordinasi Akademik", isi: "Rapat koordinasi guru dan wali kelas untuk evaluasi pembelajaran bulanan akan diadakan hari Jum'at pukul 13:00 WIB.", tanggal: "2026-07-12", target: "Guru" }
        ];

        const defaultCatatanWali = [
            { nis: "10001", catatan: "Budi memiliki fokus belajar yang baik, namun harus lebih aktif berdiskusi di kelas.", tanggal: "2026-07-14" },
            { nis: "10003", catatan: "Harap bimbingan tambahan di rumah untuk pelajaran Fisika.", tanggal: "2026-07-15" }
        ];

        if (!this.get("siswa")) this.set("siswa", defaultSiswa);
        if (!this.get("guru")) this.set("guru", defaultGuru);
        if (!this.get("kelas")) this.set("kelas", defaultKelas);
        if (!this.get("jadwal")) this.set("jadwal", defaultJadwal);
        if (!this.get("nilai")) this.set("nilai", defaultNilai);
        if (!this.get("absensi")) this.set("absensi", defaultAbsensi);
        if (!this.get("mapel")) this.set("mapel", defaultMapel);
        if (!this.get("tahun_ajaran")) this.set("tahun_ajaran", defaultTahunAjaran);
        if (!this.get("pengguna")) this.set("pengguna", defaultPengguna);
        if (!this.get("pengumuman")) this.set("pengumuman", defaultPengumuman);
        if (!this.get("catatan_wali")) this.set("catatan_wali", defaultCatatanWali);
    }
};

// Initialize DB
DB.init();

// Toast Notifications Helper
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const bgClass = type === 'success' ? 'bg-success' : type === 'danger' ? 'bg-danger' : 'bg-warning';
    const toastId = 'toast_' + Date.now();
    
    const toastHTML = `
        <div id="${toastId}" class="toast align-items-center text-white ${bgClass} border-0" role="alert" aria-live="assertive" aria-atomic="true" data-bs-delay="3000">
            <div class="d-flex">
                <div class="toast-body d-flex align-items-center gap-2">
                    <i class="bi ${type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'}"></i>
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    const toastEl = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
    
    toastEl.addEventListener('hidden.bs.toast', () => {
        toastEl.remove();
    });
}

// User role check & default fallback
let currentRole = sessionStorage.getItem("userRole");
if (!currentRole && !window.location.pathname.endsWith("login.html") && !window.location.pathname.endsWith("index.html")) {
    currentRole = "tu"; // Fallback to Tata Usaha admin role
    sessionStorage.setItem("userRole", "tu");
    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("userName", "Admin TU (Default)");
}

// Global UI Setup
document.addEventListener("DOMContentLoaded", () => {
    // Dynamic sidebar rendering
    renderSidebar();

    // Show active user dropdown name
    const userDropdown = document.getElementById("userDropdown");
    if (userDropdown) {
        const userName = sessionStorage.getItem("userName") || "Pengguna";
        const role = sessionStorage.getItem("userRole") || "tu";
        const cleanRole = role === 'tu' ? 'Tata Usaha' : role === 'wali' ? 'Wali Kelas' : role === 'ortu' ? 'Orang Tua' : role;
        userDropdown.innerHTML = `<i class="bi bi-person-circle fs-5 me-1"></i> ${userName} (${cleanRole})`;
    }

    // Initialize Page-Specific Logic
    const pageType = document.body.dataset.page;
    if (pageType) {
        initPageLogic(pageType);
    }
});

// Dynamic Sidebar Renderer
function renderSidebar() {
    const sidebarContainer = document.getElementById("sidebarContainer");
    const mobileSidebarContainer = document.getElementById("mobileSidebarContainer");
    if (!sidebarContainer && !mobileSidebarContainer) return;

    const role = sessionStorage.getItem("userRole") || "tu";
    const userName = sessionStorage.getItem("userName") || "Pengguna";

    let menuItems = [];

    if (role === 'kepsek') {
        menuItems = [
            { path: 'dashboard.html', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
            { path: 'laporan.html', label: 'Laporan Akademik', icon: 'bi-file-earmark-bar-graph-fill' },
            { path: 'profile.html', label: 'Profil Sekolah', icon: 'bi-info-circle-fill' }
        ];
    } else if (role === 'tu') {
        menuItems = [
            { path: 'dashboard.html', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
            { path: 'siswa.html', label: 'Data Siswa', icon: 'bi-people-fill' },
            { path: 'guru.html', label: 'Data Guru', icon: 'bi-person-badge-fill' },
            { path: 'kelas.html', label: 'Data Kelas', icon: 'bi-door-closed-fill' },
            { path: 'mapel.html', label: 'Mata Pelajaran', icon: 'bi-book-half' },
            { path: 'jadwal.html', label: 'Jadwal Pelajaran', icon: 'bi-calendar3' },
            { path: 'laporan.html', label: 'Laporan', icon: 'bi-file-earmark-bar-graph-fill' },
            { path: 'profile.html', label: 'Profil & Pengaturan', icon: 'bi-info-circle-fill' }
        ];
    } else if (role === 'guru') {
        menuItems = [
            { path: 'dashboard.html', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
            { path: 'jadwal.html', label: 'Jadwal Mengajar', icon: 'bi-calendar3' },
            { path: 'siswa.html', label: 'Data Siswa', icon: 'bi-people-fill' },
            { path: 'nilai.html', label: 'Input Nilai', icon: 'bi-journal-bookmark-fill' },
            { path: 'absensi.html', label: 'Input Absensi', icon: 'bi-calendar-check-fill' },
            { path: 'profile.html', label: 'Profil', icon: 'bi-info-circle-fill' }
        ];
    } else if (role === 'wali') {
        menuItems = [
            { path: 'dashboard.html', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
            { path: 'siswa.html', label: 'Data Siswa', icon: 'bi-people-fill' },
            { path: 'nilai.html', label: 'Rekap Nilai', icon: 'bi-journal-bookmark-fill' },
            { path: 'absensi.html', label: 'Rekap Absensi', icon: 'bi-calendar-check-fill' },
            { path: 'profile.html', label: 'Profil', icon: 'bi-info-circle-fill' }
        ];
    } else if (role === 'siswa') {
        menuItems = [
            { path: 'dashboard.html', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
            { path: 'jadwal.html', label: 'Jadwal Pelajaran', icon: 'bi-calendar3' },
            { path: 'nilai.html', label: 'Nilai Saya', icon: 'bi-journal-bookmark-fill' },
            { path: 'absensi.html', label: 'Absensi Saya', icon: 'bi-calendar-check-fill' },
            { path: 'profile.html', label: 'Profil', icon: 'bi-info-circle-fill' }
        ];
    } else if (role === 'ortu') {
        menuItems = [
            { path: 'dashboard.html', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
            { path: 'nilai.html', label: 'Nilai Anak', icon: 'bi-journal-bookmark-fill' },
            { path: 'absensi.html', label: 'Absensi Anak', icon: 'bi-calendar-check-fill' },
            { path: 'profile.html', label: 'Profil', icon: 'bi-info-circle-fill' }
        ];
    }

    const currentPath = window.location.pathname.split("/").pop();

    const generateSidebarHTML = (isMobile) => {
        let cleanCleanRole = role === 'tu' ? 'Tata Usaha' : role === 'wali' ? 'Wali Kelas' : role === 'ortu' ? 'Orang Tua' : role;
        if (role === 'kepsek') cleanCleanRole = 'Kepala Sekolah';

        let html = '';
        if (isMobile) {
            html += `
                <div class="offcanvas-header bg-primary text-white">
                    <h5 class="offcanvas-title d-flex align-items-center gap-2" id="mobileSidebarLabel">
                        <img src="assets/logo.png" alt="Logo" width="30" height="30" class="rounded-circle">
                        <span>SIAKAD HARAPAN</span>
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div class="offcanvas-body p-0 d-flex flex-column h-100">
                    <div class="p-3 bg-light border-bottom">
                        <div class="fw-semibold text-primary"><i class="bi bi-person-fill"></i> ${userName}</div>
                        <small class="badge bg-secondary text-capitalize">${cleanCleanRole}</small>
                    </div>
                    <ul class="nav flex-column mb-auto pt-2">
            `;
        } else {
            html += `
                <div class="d-flex flex-column h-100">
                    <div class="p-3 bg-light border-bottom text-center">
                        <img src="assets/logo.png" alt="Logo" width="60" class="rounded-circle mb-2">
                        <div class="fw-bold text-dark text-truncate">${userName}</div>
                        <span class="badge bg-primary text-capitalize mb-1 d-inline-block">${cleanCleanRole}</span>
                    </div>
                    <ul class="nav flex-column mb-auto pt-2">
            `;
        }

        menuItems.forEach(item => {
            const isActive = item.path === currentPath || (currentPath === "" && item.path === "index.html");
            html += `
                <li class="nav-item">
                    <a class="nav-link ${isActive ? 'active' : ''}" href="${item.path}">
                        <i class="bi ${item.icon} sidebar-icon"></i>
                        <span>${item.label}</span>
                    </a>
                </li>
            `;
        });

        html += `
            </ul>
            <div class="p-3 border-top bg-light mt-auto">
                <a href="login.html" class="btn btn-outline-danger w-100 rounded-pill py-1 btn-sm" id="logoutBtn">
                    <i class="bi bi-box-arrow-right me-1"></i> Keluar
                </a>
                <small class="text-muted d-block mt-2 text-center" style="font-size: 0.7rem;">SIAKAD v1.0.0 (Prototype)</small>
            </div>
        </div>
        `;
        return html;
    };

    if (sidebarContainer) {
        sidebarContainer.innerHTML = generateSidebarHTML(false);
    }
    if (mobileSidebarContainer) {
        mobileSidebarContainer.innerHTML = generateSidebarHTML(true);
    }

    // Attach logout action listener
    const logoutBtns = document.querySelectorAll("#logoutBtn");
    logoutBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            sessionStorage.removeItem("isLoggedIn");
            sessionStorage.removeItem("userRole");
            sessionStorage.removeItem("userName");
        });
    });
}

function initPageLogic(page) {
    switch (page) {
        case 'login':
            initLogin();
            break;
        case 'dashboard':
            initDashboard();
            break;
        case 'siswa':
            initSiswa();
            break;
        case 'guru':
            initGuru();
            break;
        case 'kelas':
            initKelas();
            break;
        case 'mapel':
            initMapel();
            break;
        case 'jadwal':
            initJadwal();
            break;
        case 'nilai':
            initNilai();
            break;
        case 'absensi':
            initAbsensi();
            break;
        case 'laporan':
            initLaporan();
            break;
    }
}

// ------------------- LOGIN LOGIC -------------------
function initLogin() {
    const loginForm = document.getElementById("loginForm");
    if (!loginForm) return;

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!loginForm.checkValidity()) {
            loginForm.classList.add("was-validated");
            return;
        }

        const usernameInput = document.getElementById("username").value;
        const passwordInput = document.getElementById("password").value;
        const users = DB.get("pengguna") || [];

        const foundUser = users.find(u => u.username === usernameInput && passwordInput === usernameInput + "123");

        if (foundUser) {
            sessionStorage.setItem("isLoggedIn", "true");
            sessionStorage.setItem("userRole", foundUser.role);
            sessionStorage.setItem("userName", foundUser.nama);
            window.location.href = "dashboard.html";
        } else {
            const errorAlert = document.getElementById("loginErrorAlert");
            if (errorAlert) {
                errorAlert.classList.remove("d-none");
            }
        }
    });

    // Reset fields validation on form reset
    loginForm.addEventListener("reset", () => {
        loginForm.classList.remove("was-validated");
        const errorAlert = document.getElementById("loginErrorAlert");
        if (errorAlert) {
            errorAlert.classList.add("d-none");
        }
    });
}

// ------------------- DASHBOARD LOGIC -------------------
function initDashboard() {
    const role = sessionStorage.getItem("userRole") || "tu";
    const userName = sessionStorage.getItem("userName") || "Pengguna";

    // Set Welcome Header text
    const dashboardTitle = document.getElementById("dashboardTitle");
    if (dashboardTitle) {
        dashboardTitle.innerText = `Selamat Datang, ${userName}!`;
    }

    // Read DB tables
    const siswa = DB.get("siswa") || [];
    const guru = DB.get("guru") || [];
    const kelas = DB.get("kelas") || [];
    const mapel = DB.get("mapel") || [];
    const nilai = DB.get("nilai") || [];
    const absensi = DB.get("absensi") || [];
    let announcements = DB.get("pengumuman") || [];

    // Filter announcements based on role
    const filteredAnnouncements = announcements.filter(a => 
        a.target === "Semua" || 
        (role === "guru" && a.target === "Guru") || 
        (role === "wali" && a.target === "Guru")
    );

    // Populate announcements view
    const announcementList = document.getElementById("announcementList");
    if (announcementList) {
        announcementList.innerHTML = "";
        filteredAnnouncements.forEach(a => {
            announcementList.innerHTML += `
                <div class="border-bottom pb-3 mb-3">
                    <div class="d-flex justify-content-between mb-1">
                        <h6 class="fw-bold mb-0 text-primary">${a.judul}</h6>
                        <small class="text-muted">${a.tanggal}</small>
                    </div>
                    <p class="text-muted small mb-0">${a.isi}</p>
                </div>
            `;
        });
        if (filteredAnnouncements.length === 0) {
            announcementList.innerHTML = `<p class="text-muted text-center py-4">Tidak ada pengumuman terbaru.</p>`;
        }
    }

    // Populate Stat Counters
    const todayAbsensi = absensi.filter(a => a.tanggal === "2026-07-15");
    const countHadir = todayAbsensi.filter(a => a.status === "Hadir").length;
    const countIzin = todayAbsensi.filter(a => a.status === "Izin").length;
    const countSakit = todayAbsensi.filter(a => a.status === "Sakit").length;
    const countAlpha = todayAbsensi.filter(a => a.status === "Alpha").length;
    const avgGrade = nilai.length > 0 ? (nilai.reduce((acc, curr) => acc + parseFloat(curr.akhir), 0) / nilai.length).toFixed(1) : 0;

    // Display counts in cards
    const statSiswa = document.getElementById("statSiswa");
    const statGuru = document.getElementById("statGuru");
    const statKelas = document.getElementById("statKelas");
    const statMapel = document.getElementById("statMapel");
    const statAbsen = document.getElementById("statAbsen");
    const statNilai = document.getElementById("statNilai");

    if (statSiswa) statSiswa.innerText = siswa.length;
    if (statGuru) statGuru.innerText = guru.length;
    if (statKelas) statKelas.innerText = kelas.length;
    if (statMapel) statMapel.innerText = mapel.length;
    if (statAbsen) statAbsen.innerText = todayAbsensi.length;
    if (statNilai) statNilai.innerText = avgGrade;

    // Chart 1: Rata-rata Nilai Siswa
    const ctxNilai = document.getElementById("chartNilai");
    if (ctxNilai) {
        new Chart(ctxNilai, {
            type: 'bar',
            data: {
                labels: nilai.map(n => n.nama),
                datasets: [{
                    label: 'Nilai Akhir Siswa',
                    data: nilai.map(n => n.akhir),
                    backgroundColor: 'rgba(13, 110, 253, 0.75)',
                    borderColor: 'rgb(13, 110, 253)',
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true, max: 100 } }
            }
        });
    }

    // Chart 2: Kehadiran Hari Ini
    const ctxKehadiran = document.getElementById("chartKehadiran");
    if (ctxKehadiran) {
        new Chart(ctxKehadiran, {
            type: 'doughnut',
            data: {
                labels: ['Hadir', 'Izin', 'Sakit', 'Alpha'],
                datasets: [{
                    data: [countHadir, countIzin, countSakit, countAlpha],
                    backgroundColor: ['#198754', '#ffc107', '#0dcaf0', '#dc3545']
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

// ------------------- SISWA CRUD LOGIC -------------------
function initSiswa() {
    const role = sessionStorage.getItem("userRole") || "tu";
    let siswa = DB.get("siswa") || [];
    
    const tableBody = document.getElementById("siswaTableBody");
    const searchInput = document.getElementById("searchSiswa");
    const filterKelas = document.getElementById("filterKelasSiswa");
    const studentForm = document.getElementById("studentForm");
    const addEditModalEl = document.getElementById("addEditSiswaModal");
    const modalTitle = document.getElementById("siswaModalTitle");
    const addEditModal = new bootstrap.Modal(addEditModalEl);

    // Hide edit/add buttons if not Tata Usaha
    const addBtn = document.getElementById("btnTambahSiswa");
    const importBtn = document.getElementById("btnImportExcel");
    const exportBtn = document.getElementById("btnExportPDF");

    if (role !== "tu") {
        if (addBtn) addBtn.style.display = "none";
        if (importBtn) importBtn.style.display = "none";
    }

    let editIndex = -1;

    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = "";
        
        const filterText = searchInput ? searchInput.value.toLowerCase() : "";
        const classFilter = filterKelas ? filterKelas.value : "";

        const filtered = siswa.filter(s => {
            const matchesText = s.nis.toLowerCase().includes(filterText) || s.nama.toLowerCase().includes(filterText) || s.alamat.toLowerCase().includes(filterText);
            const matchesClass = classFilter === "" || s.kelas === classFilter;
            return matchesText && matchesClass;
        });

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Data siswa tidak ditemukan.</td></tr>`;
            return;
        }

        filtered.forEach((s) => {
            const actualIdx = siswa.findIndex(orig => orig.nis === s.nis);
            
            const actionsHTML = role === "tu" ? `
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-btn me-1" data-index="${actualIdx}"><i class="bi bi-pencil-square"></i> Edit</button>
                    <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${actualIdx}"><i class="bi bi-trash"></i> Hapus</button>
                </td>
            ` : `
                <td class="actions-column">
                    <span class="badge bg-light text-secondary border">Lihat Saja</span>
                </td>
            `;

            tableBody.innerHTML += `
                <tr>
                    <td>${s.nis}</td>
                    <td class="fw-semibold">${s.nama}</td>
                    <td>${s.gender}</td>
                    <td><span class="badge bg-secondary">${s.kelas}</span></td>
                    <td>${s.alamat}</td>
                    ${actionsHTML}
                </tr>
            `;
        });

        // Add Listeners
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                editIndex = parseInt(btn.dataset.index);
                const s = siswa[editIndex];
                document.getElementById("nis").value = s.nis;
                document.getElementById("nis").readOnly = true;
                document.getElementById("nama").value = s.nama;
                document.getElementById("gender").value = s.gender;
                document.getElementById("kelas").value = s.kelas;
                document.getElementById("alamat").value = s.alamat;

                modalTitle.innerText = "Edit Data Siswa";
                addEditModal.show();
            });
        });

        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (confirm(`Apakah Anda yakin ingin menghapus siswa ${siswa[idx].nama}?`)) {
                    siswa.splice(idx, 1);
                    DB.set("siswa", siswa);
                    renderTable();
                    showToast("Data siswa berhasil dihapus", "danger");
                }
            });
        });
    }

    if (searchInput) searchInput.addEventListener("input", renderTable);
    if (filterKelas) filterKelas.addEventListener("change", renderTable);

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            editIndex = -1;
            studentForm.reset();
            document.getElementById("nis").readOnly = false;
            studentForm.classList.remove("was-validated");
            modalTitle.innerText = "Tambah Data Siswa";
            addEditModal.show();
        });
    }

    if (studentForm) {
        studentForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!studentForm.checkValidity()) {
                studentForm.classList.add("was-validated");
                return;
            }

            const nis = document.getElementById("nis").value;
            const nama = document.getElementById("nama").value;
            const gender = document.getElementById("gender").value;
            const kelas = document.getElementById("kelas").value;
            const alamat = document.getElementById("alamat").value;

            if (editIndex === -1) {
                if (siswa.some(s => s.nis === nis)) {
                    alert("NIS sudah digunakan!");
                    return;
                }
                siswa.push({ nis, nama, gender, kelas, alamat });
                showToast("Data siswa berhasil ditambahkan");
            } else {
                siswa[editIndex] = { nis, nama, gender, kelas, alamat };
                showToast("Data siswa berhasil diperbarui");
            }

            DB.set("siswa", siswa);
            addEditModal.hide();
            renderTable();
        });
    }

    // Dummy Excel Import Action
    if (importBtn) {
        importBtn.addEventListener("click", () => {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = ".xlsx, .xls";
            input.onchange = () => {
                showToast("Sedang memproses file Excel...");
                setTimeout(() => {
                    showToast("Data berhasil diimport dari Excel");
                }, 1500);
            };
            input.click();
        });
    }

    // Dummy PDF Export Action
    if (exportBtn) {
        exportBtn.addEventListener("click", () => {
            showToast("Menyiapkan dokumen PDF...");
            setTimeout(() => {
                showToast("Daftar Siswa berhasil diexport ke PDF");
            }, 1500);
        });
    }

    renderTable();
}

// ------------------- GURU CRUD LOGIC -------------------
function initGuru() {
    const role = sessionStorage.getItem("userRole") || "tu";
    let guru = DB.get("guru") || [];
    
    const tableBody = document.getElementById("guruTableBody");
    const searchInput = document.getElementById("searchGuru");
    const guruForm = document.getElementById("guruForm");
    const addEditModalEl = document.getElementById("addEditGuruModal");
    const modalTitle = document.getElementById("guruModalTitle");
    const addEditModal = new bootstrap.Modal(addEditModalEl);

    const addBtn = document.getElementById("btnTambahGuru");
    const printBtn = document.getElementById("btnCetakGuru");

    // Hide edit/add buttons if not Tata Usaha
    if (role !== "tu") {
        if (addBtn) addBtn.style.display = "none";
    }

    let editIndex = -1;

    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = "";
        
        const filterText = searchInput ? searchInput.value.toLowerCase() : "";

        const filtered = guru.filter(g => 
            g.nip.toLowerCase().includes(filterText) ||
            g.nama.toLowerCase().includes(filterText) ||
            g.mapel.toLowerCase().includes(filterText)
        );

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Data guru tidak ditemukan.</td></tr>`;
            return;
        }

        filtered.forEach((g) => {
            const actualIdx = guru.findIndex(orig => orig.nip === g.nip);
            
            const actionsHTML = role === "tu" ? `
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-btn me-1" data-index="${actualIdx}"><i class="bi bi-pencil-square"></i> Edit</button>
                    <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${actualIdx}"><i class="bi bi-trash"></i> Hapus</button>
                </td>
            ` : `
                <td class="actions-column">
                    <span class="badge bg-light text-secondary border">Lihat Saja</span>
                </td>
            `;

            tableBody.innerHTML += `
                <tr>
                    <td>${g.nip}</td>
                    <td class="fw-semibold">${g.nama}</td>
                    <td>${g.mapel}</td>
                    <td>${g.hp}</td>
                    ${actionsHTML}
                </tr>
            `;
        });

        // Add Listeners
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                editIndex = parseInt(btn.dataset.index);
                const g = guru[editIndex];
                document.getElementById("nip").value = g.nip;
                document.getElementById("nip").readOnly = true;
                document.getElementById("nama_guru").value = g.nama;
                document.getElementById("mapel").value = g.mapel;
                document.getElementById("hp").value = g.hp;

                modalTitle.innerText = "Edit Data Guru";
                addEditModal.show();
            });
        });

        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (confirm(`Apakah Anda yakin ingin menghapus guru ${guru[idx].nama}?`)) {
                    guru.splice(idx, 1);
                    DB.set("guru", guru);
                    renderTable();
                    showToast("Data guru berhasil dihapus", "danger");
                }
            });
        });
    }

    if (searchInput) searchInput.addEventListener("input", renderTable);

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            editIndex = -1;
            guruForm.reset();
            document.getElementById("nip").readOnly = false;
            guruForm.classList.remove("was-validated");
            modalTitle.innerText = "Tambah Data Guru";
            addEditModal.show();
        });
    }

    if (guruForm) {
        guruForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!guruForm.checkValidity()) {
                guruForm.classList.add("was-validated");
                return;
            }

            const nip = document.getElementById("nip").value;
            const nama = document.getElementById("nama_guru").value;
            const mapelVal = document.getElementById("mapel").value;
            const hp = document.getElementById("hp").value;

            if (editIndex === -1) {
                if (guru.some(g => g.nip === nip)) {
                    alert("NIP sudah digunakan!");
                    return;
                }
                guru.push({ nip, nama, mapel: mapelVal, hp });
                showToast("Data guru berhasil ditambahkan");
            } else {
                guru[editIndex] = { nip, nama, mapel: mapelVal, hp };
                showToast("Data guru berhasil diperbarui");
            }

            DB.set("guru", guru);
            addEditModal.hide();
            renderTable();
        });
    }

    // Print Data Guru Action
    if (printBtn) {
        printBtn.addEventListener("click", () => {
            window.print();
        });
    }

    renderTable();
}

// ------------------- KELAS LOGIC -------------------
function initKelas() {
    const role = sessionStorage.getItem("userRole") || "tu";
    let kelas = DB.get("kelas") || [];
    let guru = DB.get("guru") || [];
    
    const tableBody = document.getElementById("kelasTableBody");
    const kelasForm = document.getElementById("kelasForm");
    const addEditModalEl = document.getElementById("addEditKelasModal");
    const modalTitle = document.getElementById("kelasModalTitle");
    const addEditModal = new bootstrap.Modal(addEditModalEl);

    const addBtn = document.getElementById("btnTambahKelas");

    if (role !== "tu") {
        if (addBtn) addBtn.style.display = "none";
    }

    let editIndex = -1;

    const waliSelect = document.getElementById("wali_kelas");
    function populateWaliSelect() {
        if (!waliSelect) return;
        waliSelect.innerHTML = `<option value="">Pilih Wali Kelas</option>`;
        guru.forEach(g => {
            waliSelect.innerHTML += `<option value="${g.nama}">${g.nama} (${g.mapel})</option>`;
        });
    }

    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = "";

        if (kelas.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" class="text-center text-muted">Data kelas tidak ditemukan.</td></tr>`;
            return;
        }

        kelas.forEach((k, idx) => {
            const actionsHTML = role === "tu" ? `
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-btn me-1" data-index="${idx}"><i class="bi bi-pencil-square"></i> Edit</button>
                    <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${idx}"><i class="bi bi-trash"></i> Hapus</button>
                </td>
            ` : `
                <td class="actions-column">
                    <span class="badge bg-light text-secondary border">Lihat Saja</span>
                </td>
            `;

            tableBody.innerHTML += `
                <tr>
                    <td class="fw-semibold text-primary">${k.kelas}</td>
                    <td>${k.wali_kelas || "-"}</td>
                    <td><span class="badge bg-info text-dark font-monospace">${k.jumlah_siswa}</span></td>
                    ${actionsHTML}
                </tr>
            `;
        });

        // Add Listeners
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                editIndex = parseInt(btn.dataset.index);
                const k = kelas[editIndex];
                document.getElementById("kelas_nama").value = k.kelas;
                document.getElementById("kelas_nama").readOnly = true;
                document.getElementById("wali_kelas").value = k.wali_kelas;
                document.getElementById("jumlah_siswa").value = k.jumlah_siswa;

                modalTitle.innerText = "Edit Data Kelas";
                addEditModal.show();
            });
        });

        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (confirm(`Apakah Anda yakin ingin menghapus kelas ${kelas[idx].kelas}?`)) {
                    kelas.splice(idx, 1);
                    DB.set("kelas", kelas);
                    renderTable();
                    showToast("Data kelas berhasil dihapus", "danger");
                }
            });
        });
    }

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            editIndex = -1;
            kelasForm.reset();
            document.getElementById("kelas_nama").readOnly = false;
            kelasForm.classList.remove("was-validated");
            modalTitle.innerText = "Tambah Kelas";
            populateWaliSelect();
            addEditModal.show();
        });
    }

    if (kelasForm) {
        kelasForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!kelasForm.checkValidity()) {
                kelasForm.classList.add("was-validated");
                return;
            }

            const kelasNama = document.getElementById("kelas_nama").value;
            const waliKelas = document.getElementById("wali_kelas").value;
            const jumlahSiswa = document.getElementById("jumlah_siswa").value;

            if (editIndex === -1) {
                if (kelas.some(k => k.kelas === kelasNama)) {
                    alert("Kelas sudah ada!");
                    return;
                }
                kelas.push({ kelas: kelasNama, wali_kelas: waliKelas, jumlah_siswa: parseInt(jumlahSiswa) });
                showToast("Data kelas berhasil ditambahkan");
            } else {
                kelas[editIndex] = { kelas: kelasNama, wali_kelas: waliKelas, jumlah_siswa: parseInt(jumlahSiswa) };
                showToast("Data kelas berhasil diperbarui");
            }

            DB.set("kelas", kelas);
            addEditModal.hide();
            renderTable();
        });
    }

    populateWaliSelect();
    renderTable();
}

// ------------------- MATA PELAJARAN LOGIC -------------------
function initMapel() {
    const role = sessionStorage.getItem("userRole") || "tu";
    let mapel = DB.get("mapel") || [];
    
    const tableBody = document.getElementById("mapelTableBody");
    const searchInput = document.getElementById("searchMapel");
    const mapelForm = document.getElementById("mapelForm");
    const addEditModalEl = document.getElementById("addEditMapelModal");
    const modalTitle = document.getElementById("mapelModalTitle");
    const addEditModal = new bootstrap.Modal(addEditModalEl);

    const addBtn = document.getElementById("btnTambahMapel");

    if (role !== "tu") {
        if (addBtn) addBtn.style.display = "none";
    }

    let editIndex = -1;

    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = "";
        
        const filterText = searchInput ? searchInput.value.toLowerCase() : "";

        const filtered = mapel.filter(m => 
            m.kode.toLowerCase().includes(filterText) ||
            m.nama.toLowerCase().includes(filterText)
        );

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Data mata pelajaran tidak ditemukan.</td></tr>`;
            return;
        }

        filtered.forEach((m) => {
            const actualIdx = mapel.findIndex(orig => orig.kode === m.kode);
            
            const actionsHTML = role === "tu" ? `
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-btn me-1" data-index="${actualIdx}"><i class="bi bi-pencil-square"></i> Edit</button>
                    <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${actualIdx}"><i class="bi bi-trash"></i> Hapus</button>
                </td>
            ` : `
                <td class="actions-column">
                    <span class="badge bg-light text-secondary border">Lihat Saja</span>
                </td>
            `;

            tableBody.innerHTML += `
                <tr>
                    <td class="fw-semibold text-dark">${m.kode}</td>
                    <td><strong>${m.nama}</strong></td>
                    <td>${m.kkm}</td>
                    <td>${m.jam} jam/minggu</td>
                    ${actionsHTML}
                </tr>
            `;
        });

        // Add Listeners
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                editIndex = parseInt(btn.dataset.index);
                const m = mapel[editIndex];
                document.getElementById("mapel_kode").value = m.kode;
                document.getElementById("mapel_kode").readOnly = true;
                document.getElementById("mapel_nama").value = m.nama;
                document.getElementById("mapel_kkm").value = m.kkm;
                document.getElementById("mapel_jam").value = m.jam;

                modalTitle.innerText = "Edit Mata Pelajaran";
                addEditModal.show();
            });
        });

        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (confirm(`Apakah Anda yakin ingin menghapus mata pelajaran ${mapel[idx].nama}?`)) {
                    mapel.splice(idx, 1);
                    DB.set("mapel", mapel);
                    renderTable();
                    showToast("Mata pelajaran berhasil dihapus", "danger");
                }
            });
        });
    }

    if (searchInput) searchInput.addEventListener("input", renderTable);

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            editIndex = -1;
            mapelForm.reset();
            document.getElementById("mapel_kode").readOnly = false;
            mapelForm.classList.remove("was-validated");
            modalTitle.innerText = "Tambah Mata Pelajaran";
            addEditModal.show();
        });
    }

    if (mapelForm) {
        mapelForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!mapelForm.checkValidity()) {
                mapelForm.classList.add("was-validated");
                return;
            }

            const kode = document.getElementById("mapel_kode").value;
            const nama = document.getElementById("mapel_nama").value;
            const kkm = parseInt(document.getElementById("mapel_kkm").value);
            const jam = parseInt(document.getElementById("mapel_jam").value);

            if (editIndex === -1) {
                if (mapel.some(m => m.kode === kode)) {
                    alert("Kode Mapel sudah digunakan!");
                    return;
                }
                mapel.push({ kode, nama, kkm, jam });
                showToast("Mata pelajaran berhasil ditambahkan");
            } else {
                mapel[editIndex] = { kode, nama, kkm, jam };
                showToast("Mata pelajaran berhasil diperbarui");
            }

            DB.set("mapel", mapel);
            addEditModal.hide();
            renderTable();
        });
    }

    renderTable();
}

// ------------------- JADWAL CRUD LOGIC -------------------
function initJadwal() {
    const role = sessionStorage.getItem("userRole") || "tu";
    let jadwal = DB.get("jadwal") || [];
    let guru = DB.get("guru") || [];
    let mapel = DB.get("mapel") || [];
    let kelas = DB.get("kelas") || [];

    const tableBody = document.getElementById("jadwalTableBody");
    const jadwalForm = document.getElementById("jadwalForm");
    const modalEl = document.getElementById("addEditJadwalModal");
    const modalTitle = document.getElementById("jadwalModalTitle");
    const addEditModal = new bootstrap.Modal(modalEl);

    const addBtn = document.getElementById("btnTambahJadwal");

    if (role !== "tu") {
        if (addBtn) addBtn.style.display = "none";
    }

    let editIndex = -1;

    const guruSelect = document.getElementById("jadwal_guru");
    const mapelSelect = document.getElementById("jadwal_mapel");
    const kelasSelect = document.getElementById("jadwal_kelas");

    function populateDropdowns() {
        if (!guruSelect || !mapelSelect || !kelasSelect) return;
        
        guruSelect.innerHTML = `<option value="">Pilih Guru</option>`;
        mapelSelect.innerHTML = `<option value="">Pilih Mata Pelajaran</option>`;
        kelasSelect.innerHTML = `<option value="">Pilih Kelas</option>`;
        
        guru.forEach(g => {
            guruSelect.innerHTML += `<option value="${g.nama}">${g.nama}</option>`;
        });
        mapel.forEach(m => {
            mapelSelect.innerHTML += `<option value="${m.nama}">${m.nama}</option>`;
        });
        kelas.forEach(k => {
            kelasSelect.innerHTML += `<option value="${k.kelas}">${k.kelas}</option>`;
        });
    }

    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = "";

        // Guru role sees only their own schedule
        const currentUserName = sessionStorage.getItem("userName");
        const filteredJadwal = role === "guru" 
            ? jadwal.filter(j => j.guru === currentUserName)
            : jadwal;

        if (filteredJadwal.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" class="text-center text-muted">Jadwal pelajaran kosong.</td></tr>`;
            return;
        }

        filteredJadwal.forEach((j) => {
            const actualIdx = jadwal.findIndex(orig => orig.hari === j.hari && orig.jam_mulai === j.jam_mulai && orig.kelas === j.kelas);
            
            const actionsHTML = role === "tu" ? `
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-btn me-1" data-index="${actualIdx}"><i class="bi bi-pencil-square"></i> Edit</button>
                    <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${actualIdx}"><i class="bi bi-trash"></i> Hapus</button>
                </td>
            ` : `
                <td class="actions-column">
                    <span class="badge bg-light text-secondary border">Lihat Saja</span>
                </td>
            `;

            tableBody.innerHTML += `
                <tr>
                    <td class="fw-bold">${j.hari}</td>
                    <td><strong>${j.mapel}</strong></td>
                    <td>${j.guru}</td>
                    <td><span class="badge bg-light text-primary border">${j.kelas}</span></td>
                    <td>${j.jam_mulai} - ${j.jam_selesai}</td>
                    <td>${j.ruangan}</td>
                    ${actionsHTML}
                </tr>
            `;
        });

        // Add Listeners
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                editIndex = parseInt(btn.dataset.index);
                const j = jadwal[editIndex];
                
                document.getElementById("jadwal_hari").value = j.hari;
                document.getElementById("jadwal_mapel").value = j.mapel;
                document.getElementById("jadwal_guru").value = j.guru;
                document.getElementById("jadwal_kelas").value = j.kelas;
                document.getElementById("jadwal_jam_mulai").value = j.jam_mulai;
                document.getElementById("jadwal_jam_selesai").value = j.jam_selesai;
                document.getElementById("jadwal_ruang").value = j.ruangan;

                modalTitle.innerText = "Edit Jadwal Pelajaran";
                addEditModal.show();
            });
        });

        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (confirm("Apakah Anda yakin ingin menghapus jadwal ini?")) {
                    jadwal.splice(idx, 1);
                    DB.set("jadwal", jadwal);
                    renderTable();
                    showToast("Jadwal pelajaran berhasil dihapus", "danger");
                }
            });
        });
    }

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            editIndex = -1;
            jadwalForm.reset();
            jadwalForm.classList.remove("was-validated");
            modalTitle.innerText = "Tambah Jadwal Pelajaran";
            populateDropdowns();
            addEditModal.show();
        });
    }

    if (jadwalForm) {
        jadwalForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!jadwalForm.checkValidity()) {
                jadwalForm.classList.add("was-validated");
                return;
            }

            const hari = document.getElementById("jadwal_hari").value;
            const mapelNama = document.getElementById("jadwal_mapel").value;
            const guruNama = document.getElementById("jadwal_guru").value;
            const kelasNama = document.getElementById("jadwal_kelas").value;
            const jamMulai = document.getElementById("jadwal_jam_mulai").value;
            const jamSelesai = document.getElementById("jadwal_jam_selesai").value;
            const ruangan = document.getElementById("jadwal_ruang").value;

            const newJadwal = { hari, mapel: mapelNama, guru: guruNama, kelas: kelasNama, jam_mulai: jamMulai, jam_selesai: jamSelesai, ruangan };

            if (editIndex === -1) {
                jadwal.push(newJadwal);
                showToast("Jadwal berhasil ditambahkan");
            } else {
                jadwal[editIndex] = newJadwal;
                showToast("Jadwal berhasil diperbarui");
            }

            DB.set("jadwal", jadwal);
            addEditModal.hide();
            renderTable();
        });
    }

    populateDropdowns();
    renderTable();
}

// ------------------- NILAI CRUD LOGIC -------------------
function initNilai() {
    const role = sessionStorage.getItem("userRole") || "tu";
    let nilai = DB.get("nilai") || [];
    let siswa = DB.get("siswa") || [];
    let mapelList = DB.get("mapel") || [];
    let kelasList = DB.get("kelas") || [];
    let catatanList = DB.get("catatan_wali") || [];

    const tableBody = document.getElementById("nilaiTableBody");
    const nilaiForm = document.getElementById("nilaiForm");
    const modalEl = document.getElementById("addEditNilaiModal");
    const modalTitle = document.getElementById("nilaiModalTitle");
    const addEditModal = new bootstrap.Modal(modalEl);

    // Filters
    const classFilter = document.getElementById("nilaiFilterKelas");
    const mapelFilter = document.getElementById("nilaiFilterMapel");
    const addBtn = document.getElementById("btnTambahNilai");

    // Wali Kelas Notes Section
    const waliNotesCard = document.getElementById("waliNotesSection");
    const notesTableBody = document.getElementById("notesTableBody");
    const btnTambahCatatan = document.getElementById("btnTambahCatatan");
    const noteForm = document.getElementById("noteForm");
    const noteModalEl = document.getElementById("catatanWaliModal");
    const noteModal = noteModalEl ? new bootstrap.Modal(noteModalEl) : null;

    // Show wali notes card only for Wali Kelas & parents
    if (role === "wali" || role === "ortu" || role === "siswa") {
        if (waliNotesCard) waliNotesCard.classList.remove("d-none");
        if (btnTambahCatatan && role !== "wali") btnTambahCatatan.style.display = "none";
    }

    // Role display control for Nilai Add button
    if (role !== "guru") {
        if (addBtn) addBtn.style.display = "none";
    }

    let editIndex = -1;

    function populateFilters() {
        if (!classFilter || !mapelFilter) return;
        classFilter.innerHTML = `<option value="">Pilih Kelas</option>`;
        mapelFilter.innerHTML = `<option value="">Pilih Mapel</option>`;
        
        kelasList.forEach(k => {
            classFilter.innerHTML += `<option value="${k.kelas}">${k.kelas}</option>`;
        });
        mapelList.forEach(m => {
            mapelFilter.innerHTML += `<option value="${m.nama}">${m.nama}</option>`;
        });
    }

    const modalSiswaSelect = document.getElementById("nilai_siswa");
    const modalMapelSelect = document.getElementById("nilai_mapel");

    function populateModalDropdowns() {
        if (!modalSiswaSelect || !modalMapelSelect) return;
        modalSiswaSelect.innerHTML = `<option value="">Pilih Siswa</option>`;
        modalMapelSelect.innerHTML = `<option value="">Pilih Mapel</option>`;

        siswa.forEach(s => {
            modalSiswaSelect.innerHTML += `<option value="${s.nis}|${s.nama}|${s.kelas}">${s.nama} (${s.nis})</option>`;
        });
        mapelList.forEach(m => {
            modalMapelSelect.innerHTML += `<option value="${m.nama}">${m.nama}</option>`;
        });
    }

    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = "";

        const selectedClass = classFilter ? classFilter.value : "";
        const selectedMapel = mapelFilter ? mapelFilter.value : "";

        // Role restriction checks
        let filteredNilai = nilai;
        
        if (role === "siswa") {
            const activeSiswaName = sessionStorage.getItem("userName");
            filteredNilai = nilai.filter(n => n.nama === activeSiswaName);
        } else if (role === "ortu") {
            // Child name mapping dummy (Budi Santoso is Bp. Santoso's child)
            filteredNilai = nilai.filter(n => n.nama === "Budi Santoso");
        } else {
            // Guru & Wali filters
            filteredNilai = nilai.filter(n => {
                const matchesClass = selectedClass === "" || n.kelas === selectedClass;
                const matchesMapel = selectedMapel === "" || n.mapel === selectedMapel;
                return matchesClass && matchesMapel;
            });
        }

        if (filteredNilai.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="8" class="text-center text-muted">Data nilai akademik tidak ditemukan.</td></tr>`;
            return;
        }

        filteredNilai.forEach((n) => {
            const actualIdx = nilai.findIndex(orig => orig.nis === n.nis && orig.mapel === n.mapel);
            
            const actionsHTML = role === "guru" ? `
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-btn me-1" data-index="${actualIdx}"><i class="bi bi-pencil-square"></i> Edit</button>
                    <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${actualIdx}"><i class="bi bi-trash"></i> Hapus</button>
                </td>
            ` : `
                <td class="actions-column">
                    <span class="badge bg-light text-secondary border">Lihat Saja</span>
                </td>
            `;

            const statusBadge = n.status === "Lulus" 
                ? `<span class="badge bg-success badge-custom"><i class="bi bi-patch-check-fill"></i> Lulus</span>` 
                : `<span class="badge bg-danger badge-custom"><i class="bi bi-x-circle-fill"></i> Tidak Lulus</span>`;

            tableBody.innerHTML += `
                <tr>
                    <td><strong>${n.nama}</strong> <small class="text-muted">(${n.nis})</small></td>
                    <td><span class="badge bg-light text-dark border">${n.kelas}</span></td>
                    <td>${n.mapel}</td>
                    <td>${n.tugas}</td>
                    <td>${n.uts}</td>
                    <td>${n.uas}</td>
                    <td class="fw-bold text-primary">${n.akhir.toFixed(1)}</td>
                    <td>${statusBadge}</td>
                    ${actionsHTML}
                </tr>
            `;
        });

        // Add Listeners
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                editIndex = parseInt(btn.dataset.index);
                const n = nilai[editIndex];
                
                document.getElementById("nilai_siswa").value = `${n.nis}|${n.nama}|${n.kelas}`;
                document.getElementById("nilai_siswa").disabled = true;
                document.getElementById("nilai_mapel").value = n.mapel;
                document.getElementById("nilai_tugas").value = n.tugas;
                document.getElementById("nilai_uts").value = n.uts;
                document.getElementById("nilai_uas").value = n.uas;

                modalTitle.innerText = "Edit Nilai Akademik";
                addEditModal.show();
            });
        });

        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (confirm("Apakah Anda yakin ingin menghapus data nilai ini?")) {
                    nilai.splice(idx, 1);
                    DB.set("nilai", nilai);
                    renderTable();
                    showToast("Data nilai berhasil dihapus", "danger");
                }
            });
        });
    }

    function renderNotesTable() {
        if (!notesTableBody) return;
        notesTableBody.innerHTML = "";

        let filteredNotes = catatanList;
        if (role === "siswa") {
            filteredNotes = catatanList.filter(c => c.nis === "10001");
        } else if (role === "ortu") {
            filteredNotes = catatanList.filter(c => c.nis === "10001");
        }

        if (filteredNotes.length === 0) {
            notesTableBody.innerHTML = `<tr><td colspan="4" class="text-center text-muted">Belum ada catatan wali kelas.</td></tr>`;
            return;
        }

        filteredNotes.forEach((c, idx) => {
            const matchingSiswa = siswa.find(s => s.nis === c.nis);
            const namaSiswa = matchingSiswa ? matchingSiswa.nama : "Siswa";
            const deleteBtnHTML = role === "wali" ? `
                <button class="btn btn-sm btn-outline-danger delete-note-btn" data-index="${idx}"><i class="bi bi-trash"></i></button>
            ` : "";

            notesTableBody.innerHTML += `
                <tr>
                    <td><strong>${namaSiswa}</strong> <small class="text-muted">(${c.nis})</small></td>
                    <td>${c.catatan}</td>
                    <td>${c.tanggal}</td>
                    <td>${deleteBtnHTML}</td>
                </tr>
            `;
        });

        document.querySelectorAll(".delete-note-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (confirm("Apakah Anda yakin ingin menghapus catatan wali kelas ini?")) {
                    catatanList.splice(idx, 1);
                    DB.set("catatan_wali", catatanList);
                    renderNotesTable();
                    showToast("Catatan Wali berhasil dihapus", "danger");
                }
            });
        });
    }

    if (classFilter) classFilter.addEventListener("change", renderTable);
    if (mapelFilter) mapelFilter.addEventListener("change", renderTable);

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            editIndex = -1;
            nilaiForm.reset();
            document.getElementById("nilai_siswa").disabled = false;
            nilaiForm.classList.remove("was-validated");
            modalTitle.innerText = "Input Nilai Akademik";
            populateModalDropdowns();
            addEditModal.show();
        });
    }

    if (nilaiForm) {
        nilaiForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!nilaiForm.checkValidity()) {
                nilaiForm.classList.add("was-validated");
                return;
            }

            const studentVal = document.getElementById("nilai_siswa").value.split("|");
            const nis = studentVal[0];
            const nama = studentVal[1];
            const kelas = studentVal[2];
            const mapel = document.getElementById("nilai_mapel").value;
            const tugas = parseFloat(document.getElementById("nilai_tugas").value);
            const uts = parseFloat(document.getElementById("nilai_uts").value);
            const uas = parseFloat(document.getElementById("nilai_uas").value);

            // Auto calculate final grade: 30% Tugas + 30% UTS + 40% UAS
            const akhir = (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);
            const status = akhir >= 75 ? "Lulus" : "Tidak Lulus";

            const newNilai = { nis, nama, kelas, mapel, tugas, uts, uas, akhir, status };

            if (editIndex === -1) {
                if (nilai.some(n => n.nis === nis && n.mapel === mapel)) {
                    alert("Nilai mata pelajaran ini untuk siswa tersebut sudah ada!");
                    return;
                }
                nilai.push(newNilai);
                showToast("Nilai siswa berhasil disimpan");
            } else {
                nilai[editIndex] = newNilai;
                showToast("Nilai siswa berhasil diperbarui");
            }

            DB.set("nilai", nilai);
            addEditModal.hide();
            renderTable();
        });
    }

    // Wali Note Adding Action
    const noteSiswaSelect = document.getElementById("note_siswa");
    if (btnTambahCatatan && noteModal) {
        btnTambahCatatan.addEventListener("click", () => {
            noteForm.reset();
            noteForm.classList.remove("was-validated");
            if (noteSiswaSelect) {
                noteSiswaSelect.innerHTML = `<option value="">Pilih Siswa</option>`;
                siswa.forEach(s => {
                    noteSiswaSelect.innerHTML += `<option value="${s.nis}">${s.nama} (${s.nis})</option>`;
                });
            }
            noteModal.show();
        });
    }

    if (noteForm) {
        noteForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!noteForm.checkValidity()) {
                noteForm.classList.add("was-validated");
                return;
            }

            const nis = document.getElementById("note_siswa").value;
            const catatan = document.getElementById("note_isi").value;
            const tanggal = new Date().toISOString().split('T')[0];

            catatanList.push({ nis, catatan, tanggal });
            DB.set("catatan_wali", catatanList);
            noteModal.hide();
            renderNotesTable();
            showToast("Catatan Wali berhasil disimpan");
        });
    }

    populateFilters();
    renderTable();
    renderNotesTable();
}

// ------------------- ABSENSI CRUD LOGIC -------------------
function initAbsensi() {
    const role = sessionStorage.getItem("userRole") || "tu";
    let absensi = DB.get("absensi") || [];
    let siswa = DB.get("siswa") || [];
    let kelasList = DB.get("kelas") || [];

    const tableBody = document.getElementById("absensiTableBody");
    const absensiForm = document.getElementById("absensiForm");
    const modalEl = document.getElementById("addEditAbsensiModal");
    const modalTitle = document.getElementById("absensiModalTitle");
    const addEditModal = new bootstrap.Modal(modalEl);

    // Filters
    const classFilter = document.getElementById("absenFilterKelas");
    const addBtn = document.getElementById("btnTambahAbsen");

    if (role !== "guru") {
        if (addBtn) addBtn.style.display = "none";
    }

    let editIndex = -1;

    function populateFilters() {
        if (!classFilter) return;
        classFilter.innerHTML = `<option value="">Pilih Kelas</option>`;
        kelasList.forEach(k => {
            classFilter.innerHTML += `<option value="${k.kelas}">${k.kelas}</option>`;
        });
    }

    const modalSiswaSelect = document.getElementById("absen_siswa");
    function populateModalSiswa() {
        if (!modalSiswaSelect) return;
        modalSiswaSelect.innerHTML = `<option value="">Pilih Siswa</option>`;
        siswa.forEach(s => {
            modalSiswaSelect.innerHTML += `<option value="${s.nis}|${s.nama}|${s.kelas}">${s.nama} (${s.nis})</option>`;
        });
    }

    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = "";

        const selectedClass = classFilter ? classFilter.value : "";

        let filteredAbsen = absensi;

        if (role === "siswa") {
            const activeSiswaName = sessionStorage.getItem("userName");
            filteredAbsen = absensi.filter(a => a.nama === activeSiswaName);
        } else if (role === "ortu") {
            filteredAbsen = absensi.filter(a => a.nama === "Budi Santoso");
        } else {
            // Guru/Wali filter class
            filteredAbsen = absensi.filter(a => selectedClass === "" || a.kelas === selectedClass);
        }

        if (filteredAbsen.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Data absensi siswa kosong.</td></tr>`;
            return;
        }

        // Sort by date descending
        filteredAbsen.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

        filteredAbsen.forEach((a) => {
            const actualIdx = absensi.findIndex(orig => orig.nis === a.nis && orig.tanggal === a.tanggal);
            
            const actionsHTML = role === "guru" ? `
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-btn me-1" data-index="${actualIdx}"><i class="bi bi-pencil-square"></i> Edit</button>
                    <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${actualIdx}"><i class="bi bi-trash"></i> Hapus</button>
                </td>
            ` : `
                <td class="actions-column">
                    <span class="badge bg-light text-secondary border">Lihat Saja</span>
                </td>
            `;

            let statusBadge = "";
            switch (a.status) {
                case 'Hadir':
                    statusBadge = `<span class="badge bg-success badge-custom"><i class="bi bi-check-circle"></i> Hadir</span>`;
                    break;
                case 'Izin':
                    statusBadge = `<span class="badge bg-warning text-dark badge-custom"><i class="bi bi-info-circle"></i> Izin</span>`;
                    break;
                case 'Sakit':
                    statusBadge = `<span class="badge bg-info text-dark badge-custom"><i class="bi bi-shield-plus"></i> Sakit</span>`;
                    break;
                case 'Alpha':
                    statusBadge = `<span class="badge bg-danger badge-custom"><i class="bi bi-x-circle"></i> Alpha</span>`;
                    break;
            }

            tableBody.innerHTML += `
                <tr>
                    <td><strong>${a.nama}</strong> <small class="text-muted">(${a.nis})</small></td>
                    <td><span class="badge bg-light text-dark border">${a.kelas}</span></td>
                    <td>${a.tanggal}</td>
                    <td>${statusBadge}</td>
                    ${actionsHTML}
                </tr>
            `;
        });

        // Add Listeners
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                editIndex = parseInt(btn.dataset.index);
                const a = absensi[editIndex];
                
                document.getElementById("absen_siswa").value = `${a.nis}|${a.nama}|${a.kelas}`;
                document.getElementById("absen_siswa").disabled = true;
                document.getElementById("absen_tanggal").value = a.tanggal;
                document.getElementById("absen_status").value = a.status;

                modalTitle.innerText = "Edit Absensi Siswa";
                addEditModal.show();
            });
        });

        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                if (confirm("Apakah Anda yakin ingin menghapus data absensi ini?")) {
                    absensi.splice(idx, 1);
                    DB.set("absensi", absensi);
                    renderTable();
                    showToast("Data absensi berhasil dihapus", "danger");
                }
            });
        });
    }

    if (classFilter) classFilter.addEventListener("change", renderTable);

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            editIndex = -1;
            absensiForm.reset();
            document.getElementById("absen_siswa").disabled = false;
            document.getElementById("absen_tanggal").value = new Date().toISOString().split('T')[0];
            absensiForm.classList.remove("was-validated");
            modalTitle.innerText = "Input Absensi";
            populateModalSiswa();
            addEditModal.show();
        });
    }

    if (absensiForm) {
        absensiForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!absensiForm.checkValidity()) {
                absensiForm.classList.add("was-validated");
                return;
            }

            const studentVal = document.getElementById("absen_siswa").value.split("|");
            const nis = studentVal[0];
            const nama = studentVal[1];
            const kelas = studentVal[2];
            const tanggal = document.getElementById("absen_tanggal").value;
            const status = document.getElementById("absen_status").value;

            const newAbsen = { nis, nama, kelas, tanggal, status };

            if (editIndex === -1) {
                if (absensi.some(a => a.nis === nis && a.tanggal === tanggal)) {
                    alert("Absen siswa tersebut untuk tanggal yang sama sudah diinput!");
                    return;
                }
                absensi.push(newAbsen);
                showToast("Absensi berhasil disimpan");
            } else {
                absensi[editIndex] = newAbsen;
                showToast("Absensi berhasil diperbarui");
            }

            DB.set("absensi", absensi);
            addEditModal.hide();
            renderTable();
        });
    }

    populateFilters();
    renderTable();
}

// ------------------- LAPORAN LOGIC -------------------
function initLaporan() {
    const siswa = DB.get("siswa") || [];
    const guru = DB.get("guru") || [];
    const nilai = DB.get("nilai") || [];
    const absensi = DB.get("absensi") || [];
    const jadwal = DB.get("jadwal") || [];
    const mapel = DB.get("mapel") || [];

    // Populate report lists
    const tSiswa = document.getElementById("reportSiswaBody");
    const tGuru = document.getElementById("reportGuruBody");
    const tNilai = document.getElementById("reportNilaiBody");
    const tAbsen = document.getElementById("reportAbsensiBody");
    const tJadwal = document.getElementById("reportJadwalBody");
    const tMapel = document.getElementById("reportMapelBody");

    if (tSiswa) {
        tSiswa.innerHTML = siswa.map(s => `<tr><td>${s.nis}</td><td>${s.nama}</td><td>${s.gender}</td><td>${s.kelas}</td></tr>`).join("");
    }
    if (tGuru) {
        tGuru.innerHTML = guru.map(g => `<tr><td>${g.nip}</td><td>${g.nama}</td><td>${g.mapel}</td><td>${g.hp}</td></tr>`).join("");
    }
    if (tNilai) {
        tNilai.innerHTML = nilai.map(n => `<tr><td>${n.nama}</td><td>${n.mapel}</td><td>${n.akhir.toFixed(1)}</td><td>${n.status}</td></tr>`).join("");
    }
    if (tAbsen) {
        tAbsen.innerHTML = absensi.map(a => `<tr><td>${a.nama}</td><td>${a.tanggal}</td><td>${a.status}</td></tr>`).join("");
    }
    if (tJadwal) {
        tJadwal.innerHTML = jadwal.map(j => `<tr><td>${j.hari}</td><td>${j.mapel}</td><td>${j.guru}</td><td>${j.kelas}</td><td>${j.jam_mulai} - ${j.jam_selesai}</td></tr>`).join("");
    }
    if (tMapel) {
        tMapel.innerHTML = mapel.map(m => `<tr><td>${m.kode}</td><td>${m.nama}</td><td>${m.kkm}</td><td>${m.jam} jam</td></tr>`).join("");
    }

    // Print reports
    const printBtns = document.querySelectorAll(".btn-print-report");
    printBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            window.print();
        });
    });

    // PDF mock downloader
    const pdfBtns = document.querySelectorAll(".btn-pdf-report");
    const pdfModalEl = document.getElementById("pdfLoaderModal");
    const pdfModal = pdfModalEl ? new bootstrap.Modal(pdfModalEl) : null;

    pdfBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            if (pdfModal) {
                pdfModal.show();
                let progress = 0;
                const progressBar = document.getElementById("pdfProgressBar");
                
                const interval = setInterval(() => {
                    progress += 10;
                    if (progressBar) {
                        progressBar.style.width = progress + "%";
                        progressBar.setAttribute("aria-valuenow", progress);
                    }
                    
                    if (progress >= 100) {
                        clearInterval(interval);
                        setTimeout(() => {
                            pdfModal.hide();
                            showToast("PDF Laporan berhasil diunduh ke folder Downloads.");
                            progressBar.style.width = "0%";
                        }, 500);
                    }
                }, 200);
            }
        });
    });
}
