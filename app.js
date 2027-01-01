// ============================================================================
// İŞLETME AYARLARI (Paşa Oto Yıkama & Otopark - Cizre / Şırnak)
// ============================================================================
const ISLETME = {
  ad: "Paşa Oto Yıkama & Otopark",
  telefon: "905464272371",
  whatsapp: "905464272371",
  yolTarifiLinki: "https://www.google.com/maps/dir/?api=1&destination=37.322858,42.1830344",
  haritaSayfasiLinki: "https://www.google.com/maps/place/Pa%C5%9Fa+oto+y%C4%B1kama%26oto+park/@37.3228175,41.5239002,9z/data=!4m10!1m2!2m1!1sPa%C5%9Fa+Oto+Y%C4%B1kama+Otopark!3m6!1s0x4009654b3aeef6d3:0x1a6c82318034c4e5!8m2!3d37.322858!4d42.1830344!15sChlQYcWfYSBPdG8gWcSxa2FtYSBPdG9wYXJrkgEIY2FyX3dhc2jgAQA!16s%2Fg%2F11njqb4hvj?entry=ttu",
  instagram: "https://www.instagram.com/pasa_otoyikama73/"
};

// 0) #17 BİLDİRİM (TOAST — yumuşak giriş, hızlı çıkış)
const toastEl = document.querySelector("#toast-bildirim");
let toastZamanlayici = null;
function bildirimGoster(metin) {
  if (!toastEl) return;
  toastEl.textContent = metin;
  toastEl.setAttribute("aria-hidden", "false");
  toastEl.classList.add("gorunur");
  clearTimeout(toastZamanlayici);
  toastZamanlayici = setTimeout(() => {
    toastEl.classList.remove("gorunur");
    toastEl.setAttribute("aria-hidden", "true");
  }, 2400);
}

// 1) #51 GÜNDÜZ / GECE ANAHTARI (AKICI TEMA GEÇİŞİ)
const temaButonu = document.querySelector("#tema-btn");
function temaDurumunuGuncelle(koyuMu) {
  if (koyuMu) {
    document.documentElement.setAttribute("data-tema", "koyu");
  } else {
    document.documentElement.removeAttribute("data-tema");
  }
  if (temaButonu) {
    temaButonu.setAttribute("aria-checked", String(koyuMu));
    temaButonu.setAttribute(
      "aria-label",
      koyuMu ? "Aydınlık temaya geç" : "Karanlık temaya geç"
    );
  }
}

temaDurumunuGuncelle(document.documentElement.getAttribute("data-tema") === "koyu");

if (temaButonu) {
  temaButonu.addEventListener("click", () => {
    const simdiKoyu = document.documentElement.getAttribute("data-tema") !== "koyu";
    temaDurumunuGuncelle(simdiKoyu);
    try {
      localStorage.setItem("pasa-tema", simdiKoyu ? "koyu" : "acik");
    } catch {}
  });
}

const azHareketSorgu = window.matchMedia("(prefers-reduced-motion: reduce)");

function whatsappAc(url) {
  const pencere = window.open(url, "_blank");
  if (pencere) {
    pencere.opener = null;
  } else {
    window.location.href = url;
  }
}

// 2) #22 MÜREKKEP DALGASI (RIPPLE) — tek event delegation
document.addEventListener("pointerdown", (e) => {
  if (azHareketSorgu.matches) return;
  const btn = e.target.closest(".btn");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const boyut = Math.max(rect.width, rect.height);
  const dalga = document.createElement("span");
  dalga.className = "ripple-dalga";
  dalga.style.width = `${boyut}px`;
  dalga.style.height = `${boyut}px`;
  dalga.style.left = `${e.clientX - rect.left - boyut / 2}px`;
  dalga.style.top = `${e.clientY - rect.top - boyut / 2}px`;
  btn.appendChild(dalga);
  dalga.addEventListener("animationend", () => dalga.remove(), { once: true });
});

// 3) MOBİL MENÜ AÇMA / KAPAMA
const menuButonu = document.querySelector("#menu-btn");
const navLinkler = document.querySelector("#nav-linkler");

if (menuButonu && navLinkler) {
  menuButonu.addEventListener("click", () => {
    const acikMi = navLinkler.classList.toggle("acik");
    menuButonu.setAttribute("aria-expanded", String(acikMi));
  });

  navLinkler.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinkler.classList.remove("acik");
      menuButonu.setAttribute("aria-expanded", "false");
    });
  });
}

// 4) TELEFON, WHATSAPP VE HARİTA LİNKLERİNİ OTOMATİK DOLDURMA
document.querySelectorAll(".ara-link").forEach((link) => {
  link.href = `tel:+${ISLETME.telefon}`;
});

