/*
  PENGATURAN HALAMAN
  Isi nilai di bawah ini setelah nama aplikasi dan file APK siap.
  Untuk Google Drive, gunakan link berbagi file yang aksesnya "Siapa saja yang memiliki link".
*/
const APP_CONFIG = {
  appName: "Nama Aplikasi",
  brandName: "APP DOWNLOAD",
  description: "Deskripsi aplikasi penelitian",
  version: "1.0.0",
  fileSize: "15 MB",
  googleDriveUrl: "https://drive.google.com/drive/folders/16-Qp5C00n-46HxkkkM7KCqdwpWKglVKg?usp=share_link",
  contactLabel: "Hubungi peneliti",
  contactUrl: ""
};

document.title = `Unduh ${APP_CONFIG.appName}`;
document.getElementById("brand-name").textContent = APP_CONFIG.brandName;
document.getElementById("app-name").textContent = APP_CONFIG.appName;
document.getElementById("app-description").textContent = APP_CONFIG.description;
document.getElementById("file-meta").textContent =
  `Android APK · Versi ${APP_CONFIG.version}` +
  (APP_CONFIG.fileSize && APP_CONFIG.fileSize !== "Belum ditentukan" ? ` · ${APP_CONFIG.fileSize}` : "");
document.getElementById("footer-text").textContent = APP_CONFIG.footerText;
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("app-icon").src = APP_CONFIG.iconPath;

const downloadButton = document.getElementById("download-button");
const downloadNote = document.getElementById("download-note");

if (APP_CONFIG.googleDriveUrl.trim()) {
  downloadButton.href = APP_CONFIG.googleDriveUrl.trim();
  downloadButton.target = "_blank";
} else {
  downloadButton.href = "#";
  downloadButton.addEventListener("click", (event) => {
    event.preventDefault();
    downloadNote.textContent = "Link unduhan belum tersedia. Silakan hubungi peneliti.";
  });
}

if (APP_CONFIG.contactUrl.trim()) {
  const contactLink = document.getElementById("contact-link");
  contactLink.href = APP_CONFIG.contactUrl.trim();
  contactLink.textContent = APP_CONFIG.contactLabel;
  contactLink.hidden = false;
  contactLink.target = "_blank";
  contactLink.rel = "noopener";
}
