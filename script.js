// ===== CONFIG =====
const API_BASE = window.location.hostname === "localhost"
  ? "http://localhost:5000"
  : "https://your-backend-url.example.com"; // TODO: replace with deployed backend URL

// ===== TAB SWITCHING =====
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    panels.forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// ===== LIVE WEATHER (Open-Meteo, no API key needed) =====
async function loadWeather() {
  try {
    const pos = await new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject("no geolocation");
      navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
    });
    const { latitude, longitude } = pos.coords;
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m`
    );
    const data = await res.json();
    document.getElementById("tempValue").textContent = data.current.temperature_2m.toFixed(2);
    document.getElementById("humidityValue").textContent = data.current.relative_humidity_2m;
  } catch (err) {
    // Fallback to a default city (Hyderabad) if geolocation is denied
    try {
      const res = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=17.385&longitude=78.4867&current=temperature_2m,relative_humidity_2m"
      );
      const data = await res.json();
      document.getElementById("tempValue").textContent = data.current.temperature_2m.toFixed(2);
      document.getElementById("humidityValue").textContent = data.current.relative_humidity_2m;
    } catch (e) {
      console.error("Weather fetch failed", e);
    }
  }
}
loadWeather();

// ===== VOICE INPUT FOR LOCATION =====
const micBtn = document.getElementById("micBtn");
const locationInput = document.getElementById("location");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  micBtn.addEventListener("click", () => {
    recognition.start();
    micBtn.textContent = "🔴";
  });
  recognition.onresult = (e) => {
    locationInput.value = e.results[0][0].transcript;
    micBtn.textContent = "🎤";
  };
  recognition.onerror = () => { micBtn.textContent = "🎤"; };
} else {
  micBtn.style.display = "none";
}

// ===== CROP ADVISORY FORM =====
const advisoryForm = document.getElementById("advisoryForm");
const advisoryReport = document.getElementById("advisoryReport");
const advisoryBtn = document.getElementById("advisoryBtn");

advisoryForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    location: document.getElementById("location").value.trim(),
    rainfall: document.getElementById("rainfall").value,
    soil: document.getElementById("soil").value,
    season: document.getElementById("season").value,
    temperature: document.getElementById("tempValue").textContent,
    humidity: document.getElementById("humidityValue").textContent,
  };

  advisoryBtn.disabled = true;
  advisoryBtn.textContent = "Analyzing...";
  advisoryReport.textContent = "Fetching AI recommendation...";

  try {
    const res = await fetch(`${API_BASE}/api/advisory`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json();
    advisoryReport.textContent = data.recommendation;
  } catch (err) {
    advisoryReport.textContent =
      "Could not fetch AI recommendation. Please check your connection and try again.";
    console.error(err);
  } finally {
    advisoryBtn.disabled = false;
    advisoryBtn.textContent = "Get AI Recommendation";
  }
});

// ===== AI PHOTO DIAGNOSIS =====
const cameraBtn = document.getElementById("cameraBtn");
const galleryBtn = document.getElementById("galleryBtn");
const cameraInput = document.getElementById("cameraInput");
const galleryInput = document.getElementById("galleryInput");
const previewImg = document.getElementById("previewImg");
const uploadPlaceholder = document.getElementById("uploadPlaceholder");
const scanBtn = document.getElementById("scanBtn");
const diagnosisReport = document.getElementById("diagnosisReport");

let selectedFile = null;

cameraBtn.addEventListener("click", () => cameraInput.click());
galleryBtn.addEventListener("click", () => galleryInput.click());

[cameraInput, galleryInput].forEach(input => {
  input.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    selectedFile = file;
    const reader = new FileReader();
    reader.onload = (ev) => {
      previewImg.src = ev.target.result;
      previewImg.classList.remove("hidden");
      uploadPlaceholder.classList.add("hidden");
    };
    reader.readAsDataURL(file);
    scanBtn.disabled = false;
  });
});

scanBtn.addEventListener("click", async () => {
  if (!selectedFile) return;

  scanBtn.disabled = true;
  scanBtn.textContent = "Scanning...";
  diagnosisReport.classList.remove("warning");
  diagnosisReport.textContent = "Running Gemini multimodal diagnosis...";

  try {
    const formData = new FormData();
    formData.append("image", selectedFile);

    const res = await fetch(`${API_BASE}/api/diagnose`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json();
    diagnosisReport.textContent = data.diagnosis;
  } catch (err) {
    diagnosisReport.textContent =
      "Could not complete diagnosis. Please check your connection and try again.";
    console.error(err);
  } finally {
    scanBtn.disabled = false;
    scanBtn.textContent = "Scan with Gemini Multimodal AI";
  }
});

// ===== LANGUAGE TOGGLE (placeholder - extend with i18n as needed) =====
const langToggle = document.getElementById("langToggle");
const langLabel = document.getElementById("langLabel");
const languages = ["English", "हिंदी", "తెలుగు"];
let langIndex = 0;

langToggle.addEventListener("click", () => {
  langIndex = (langIndex + 1) % languages.length;
  langLabel.textContent = languages[langIndex];
  document.querySelectorAll(".reportLang").forEach(el => {
    el.textContent = languages[langIndex];
  });
});