document.querySelectorAll(".whatsapp-genel").forEach((link) => {
  const hazirMesaj = encodeURIComponent(
    `Merhaba ${ISLETME.ad}, oto yıkama veya otopark randevusu hakkında bilgi almak istiyorum.`
  );
  link.href = `https://wa.me/${ISLETME.whatsapp}?text=${hazirMesaj}`;
});

const haritaLinki = document.querySelector("#harita-link");
if (haritaLinki) {
  haritaLinki.href = ISLETME.yolTarifiLinki;
}
document.querySelectorAll(".yol-tarifi-link").forEach((link) => {
  link.href = ISLETME.yolTarifiLinki;
});

const yorumlarHaritaLinki = document.querySelector("#yorumlar-harita-link");
if (yorumlarHaritaLinki) {
  yorumlarHaritaLinki.href = ISLETME.haritaSayfasiLinki;
}

document.querySelectorAll(".instagram-link").forEach((link) => {
  link.href = ISLETME.instagram;
});

// 5) PAKET RANDEVU BUTONLARI (data-paket OKUMA)
document.querySelectorAll(".paket-randevu-btn").forEach((buton) => {
  buton.addEventListener("click", () => {
    const paketAdi = buton.dataset.paket || "Oto Yıkama";
    const mesaj = encodeURIComponent(
      `Merhaba ${ISLETME.ad}, "${paketAdi}" hakkında fiyat ve randevu bilgisi almak istiyorum.`
    );
    bildirimGoster(`${paketAdi} için WhatsApp açılıyor...`);
    whatsappAc(`https://wa.me/${ISLETME.whatsapp}?text=${mesaj}`);
  });
});

// 6) HIZLI MESAJ FORMU (#10 Hata titremesi + #47 Uçan gönder)
const mesajFormu = document.querySelector("#mesaj-formu");
if (mesajFormu) {
  const adAlani = document.querySelector("#musteri-ad");
  const mesajAlani = document.querySelector("#musteri-mesaj");
  const mesajKapsayici = document.querySelector("#mesaj-alan-kapsayici");
  const mesajHata = document.querySelector("#mesaj-hata");
  const gonderBtn = document.querySelector("#gonder-btn");
  const gonderMetin = gonderBtn ? gonderBtn.querySelector(".gonder-metin") : null;
  let gonderTimer = null;

  if (mesajAlani && mesajKapsayici && mesajHata) {
    mesajAlani.addEventListener("input", () => {
      if (mesajAlani.value.trim()) {
        mesajKapsayici.classList.remove("hata-aktif");
        mesajHata.textContent = "";
      }
    });
  }

  mesajFormu.addEventListener("submit", (olay) => {
    olay.preventDefault();
    if (gonderBtn && gonderBtn.classList.contains("gonderildi")) return;

    const musteriAd = adAlani ? adAlani.value.trim().slice(0, 80) : "";
    const musteriMesaj = mesajAlani ? mesajAlani.value.trim().slice(0, 800) : "";

    if (!musteriMesaj) {
      if (mesajKapsayici && mesajHata) {
        mesajKapsayici.classList.add("hata-aktif");
        mesajHata.textContent = "Lütfen kısaca aracınızı veya isteğinizi yazın.";
        mesajKapsayici.classList.remove("hata-titre");
        void mesajKapsayici.offsetWidth;
        mesajKapsayici.classList.add("hata-titre");
      }
      if (mesajAlani) mesajAlani.focus();
      return;
    }

    const tamMesaj = musteriAd
      ? `Merhaba ${ISLETME.ad}, ben ${musteriAd}. ${musteriMesaj}`
      : `Merhaba ${ISLETME.ad}, ${musteriMesaj}`;

    if (gonderBtn && gonderMetin) {
      clearTimeout(gonderTimer);
      gonderBtn.classList.remove("gonderildi");
      void gonderBtn.offsetWidth;
      gonderBtn.classList.add("gonderildi");
      gonderMetin.textContent = "WhatsApp'a Aktarıldı!";
      gonderTimer = setTimeout(() => {
        gonderBtn.classList.remove("gonderildi");
        gonderMetin.textContent = "WhatsApp ile Gönder";
      }, 2200);
    }

    bildirimGoster("Mesajınız WhatsApp'a aktarılıyor...");
    whatsappAc(`https://wa.me/${ISLETME.whatsapp}?text=${encodeURIComponent(tamMesaj)}`);
  });
}

// 7) FOOTER YILINI OTOMATİK GÜNCELLEME
const yilAlani = document.querySelector("#yil");
if (yilAlani) {
  yilAlani.textContent = String(new Date().getFullYear());
}
