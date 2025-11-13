document.getElementById("motivasiBtn").addEventListener("click", function() {
    const pesanList = [
        "💧 Minum air putih adalah investasi untuk tubuhmu!",
        "🌞 Awali hari dengan sarapan sehat dan senyuman!",
        "🏃‍♀️ Bergeraklah setiap hari agar tubuh tetap bugar!",
        "💚 Sehat itu sederhana, asal kamu mau rutin menjaganya!",
        "🌿 Istirahat cukup, makan bergizi, dan banyak bersyukur!"
    ];

    const pesanAcak = pesanList[Math.floor(Math.random() * pesanList.length)];
    const pesan = document.getElementById("pesanMotivasi");
    pesan.textContent = pesanAcak;

    pesan.style.opacity = 0;
    setTimeout(() => {
        pesan.style.opacity = 1;
    }, 100);
});