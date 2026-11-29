
/* ==========================================
   SMART QR CODE GENERATOR
   Created by Bidyut Kalita
   BIDYUTSCREATIONS
========================================== */

"use strict";

// ==========================================
// 1. ELEMENT REFERENCES
// ==========================================

const languageSelect = document.getElementById("languageSelect");
const qrType = document.getElementById("qrType");
const dynamicFields = document.getElementById("dynamicFields");

const qrColor = document.getElementById("qrColor");
const bgColor = document.getElementById("bgColor");
const dotStyle = document.getElementById("dotStyle");
const logoInput = document.getElementById("logoInput");

const generateBtn = document.getElementById("generateBtn");
const downloadPngBtn = document.getElementById("downloadPngBtn");
const downloadSvgBtn = document.getElementById("downloadSvgBtn");
const printBtn = document.getElementById("printBtn");

const qrPreview = document.getElementById("qrPreview");
const statusMessage = document.getElementById("statusMessage");
const currentYear = document.getElementById("currentYear");


// ==========================================
// 2. APPLICATION STATE
// ==========================================

let currentLanguage = "en";
let qrCode = null;
let uploadedLogo = null;
let lastQrData = "";
let qrGenerated = false;

const LANGUAGE_STORAGE_KEY =
  "bidyutscreations_qr_language";


// ==========================================
// 3. TRANSLATIONS
// ==========================================

