// Menampilkan pesan selamat datang di Console Browser saat halaman dimuat
console.log("Website Profil Michael Ugrasena berhasil dimuat!");

// Alert Interaktif sederhana saat membuka halaman
window.onload = function() {
    alert("Selamat datang di Website Profil Michael Ugrasena (XI SOS-1)!");
};

// Fungsi Interaksi Mengubah Tema (Gelap/Terang)
function toggleTheme() {
    var element = document.body;
    element.classList.toggle("dark-mode");
    
    // Log aktivitas ke console
    console.log("Tema tampilan diubah.");
}