// ============================================================================
// İŞLETME AYARLARI (Paşa Oto Yıkama & Otopark - Cizre / Şırnak)
// Başka bir müşteri için site hazırlarken sadece buradaki bilgileri güncellemen yeterli.
// ============================================================================
const ISLETME = {
  ad: "Paşa Oto Yıkama & Otopark",
  // Telefon ve WhatsApp numarasını başında "+" olmadan yaz (Örnek: "905321234567")
  telefon: "905464272371",
  whatsapp: "905464272371",
  // Yol Tarifi butonu için doğrudan Google Haritalar rota linki
  yolTarifiLinki: "https://www.google.com/maps/dir/?api=1&destination=37.322858,42.1830344",
  // Tüm yorumları görmek için işletmenin Google Maps sayfası
  haritaSayfasiLinki: "https://www.google.com/maps/place/Pa%C5%9Fa+oto+y%C4%B1kama%26oto+park/@37.3228175,41.5239002,9z/data=!4m10!1m2!2m1!1sPa%C5%9Fa+Oto+Y%C4%B1kama+Otopark!3m6!1s0x4009654b3aeef6d3:0x1a6c82318034c4e5!8m2!3d37.322858!4d42.1830344!15sChlQYcWfYSBPdG8gWcSxa2FtYSBPdG9wYXJrkgEIY2FyX3dhc2jgAQA!16s%2Fg%2F11njqb4hvj?entry=ttu",
  instagram: "https://www.instagram.com/pasa_otoyikama73/"
};

// 1) MOBİL MENÜ AÇMA / KAPAMA
// document.querySelector: Sayfadan tek bir HTML elemanını id veya class ile seçer.
const menuButonu = document.querySelector("#menu-btn");
const navLinkler = document.querySelector("#nav-linkler");

if (menuButonu && navLinkler) {
  // addEventListener: Kullanıcı butona tıkladığında ("click") çalışacak kodu tanımlar.
  menuButonu.addEventListener("click", () => {
    const acikMi = navLinkler.classList.toggle("acik");
    menuButonu.setAttribute("aria-expanded", String(acikMi));
  });

  // Mobilde bir menü linkine tıklayınca menüyü otomatik kapat
  const menudekiLinkler = navLinkler.querySelectorAll("a");
  menudekiLinkler.forEach((link) => {
    link.addEventListener("click", () => {
      navLinkler.classList.remove("acik");
      menuButonu.setAttribute("aria-expanded", "false");
    });
  });
}

// 2) TELEFON, WHATSAPP VE HARİTA LİNKLERİNİ OTOMATİK DOLDURMA
// document.querySelectorAll: Aynı class'a sahip tüm elemanları bir liste olarak seçer.
const aramaLinkleri = document.querySelectorAll(".ara-link");
aramaLinkleri.forEach((link) => {
  link.href = `tel:+${ISLETME.telefon}`;
});

const genelWhatsappLinkleri = document.querySelectorAll(".whatsapp-genel");
genelWhatsappLinkleri.forEach((link) => {
  const hazirMesaj = encodeURIComponent(
    `Merhaba ${ISLETME.ad}, oto yıkama veya otopark randevusu hakkında bilgi almak istiyorum.`
  );
  link.href = `https://wa.me/${ISLETME.whatsapp}?text=${hazirMesaj}`;
});

const haritaLinki = document.querySelector("#harita-link");
if (haritaLinki) {
  haritaLinki.href = ISLETME.yolTarifiLinki;
}

const yorumlarHaritaLinki = document.querySelector("#yorumlar-harita-link");
if (yorumlarHaritaLinki) {
  yorumlarHaritaLinki.href = ISLETME.haritaSayfasiLinki;
}

const instagramLinkleri = document.querySelectorAll(".instagram-link");
instagramLinkleri.forEach((link) => {
  link.href = ISLETME.instagram;
});

// 3) PAKET RANDEVU BUTONLARI (data-paket OKUMA)
// dataset: HTML'deki data-* özelliklerini JavaScript'ten kolayca okumamızı sağlar.
const paketButonlari = document.querySelectorAll(".paket-randevu-btn");
paketButonlari.forEach((buton) => {
  buton.addEventListener("click", () => {
    const paketAdi = buton.dataset.paket || "Oto Yıkama";
    const mesaj = encodeURIComponent(
      `Merhaba ${ISLETME.ad}, "${paketAdi}" hakkında fiyat ve randevu bilgisi almak istiyorum.`
    );
    const whatsappAdresi = `https://wa.me/${ISLETME.whatsapp}?text=${mesaj}`;
    window.open(whatsappAdresi, "_blank", "noopener,noreferrer");
  });
});

// 4) HIZLI MESAJ FORMUNU WHATSAPP'A BAĞLAMA
const mesajFormu = document.querySelector("#mesaj-formu");
if (mesajFormu) {
  mesajFormu.addEventListener("submit", (olay) => {
    // preventDefault(): Form gönderilince sayfanın yenilenmesini engeller.
    olay.preventDefault();

    const adAlani = document.querySelector("#musteri-ad");
    const mesajAlani = document.querySelector("#musteri-mesaj");

    const musteriAd = adAlani ? adAlani.value.trim() : "";
    const musteriMesaj = mesajAlani ? mesajAlani.value.trim() : "";

    if (!musteriMesaj) return;

    const tamMesaj = musteriAd
      ? `Merhaba ${ISLETME.ad}, ben ${musteriAd}. ${musteriMesaj}`
      : `Merhaba ${ISLETME.ad}, ${musteriMesaj}`;

    const whatsappAdresi = `https://wa.me/${ISLETME.whatsapp}?text=${encodeURIComponent(tamMesaj)}`;
    window.open(whatsappAdresi, "_blank", "noopener,noreferrer");
  });
}

// 5) FOOTER YILINI OTOMATİK GÜNCELLEME
const yilAlani = document.querySelector("#yil");
if (yilAlani) {
  yilAlani.textContent = String(new Date().getFullYear());
}