const translations = {

  en: {
    appTitle: "Smart QR Code Generator",
    appSubtitle: "Create and customize QR codes easily",
    welcomeTitle: "Create Your QR Code",
    welcomeText: "Choose a QR code type, enter your information and generate your code.",
    detailsTitle: "QR Code Details",
    qrType: "QR Code Type",
    website: "Website URL",
    text: "Plain Text",
    wifi: "Wi-Fi",
    phone: "Phone Number",
    email: "Email",
    contact: "Contact Card",
    whatsapp: "WhatsApp",
    designTitle: "Customize Your QR Code",
    qrColor: "QR Code Colour",
    bgColor: "Background Colour",
    dotStyle: "QR Pattern Style",
    square: "Square",
    dots: "Dots",
    rounded: "Rounded",
    classy: "Classy",
    addLogo: "Add Centre Logo (Optional)",
    generate: "Generate QR Code",
    previewTitle: "QR Code Preview",
    previewPlaceholder: "Your QR code will appear here",
    downloadPng: "Download PNG",
    downloadSvg: "Download SVG",
    print: "Print QR Code",
    previewNote: "Scan your QR code using a smartphone camera to test it.",
    howTitle: "How to Use",
    how1: "Select the type of QR code you want.",
    how2: "Enter the required information.",
    how3: "Customize the colour and design.",
    how4: "Click Generate QR Code.",
    how5: "Download or print your QR code.",
    footerText: "Create • Inspire • Grow",

    urlLabel: "Enter Website URL",
    urlPlaceholder: "https://example.com",
    textLabel: "Enter Your Text",
    textPlaceholder: "Write your message here",
    wifiName: "Wi-Fi Network Name",
    wifiPassword: "Wi-Fi Password",
    wifiSecurity: "Security Type",
    wifiNone: "No Password",
    wifiWpa: "WPA/WPA2",
    wifiWep: "WEP",
    phoneLabel: "Enter Phone Number",
    emailAddress: "Email Address",
    emailSubject: "Email Subject",
    emailBody: "Email Message",
    contactName: "Full Name",
    contactPhone: "Phone Number",
    contactEmail: "Email Address",
    contactCompany: "Company (Optional)",
    whatsappLabel: "WhatsApp Number",
    whatsappMessage: "Pre-filled Message (Optional)",
    countryCodeHint: "Include country code, without + sign.",
    required: "Please fill in all required fields.",
    invalidUrl: "Please enter a valid website URL.",
    invalidEmail: "Please enter a valid email address.",
    invalidPhone: "Please enter a valid phone number.",
    success: "QR code generated successfully!",
    generateFirst: "Please generate a QR code first.",
    logoError: "Please select a valid PNG, JPG or WebP image.",
    logoSizeError: "Logo must be smaller than 2 MB.",
    importError: "Unable to generate the QR code. Please check your information.",
    printTitle: "Smart QR Code",
    printHint: "Scan this QR code using your smartphone.",
    wifiWarning: "Wi-Fi QR codes contain your password. Share them carefully.",
    logoHint: "A logo may reduce scan reliability. Test your QR code after adding one.",
    copyright: "Created by Bidyut Kalita"
  },

  as: {
    appTitle: "স্মাৰ্ট QR ক'ড জেনেৰেটৰ",
    appSubtitle: "সহজে QR ক'ড তৈয়াৰ আৰু সজাওক",
    welcomeTitle: "আপোনাৰ QR ক'ড তৈয়াৰ কৰক",
    welcomeText: "QR ক'ডৰ প্ৰকাৰ বাছনি কৰক, তথ্য দিয়ক আৰু QR ক'ড তৈয়াৰ কৰক।",
    detailsTitle: "QR ক'ডৰ তথ্য",
    qrType: "QR ক'ডৰ প্ৰকাৰ",
    website: "ৱেবছাইটৰ URL",
    text: "সাধাৰণ লিখনী",
    wifi: "Wi-Fi",
    phone: "ফোন নম্বৰ",
    email: "ইমেইল",
    contact: "যোগাযোগ কাৰ্ড",
    whatsapp: "WhatsApp",
    designTitle: "QR ক'ড সজাওক",
    qrColor: "QR ক'ডৰ ৰং",
    bgColor: "পৃষ্ঠভূমিৰ ৰং",
    dotStyle: "QR পেটাৰ্ণৰ শৈলী",
    square: "বৰ্গাকাৰ",
    dots: "বিন্দু",
    rounded: "ঘূৰণীয়া",
    classy: "আকৰ্ষণীয়",
    addLogo: "মাজত ল'গ' যোগ কৰক (ঐচ্ছিক)",
    generate: "QR ক'ড তৈয়াৰ কৰক",
    previewTitle: "QR ক'ডৰ পূৰ্বদৰ্শন",
    previewPlaceholder: "আপোনাৰ QR ক'ড ইয়াত দেখা যাব",
    downloadPng: "PNG ডাউনলোড",
    downloadSvg: "SVG ডাউনলোড",
    print: "QR ক'ড প্ৰিণ্ট কৰক",
    previewNote: "স্মাৰ্টফোনৰ কেমেৰাৰে স্কেন কৰি QR ক'ড পৰীক্ষা কৰক।",
    howTitle: "ব্যৱহাৰৰ নিয়ম",
    how1: "আপুনি বিচৰা QR ক'ডৰ প্ৰকাৰ বাছনি কৰক।",
    how2: "প্ৰয়োজনীয় তথ্য প্ৰৱেশ কৰক।",
    how3: "ৰং আৰু ডিজাইন সজাওক।",
    how4: "QR ক'ড তৈয়াৰ কৰক বুটামত ক্লিক কৰক।",
    how5: "QR ক'ড ডাউনলোড বা প্ৰিণ্ট কৰক।",
    footerText: "সৃষ্টি কৰক • অনুপ্ৰাণিত কৰক • আগবাঢ়ক",

    urlLabel: "ৱেবছাইটৰ URL দিয়ক",
    urlPlaceholder: "https://example.com",
    textLabel: "আপোনাৰ লিখনী দিয়ক",
    textPlaceholder: "ইয়াত আপোনাৰ বাৰ্তা লিখক",
    wifiName: "Wi-Fi নেটৱৰ্কৰ নাম",
    wifiPassword: "Wi-Fi পাছৱৰ্ড",
    wifiSecurity: "সুৰক্ষাৰ প্ৰকাৰ",
    wifiNone: "পাছৱৰ্ড নাই",
    wifiWpa: "WPA/WPA2",
    wifiWep: "WEP",
    phoneLabel: "ফোন নম্বৰ দিয়ক",
    emailAddress: "ইমেইল ঠিকনা",
    emailSubject: "ইমেইলৰ বিষয়",
    emailBody: "ইমেইলৰ বাৰ্তা",
    contactName: "সম্পূৰ্ণ নাম",
    contactPhone: "ফোন নম্বৰ",
    contactEmail: "ইমেইল ঠিকনা",
    contactCompany: "প্ৰতিষ্ঠান (ঐচ্ছিক)",
    whatsappLabel: "WhatsApp নম্বৰ",
    whatsappMessage: "পূৰ্বনিৰ্ধাৰিত বাৰ্তা (ঐচ্ছিক)",
    countryCodeHint: "+ চিহ্ন অবিহনে দেশৰ ক'ডসহ নম্বৰ দিয়ক।",
    required: "অনুগ্ৰহ কৰি সকলো প্ৰয়োজনীয় তথ্য পূৰণ কৰক।",
    invalidUrl: "অনুগ্ৰহ কৰি সঠিক ৱেবছাইট URL দিয়ক।",
    invalidEmail: "অনুগ্ৰহ কৰি সঠিক ইমেইল ঠিকনা দিয়ক।",
    invalidPhone: "অনুগ্ৰহ কৰি সঠিক ফোন নম্বৰ দিয়ক।",
    success: "QR ক'ড সফলভাৱে তৈয়াৰ কৰা হ'ল!",
    generateFirst: "প্ৰথমে এটা QR ক'ড তৈয়াৰ কৰক।",
    logoError: "সঠিক PNG, JPG বা WebP ছবি বাছনি কৰক।",
    logoSizeError: "ল'গ'ৰ আকাৰ 2 MB-তকৈ কম হ'ব লাগিব।",
    importError: "QR ক'ড তৈয়াৰ কৰিব পৰা নগ'ল। তথ্য পৰীক্ষা কৰক।",
    printTitle: "স্মাৰ্ট QR ক'ড",
    printHint: "স্মাৰ্টফোনেৰে এই QR ক'ড স্কেন কৰক।",
    wifiWarning: "Wi-Fi QR ক'ডত পাছৱৰ্ড থাকে। সাৱধানে শ্বেয়াৰ কৰক।",
    logoHint: "ল'গ' যোগ কৰিলে স্কেন কৰাত অসুবিধা হ'ব পাৰে। পৰীক্ষা কৰি লওক।",
    copyright: "নিৰ্মাতা: বিদ্যুৎ কলিতা"
  },

  hi: {
    appTitle: "स्मार्ट QR कोड जनरेटर",
    appSubtitle: "आसानी से QR कोड बनाएं और कस्टमाइज़ करें",
    welcomeTitle: "अपना QR कोड बनाएं",
    welcomeText: "QR कोड का प्रकार चुनें, जानकारी दर्ज करें और अपना कोड बनाएं।",
    detailsTitle: "QR कोड विवरण",
    qrType: "QR कोड का प्रकार",
    website: "वेबसाइट URL",
    text: "साधारण टेक्स्ट",
    wifi: "Wi-Fi",
    phone: "फोन नंबर",
    email: "ईमेल",
    contact: "संपर्क कार्ड",
    whatsapp: "WhatsApp",
    designTitle: "अपने QR कोड को कस्टमाइज़ करें",
    qrColor: "QR कोड का रंग",
    bgColor: "बैकग्राउंड का रंग",
    dotStyle: "QR पैटर्न शैली",
    square: "चौकोर",
    dots: "डॉट्स",
    rounded: "गोलाकार",
    classy: "क्लासी",
    addLogo: "बीच में लोगो जोड़ें (वैकल्पिक)",
    generate: "QR कोड बनाएं",
    previewTitle: "QR कोड पूर्वावलोकन",
    previewPlaceholder: "आपका QR कोड यहां दिखाई देगा",
    downloadPng: "PNG डाउनलोड करें",
    downloadSvg: "SVG डाउनलोड करें",
    print: "QR कोड प्रिंट करें",
    previewNote: "स्मार्टफोन कैमरे से स्कैन करके QR कोड जांचें।",
    howTitle: "उपयोग कैसे करें",
    how1: "अपनी पसंद का QR कोड प्रकार चुनें।",
    how2: "आवश्यक जानकारी दर्ज करें।",
    how3: "रंग और डिज़ाइन कस्टमाइज़ करें।",
    how4: "QR कोड बनाएं बटन पर क्लिक करें।",
    how5: "QR कोड डाउनलोड या प्रिंट करें।",
    footerText: "बनाएं • प्रेरित करें • आगे बढ़ें",

    urlLabel: "वेबसाइट URL दर्ज करें",
    urlPlaceholder: "https://example.com",
    textLabel: "अपना टेक्स्ट दर्ज करें",
    textPlaceholder: "यहां अपना संदेश लिखें",
    wifiName: "Wi-Fi नेटवर्क का नाम",
    wifiPassword: "Wi-Fi पासवर्ड",
    wifiSecurity: "सुरक्षा का प्रकार",
    wifiNone: "पासवर्ड नहीं",
    wifiWpa: "WPA/WPA2",
    wifiWep: "WEP",
    phoneLabel: "फोन नंबर दर्ज करें",
    emailAddress: "ईमेल पता",
    emailSubject: "ईमेल विषय",
    emailBody: "ईमेल संदेश",
    contactName: "पूरा नाम",
    contactPhone: "फोन नंबर",
    contactEmail: "ईमेल पता",
    contactCompany: "कंपनी (वैकल्पिक)",
    whatsappLabel: "WhatsApp नंबर",
    whatsappMessage: "पहले से भरा संदेश (वैकल्पिक)",
    countryCodeHint: "+ चिह्न के बिना देश कोड सहित नंबर दर्ज करें।",
    required: "कृपया सभी आवश्यक जानकारी भरें।",
    invalidUrl: "कृपया सही वेबसाइट URL दर्ज करें।",
    invalidEmail: "कृपया सही ईमेल पता दर्ज करें।",
    invalidPhone: "कृपया सही फोन नंबर दर्ज करें।",
    success: "QR कोड सफलतापूर्वक बन गया!",
    generateFirst: "कृपया पहले QR कोड बनाएं।",
    logoError: "कृपया सही PNG, JPG या WebP तस्वीर चुनें।",
    logoSizeError: "लोगो का आकार 2 MB से कम होना चाहिए।",
    importError: "QR कोड नहीं बन पाया। कृपया जानकारी जांचें।",
    printTitle: "स्मार्ट QR कोड",
    printHint: "इस QR कोड को अपने स्मार्टफोन से स्कैन करें।",
    wifiWarning: "Wi-Fi QR कोड में आपका पासवर्ड होता है। इसे सावधानी से साझा करें।",
    logoHint: "लोगो जोड़ने से स्कैन करने में समस्या हो सकती है। QR कोड जांचें।",
    copyright: "निर्माता: बिद्युत कलिता"
  }

};


