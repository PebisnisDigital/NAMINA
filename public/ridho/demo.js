

        /* =====================================
           1. NAMA TAMU DARI URL
           ===================================== */

        /*
           Contoh link:

           index.html?to=Ruchi

           Nama Ruchi akan otomatis ditampilkan
           di cover undangan.
        */

        const parameterURL = new URLSearchParams(
            window.location.search
        );

        let namaTamu = parameterURL.get("to");

        if (namaTamu) {

            namaTamu = namaTamu.replace(/\+/g, " ");

            // URLSearchParams already decodes query values.

        } else {

            namaTamu = "Tamu Undangan";

        }

        document.getElementById("namaTamuCover").innerText =
            namaTamu;

        document.getElementById("nama").value =
            namaTamu;


        /* =====================================
           2. BUKA UNDANGAN
           ===================================== */

        function bukaUndangan() {

            // Memulai musik setelah pengguna menekan tombol
            const musik = document.getElementById(
                "backgroundMusic"
            );

            musik.play().catch(function(error) {

                console.log("Musik belum dapat dimainkan.");

            });

            // Pindah ke section depan
            document.getElementById("depan").scrollIntoView({
                behavior: "smooth"
            });

        }


        /* =====================================
           3. MUSIK PLAY / PAUSE
           ===================================== */

        function toggleMusic() {

            const musik = document.getElementById(
                "backgroundMusic"
            );

            const tombol = document.getElementById(
                "musicButton"
            );

            if (musik.paused) {

                musik.play();

                tombol.innerHTML = "🔊";

            } else {

                musik.pause();

                tombol.innerHTML = "🔇";

            }

        }


        /* =====================================
           4. NAVIGASI ANTAR SECTION
           ===================================== */

        const semuaHalaman = document.querySelectorAll(
            ".page"
        );

        let halamanAktif = 0;


        // Tombol halaman berikutnya
        function halamanBerikutnya() {

            if (halamanAktif < semuaHalaman.length - 1) {

                halamanAktif++;

                semuaHalaman[halamanAktif].scrollIntoView({
                    behavior: "smooth"
                });

            }

        }


        // Tombol halaman sebelumnya
        function halamanSebelumnya() {

            if (halamanAktif > 0) {

                halamanAktif--;

                semuaHalaman[halamanAktif].scrollIntoView({
                    behavior: "smooth"
                });

            }

        }


        // Mendeteksi section yang sedang terlihat
        const observer = new IntersectionObserver(

            function(entries) {

                entries.forEach(function(entry) {

                    if (entry.isIntersecting) {

                        halamanAktif = Array.from(
                            semuaHalaman
                        ).indexOf(entry.target);

                    }

                });

            },

            {
                threshold: 0.5
            }

        );


        semuaHalaman.forEach(function(halaman) {

            observer.observe(halaman);

        });


        /* =====================================
           5. COUNTDOWN
           ===================================== */

        /*
           GANTI TANGGAL ACARA DI SINI

           Format:
           Tahun-Bulan-Tanggal Jam:Menit:Detik

           Contoh:
           25 Desember 2026 pukul 09.00
        */

        const tanggalAcara = new Date(
            "2026-12-27T10:00:00+07:00"
        ).getTime();


        function updateCountdown() {

            const sekarang = new Date().getTime();

            const selisih = tanggalAcara - sekarang;


            if (selisih <= 0) {

                document.getElementById("hari").innerHTML = "00";

                document.getElementById("jam").innerHTML = "00";

                document.getElementById("menit").innerHTML = "00";

                document.getElementById("detik").innerHTML = "00";

                return;

            }


            const hari = Math.floor(
                selisih / (1000 * 60 * 60 * 24)
            );


            const jam = Math.floor(
                (selisih % (1000 * 60 * 60 * 24)) /
                (1000 * 60 * 60)
            );


            const menit = Math.floor(
                (selisih % (1000 * 60 * 60)) /
                (1000 * 60)
            );


            const detik = Math.floor(
                (selisih % (1000 * 60)) /
                1000
            );

              
            document.getElementById("hari").innerHTML = hari;

            document.getElementById("jam").innerHTML = jam;

            document.getElementById("menit").innerHTML = menit;

            document.getElementById("detik").innerHTML = detik;

        }


        // Countdown diperbarui setiap 1 detik
        setInterval(updateCountdown, 1000);

        // Jalankan langsung saat halaman dibuka
        updateCountdown();


        /* =====================================
           6. COPY NOMOR REKENING dan kirim kado
           ===================================== */

        /*
           GANTI NOMOR REKENING DI SINI
        */

        function copyRekening() {

            const nomorRekening = "7117595271";

            navigator.clipboard.writeText(
                nomorRekening
            ).then(function() {

                alert("Nomor rekening berhasil disalin!");

            }).catch(function() {

                alert("Tidak dapat menyalin nomor rekening.");

            });
/*
           ALAMAT KIRIM KADO DI SINI
        */

        function kirimkado() {
    const alamatKirimKado = "https://share.google/p8wejxzJbcmlNxsN0";

    window.open(alamatKirimKado, "_blank");
}
        }
      
        /* =====================================
           7. RSVP
           ===================================== */

        /*
           GANTI LINK GOOGLE APPS SCRIPT DI SINI

           Setelah Google Apps Script dipublikasikan
           sebagai Web App, masukkan URL-nya di bawah.
        */

      const formRSVP = document.getElementById("rsvpForm");
const entries = [];
function renderDemo() {
  const present = entries.filter(x => x.kehadiran === "Hadir").reduce((n,x)=>n+x.jumlah,0);
  const absent = entries.filter(x => x.kehadiran === "Tidak Hadir").reduce((n,x)=>n+x.jumlah,0);
  document.getElementById("stat-hadir").textContent = present;
  document.getElementById("stat-tidak-hadir").textContent = absent;
  document.getElementById("stat-total").textContent = present;
  const list = document.getElementById("daftar-ucapan");
  list.replaceChildren();
  const messages = entries.filter(x=>x.pesan.trim()).slice(-3).reverse();
  if (!messages.length) { list.textContent = "Belum ada ucapan demo."; }
  messages.forEach(x=>{
    const card = document.createElement("div"); card.className="ucapan-card";
    const name = document.createElement("div"); name.className="ucapan-nama"; name.textContent=x.nama;
    const message = document.createElement("div"); message.className="ucapan-pesan"; message.textContent=x.pesan;
    card.append(name,message); list.append(card);
  });
}
formRSVP.addEventListener("submit", event=>{
  event.preventDefault();
  entries.push({nama:document.getElementById("nama").value, kehadiran:document.getElementById("kehadiran").value, jumlah:Number(document.getElementById("jumlah").value)||1, pesan:document.getElementById("pesan").value});
  document.getElementById("rsvpStatus").textContent="RSVP demo berhasil. Data tidak dikirim ke server.";
  formRSVP.reset(); renderDemo();
});
renderDemo();

const ridhoActions={toggleMusic,bukaUndangan,copyRekening,halamanSebelumnya,halamanBerikutnya};
document.querySelectorAll('[data-ridho-action]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();ridhoActions[el.dataset.ridhoAction]?.();}));
