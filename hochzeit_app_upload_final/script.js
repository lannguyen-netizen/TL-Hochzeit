const SETTINGS = {
  photoUploadLink: "https://photos.google.com/",
  musicWishLink: "https://forms.google.com/",
  guestbookLink: "https://forms.google.com/"
};

const TEXT = {
  de: {
    welcome: n => n ? `Willkommen, liebe/r ${n}! ♥` : "Willkommen!",
    intro: "Schön, dass du heute mit uns feierst.",
    seatCaption: "Dein Platz",
    fallbackCaption: "Bitte fragt kurz am",
    fallbackSeat: "Empfang",
    photosTitle: "Fotos",
    photosText: "Hochlade deine schönsten Momente in unser gemeinsames Album.",
    musicTitle: "Musikwunsch",
    musicText: "Wähle deinen Lieblingssong für die Tanzfläche.",
    guestbookTitle: "Gästebuch",
    guestbookText: "Hinterlasse uns liebe Worte und Wünsche.",
    scheduleTitle: "Ablauf",
    scheduleText: "Alle Programmpunkte auf einen Blick.",
    menuTitle: "Menü & Getränke",
    menuText: "Buffet, Getränke und Informationen zum Abend.",
    infoTitle: "Infos & Service",
    infoText: "Location, Hotels, Taxi und mehr.",
    thanks: "Wir freuen uns, diesen besonderen Tag mit dir zu teilen!",
    navStart: "Start", navPhotos: "Fotos", navMusic: "Musik", navGuestbook: "Gästebuch", navMenu: "Menü", navMore: "Mehr",
    modalScheduleTitle: "Ablauf", modalMenuTitle: "Menü & Getränke", modalInfoTitle: "Infos & Service"
  },
  vi: {
    welcome: n => n ? `Chào mừng ${n}! ♥` : "Kính chào quý vị!",
    intro: "Rất vui vì bạn đã đến chung vui cùng chúng tôi.",
    seatCaption: "Chỗ ngồi của bạn",
    fallbackCaption: "Vui lòng hỏi tại",
    fallbackSeat: "Lễ tân",
    photosTitle: "Hình ảnh",
    photosText: "Chia sẻ những khoảnh khắc đẹp nhất vào album chung.",
    musicTitle: "Yêu cầu nhạc",
    musicText: "Gửi bài hát yêu thích của bạn cho tiệc tối.",
    guestbookTitle: "Lời chúc",
    guestbookText: "Gửi lời chúc thân thương đến cô dâu chú rể.",
    scheduleTitle: "Chương trình",
    scheduleText: "Xem lịch trình buổi lễ và buổi tiệc.",
    menuTitle: "Thực đơn",
    menuText: "Buffet, đồ uống và thông tin trong buổi tiệc.",
    infoTitle: "Thông tin",
    infoText: "Khách sạn, taxi, liên hệ và các thông tin khác.",
    thanks: "Cảm ơn bạn đã cùng chúng tôi chia sẻ ngày đặc biệt này!",
    navStart: "Bắt đầu", navPhotos: "Ảnh", navMusic: "Nhạc", navGuestbook: "Lời chúc", navMenu: "Menu", navMore: "Thêm",
    modalScheduleTitle: "Chương trình", modalMenuTitle: "Thực đơn & đồ uống", modalInfoTitle: "Thông tin"
  }
};

let guests = {};
let guest = null;
let lang = localStorage.getItem("weddingLang") || "de";

function setLinks() {
  [
    ["photoLink", SETTINGS.photoUploadLink],
    ["musicLink", SETTINGS.musicWishLink],
    ["guestbookLink", SETTINGS.guestbookLink],
    ["navPhotoLink", SETTINGS.photoUploadLink],
    ["navMusicLink", SETTINGS.musicWishLink],
    ["navGuestbookLink", SETTINGS.guestbookLink]
  ].forEach(([id, href]) => { const el = document.getElementById(id); if (el) el.href = href; });
}

function applyLang(next) {
  lang = next;
  localStorage.setItem("weddingLang", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  const t = TEXT[lang];

  document.getElementById("welcome").textContent = t.welcome(guest?.name || "");
  document.getElementById("intro").textContent = t.intro;
  document.getElementById("seatCaption").textContent = guest ? t.seatCaption : t.fallbackCaption;
  document.getElementById("seatValue").textContent = guest ? (lang === "vi" ? guest.table_vi : guest.table_de) : t.fallbackSeat;

  ["photosTitle","photosText","musicTitle","musicText","guestbookTitle","guestbookText","scheduleTitle","scheduleText","menuTitle","menuText","infoTitle","infoText","thanks","navStart","navPhotos","navMusic","navGuestbook","navMenu","navMore","modalScheduleTitle","modalMenuTitle","modalInfoTitle"]
    .forEach(id => { const el = document.getElementById(id); if (el && t[id]) el.textContent = t[id]; });
}

async function init() {
  setLinks();
  try { guests = await (await fetch("guests.json", {cache:"no-store"})).json(); } catch(e) { guests = {}; }
  guest = guests[new URLSearchParams(location.search).get("id")] || null;
  document.querySelectorAll(".lang").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  applyLang(lang);
}
init();