// ==========================================
// 4. TRANSLATION HELPER
// ==========================================

function t(key) {
  return translations[currentLanguage][key] ||
         translations.en[key] ||
         key;
}


// ==========================================
// 5. UPDATE INTERFACE LANGUAGE
// ==========================================

function updateInterfaceLanguage() {

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.getAttribute("data-i18n");

    if (translations[currentLanguage][key]) {
      element.textContent = t(key);
    }

  });

  languageSelect.value = currentLanguage;

  updateDynamicFields();

  if (qrGenerated) {
    showStatus(t("success"), false);
  } else {
    clearStatus();
  }

  localStorage.setItem(
    LANGUAGE_STORAGE_KEY,
    currentLanguage
  );

}


// ==========================================
// 6. LANGUAGE SELECTION
// ==========================================

function changeLanguage() {

  currentLanguage = languageSelect.value;

  updateInterfaceLanguage();

}


// ==========================================
// 7. FIELD CREATION HELPERS
// ==========================================

function createInput(id, label, placeholder, type = "text") {

  return `
    <div class="dynamic-field">

      <label for="${id}">${t(label)}</label>

      <input
        type="${type}"
        id="${id}"
        placeholder="${t(placeholder)}"
      >

    </div>
  `;

}


function createTextarea(id, label, placeholder) {

  return `
    <div class="dynamic-field">

      <label for="${id}">${t(label)}</label>

      <textarea
        id="${id}"
        placeholder="${t(placeholder)}"
      ></textarea>

    </div>
  `;

}


// ==========================================
// 8. DYNAMIC FORM FIELDS
// ==========================================

function updateDynamicFields() {

  const type = qrType.value;

  let html = "";

  switch (type) {

    case "url":

      html += createInput(
        "urlInput",
        "urlLabel",
        "urlPlaceholder",
        "url"
      );

      break;


    case "text":

      html += createTextarea(
        "textInput",
        "textLabel",
        "textPlaceholder"
      );

      break;


    case "wifi":

      html += createInput(
        "wifiName",
        "wifiName",
        "wifiName"
      );

      html += createInput(
        "wifiPassword",
        "wifiPassword",
        "wifiPassword",
        "text"
      );

      html += `
        <div class="dynamic-field">

          <label for="wifiSecurity">
            ${t("wifiSecurity")}
          </label>

          <select id="wifiSecurity">

            <option value="WPA">
              ${t("wifiWpa")}
            </option>

            <option value="WEP">
              ${t("wifiWep")}
            </option>

            <option value="nopass">
              ${t("wifiNone")}
            </option>

          </select>

        </div>
      `;

      break;


    case "phone":

      html += createInput(
        "phoneInput",
        "phoneLabel",
        "phoneLabel",
        "tel"
      );

      break;


    case "email":

      html += createInput(
        "emailInput",
        "emailAddress",
        "emailAddress",
        "email"
      );

      html += createInput(
        "emailSubject",
        "emailSubject",
        "emailSubject"
      );

      html += createTextarea(
        "emailBody",
        "emailBody",
        "emailBody"
      );

      break;


    case "contact":

      html += createInput(
        "contactName",
        "contactName",
        "contactName"
      );

      html += createInput(
        "contactPhone",
        "contactPhone",
        "contactPhone",
        "tel"
      );

      html += createInput(
        "contactEmail",
        "contactEmail",
        "contactEmail",
        "email"
      );

      html += createInput(
        "contactCompany",
        "contactCompany",
        "contactCompany"
      );

      break;


    case "whatsapp":

      html += createInput(
        "whatsappNumber",
        "whatsappLabel",
        "whatsappLabel",
        "tel"
      );

      html += `
        <p class="small-note">
          ${t("countryCodeHint")}
        </p>
      `;

      html += createTextarea(
        "whatsappMessage",
        "whatsappMessage",
        "whatsappMessage"
      );

      break;

  }

  dynamicFields.innerHTML = html;

}


// ==========================================
// 9. STATUS MESSAGE
// ==========================================

function showStatus(message, isError = false) {

  statusMessage.textContent = message;

  statusMessage.classList.toggle(
    "error",
    isError
  );

}


function clearStatus() {

  statusMessage.textContent = "";

  statusMessage.classList.remove("error");

}


// ==========================================
// 10. INPUT HELPERS
// ==========================================

function getValue(id) {

  const element = document.getElementById(id);

  return element ? element.value.trim() : "";

}


function isValidEmail(email) {

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}


function cleanPhone(phone) {

  return phone.replace(/[\s\-().]/g, "");

}


function isValidPhone(phone) {

  const cleaned = cleanPhone(phone);

  return /^\+?[0-9]{7,15}$/.test(cleaned);

}


function escapeWifi(value) {

  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/:/g, "\\:")
    .replace(/"/g, '\\"');

}


function escapeVCard(value) {

  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");

}


// ==========================================
// 11. GET QR CONTENT
// ==========================================

function getQrContent() {

  const type = qrType.value;

  let data = "";

  switch (type) {

    // WEBSITE

    case "url": {

      const url = getValue("urlInput");

      if (!url) {
        throw new Error(t("required"));
      }

      let parsedUrl;

      try {

        parsedUrl = new URL(url);

      } catch {

        throw new Error(t("invalidUrl"));

      }

      if (
        parsedUrl.protocol !== "http:" &&
        parsedUrl.protocol !== "https:"
      ) {
        throw new Error(t("invalidUrl"));
      }

      data = parsedUrl.href;

      break;

    }


    // TEXT

    case "text": {

      data = getValue("textInput");

      if (!data) {
        throw new Error(t("required"));
      }

      break;

    }


    // WIFI

    case "wifi": {

      const name = getValue("wifiName");
      const password = getValue("wifiPassword");
      const security = getValue("wifiSecurity");

      if (!name) {
        throw new Error(t("required"));
      }

      if (security !== "nopass" && !password) {
        throw new Error(t("required"));
      }

      data =
        "WIFI:T:" + security +
        ";S:" + escapeWifi(name) +
        ";";

      if (security !== "nopass") {

        data += "P:" + escapeWifi(password) + ";";

      }

      data += ";";

      break;

    }


    // PHONE

    case "phone": {

      const phone = getValue("phoneInput");

      if (!isValidPhone(phone)) {
        throw new Error(t("invalidPhone"));
      }

      data = "tel:" + cleanPhone(phone);

      break;

    }


    // EMAIL

    case "email": {

      const email = getValue("emailInput");
      const subject = getValue("emailSubject");
      const body = getValue("emailBody");

      if (!isValidEmail(email)) {
        throw new Error(t("invalidEmail"));
      }

      data =
        "mailto:" + email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      break;

    }


    // CONTACT CARD

    case "contact": {

      const name = getValue("contactName");
      const phone = getValue("contactPhone");
      const email = getValue("contactEmail");
      const company = getValue("contactCompany");

      if (!name || !phone) {
        throw new Error(t("required"));
      }

      if (!isValidPhone(phone)) {
        throw new Error(t("invalidPhone"));
      }

      if (email && !isValidEmail(email)) {
        throw new Error(t("invalidEmail"));
      }

      const safeName = escapeVCard(name);
      const nameParts = name.trim().split(/\s+/);

      const lastName =
        nameParts.length > 1
          ? escapeVCard(nameParts.slice(1).join(" "))
          : "";

      const firstName = escapeVCard(nameParts[0]);

      data =
        "BEGIN:VCARD\n" +
        "VERSION:3.0\n" +
        "N:" + lastName + ";" + firstName + ";;;\n" +
        "FN:" + safeName + "\n" +
        "TEL;TYPE=CELL:" + cleanPhone(phone) + "\n";

      if (email) {
        data += "EMAIL:" + email + "\n";
      }

      if (company) {
        data += "ORG:" + escapeVCard(company) + "\n";
      }

      data += "END:VCARD";

      break;

    }


    // WHATSAPP

    case "whatsapp": {

      const number = getValue("whatsappNumber");
      const message = getValue("whatsappMessage");

      const cleanedNumber = number.replace(/\D/g, "");

      if (!/^[1-9][0-9]{6,14}$/.test(cleanedNumber)) {
        throw new Error(t("invalidPhone"));
      }

      data =
        "https://wa.me/" + cleanedNumber;

      if (message) {

        data += "?text=" + encodeURIComponent(message);

      }

      break;

    }

  }

  if (!data) {
    throw new Error(t("required"));
  }

  return data;

}


// ==========================================
// 12. GET QR DOT STYLE
// ==========================================

function getDotStyle() {

  const style = dotStyle.value;

  const styles = {
    square: "square",
    dots: "dots",
    rounded: "rounded",
    classy: "classy"
  };

  return styles[style] || "square";

}


// ==========================================
// 13. GENERATE QR CODE
// ==========================================

async function generateQRCode() {

  clearStatus();

  try {

    const data = getQrContent();

    lastQrData = data;

    const options = {

      width: 300,
      height: 300,

      type: "svg",

      data: data,

      margin: 12,

      qrOptions: {
        errorCorrectionLevel: "H"
      },

      dotsOptions: {
        color: qrColor.value,
        type: getDotStyle()
      },

      backgroundOptions: {
        color: bgColor.value
      },

      cornersSquareOptions: {
        color: qrColor.value,
        type: "extra-rounded"
      },

      cornersDotOptions: {
        color: qrColor.value,
        type: "dot"
      },

      imageOptions: {
        crossOrigin: "anonymous",
        margin: 6,
        imageSize: 0.25,
        hideBackgroundDots: true
      }

    };

    if (uploadedLogo) {
      options.image = uploadedLogo;
    }

    qrCode = new QRCodeStyling(options);

    qrPreview.innerHTML = "";

    qrCode.append(qrPreview);

    qrGenerated = true;

    downloadPngBtn.disabled = false;
    downloadSvgBtn.disabled = false;
    printBtn.disabled = false;

    showStatus(t("success"));

  } catch (error) {

    qrGenerated = false;

    downloadPngBtn.disabled = true;
    downloadSvgBtn.disabled = true;
    printBtn.disabled = true;

    showStatus(
      error.message || t("importError"),
      true
    );

  }

}


// ==========================================
// 14. DOWNLOAD PNG
// ==========================================

async function downloadPNG() {

  if (!qrGenerated || !qrCode) {
    showStatus(t("generateFirst"), true);
    return;
  }

  try {

    await qrCode.download({
      name: "bidyutscreations-qr-code",
      extension: "png"
    });

  } catch {

    showStatus(t("importError"), true);

  }

}


// ==========================================
// 15. DOWNLOAD SVG
// ==========================================

async function downloadSVG() {

  if (!qrGenerated || !qrCode) {
    showStatus(t("generateFirst"), true);
    return;
  }

  try {

    await qrCode.download({
      name: "bidyutscreations-qr-code",
      extension: "svg"
    });

  } catch {

    showStatus(t("importError"), true);

  }

}


// ==========================================
// 16. PRINT QR CODE
// ==========================================

async function printQRCode() {

  if (!qrGenerated || !qrCode) {
    showStatus(t("generateFirst"), true);
    return;
  }

  try {

    const blob = await qrCode.getRawData("png");

    if (!blob) {
      throw new Error("QR image unavailable");
    }

    const imageUrl = URL.createObjectURL(blob);

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      URL.revokeObjectURL(imageUrl);
      showStatus(
        "Please allow pop-ups to print the QR code.",
        true
      );
      return;
    }

    const safeTitle = t("printTitle");
    const safeHint = t("printHint");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${safeTitle}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 35px;
          }

          img {
            width: 300px;
            max-width: 90%;
          }

          h2 {
            margin-bottom: 20px;
          }

          p {
            margin-top: 20px;
          }

          @media print {
            body {
              padding: 10px;
            }
          }
        </style>
      </head>

      <body>
        <h2>${safeTitle}</h2>
        <img src="${imageUrl}" alt="QR Code">
        <p>${safeHint}</p>

        <script>
          window.onload = function() {
            window.print();
          };
        <\/script>

      </body>
      </html>
    `);

    printWindow.document.close();

    printWindow.addEventListener("afterprint", () => {
      URL.revokeObjectURL(imageUrl);
    }, { once: true });

  } catch {

    showStatus(t("importError"), true);

  }

}


// ==========================================
// 17. LOGO UPLOAD
// ==========================================

function handleLogoUpload(event) {

  clearStatus();

  const file = event.target.files[0];

  if (!file) {

    uploadedLogo = null;

    return;

  }

  const allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/webp"
  ];

  if (!allowedTypes.includes(file.type)) {

    uploadedLogo = null;

    logoInput.value = "";

    showStatus(t("logoError"), true);

    return;

  }

  if (file.size > 2 * 1024 * 1024) {

    uploadedLogo = null;

    logoInput.value = "";

    showStatus(t("logoSizeError"), true);

    return;

  }

  const reader = new FileReader();

  reader.onload = function(e) {

    uploadedLogo = e.target.result;

    showStatus(t("logoHint"));

  };

  reader.onerror = function() {

    uploadedLogo = null;

    showStatus(t("logoError"), true);

  };

  reader.readAsDataURL(file);

}


// ==========================================
// 18. REFRESH QR WHEN DESIGN CHANGES
// ==========================================

function refreshQRDesign() {

  if (qrGenerated) {

    generateQRCode();

  }

}


// ==========================================
// 19. RESET WHEN QR TYPE CHANGES
// ==========================================

function handleTypeChange() {

  qrGenerated = false;
  qrCode = null;
  lastQrData = "";

  qrPreview.innerHTML = `
    <div class="placeholder">
      <span>▦</span>
      <p>${t("previewPlaceholder")}</p>
    </div>
  `;

  downloadPngBtn.disabled = true;
  downloadSvgBtn.disabled = true;
  printBtn.disabled = true;

  clearStatus();

  updateDynamicFields();

}


// ==========================================
// 20. INITIALIZE APPLICATION
// ==========================================

function initializeApp() {

  currentYear.textContent = new Date().getFullYear();

  const savedLanguage = localStorage.getItem(
    LANGUAGE_STORAGE_KEY
  );

  if (
    savedLanguage &&
    translations[savedLanguage]
  ) {

    currentLanguage = savedLanguage;

  }

  languageSelect.value = currentLanguage;

  updateInterfaceLanguage();

  updateDynamicFields();

  downloadPngBtn.disabled = true;
  downloadSvgBtn.disabled = true;
  printBtn.disabled = true;

}


// ==========================================
// 21. EVENT LISTENERS
// ==========================================

languageSelect.addEventListener(
  "change",
  changeLanguage
);

qrType.addEventListener(
  "change",
  handleTypeChange
);

generateBtn.addEventListener(
  "click",
  generateQRCode
);

downloadPngBtn.addEventListener(
  "click",
  downloadPNG
);

downloadSvgBtn.addEventListener(
  "click",
  downloadSVG
);

printBtn.addEventListener(
  "click",
  printQRCode
);

logoInput.addEventListener(
  "change",
  handleLogoUpload
);

qrColor.addEventListener(
  "input",
  refreshQRDesign
);

bgColor.addEventListener(
  "input",
  refreshQRDesign
);

dotStyle.addEventListener(
  "change",
  refreshQRDesign
);


// ==========================================
// 22. START APPLICATION
// ==========================================

initializeApp();
