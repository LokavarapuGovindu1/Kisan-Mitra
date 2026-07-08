# 🌾 Kisan Mitra — AI Crop Advisory & Leaf Diagnosis

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green)
![Gemini](https://img.shields.io/badge/AI-Gemini%20Multimodal-orange)
![Firebase](https://img.shields.io/badge/hosted%20on-Firebase-FFCA28?logo=firebase&logoColor=black)

**Kisan Mitra** ("Farmer's Friend") is an AI-powered web app that helps Indian
farmers make better crop decisions and catch plant diseases early. It combines
live weather data with location, soil, and rainfall inputs to generate
personalized crop recommendations, and lets farmers photograph a leaf to get
an instant AI diagnosis of disease or nutrient deficiency.

🔗 **Live app:** [kisanalert2026.web.app](https://kisanalert2026.web.app/)

---

## ✨ Features

### 🌱 Crop Advisory
- Live temperature & humidity for the farmer's location
- Inputs for farming location/region (with voice input support), average
  annual rainfall, soil classification, and current cropping season (Kharif /
  Rabi / Zaid)
- AI-generated crop recommendations with sowing tips, powered by Gemini

### 📷 AI Photo Diagnosis
- Capture a leaf photo via camera or upload from gallery
- Gemini multimodal AI scans the image for disease symptoms or deficiencies
- Returns a plain-language diagnostic report with suggested treatment

### 🌐 Multilingual Ready
- Language toggle in the header (English base, extendable to regional
  languages such as Hindi and Telugu)

---

## 🖼️ Screenshots

| Crop Advisory | AI Photo Diagnosis |
|---|---|
| Location, rainfall, soil & season inputs with live weather | Camera/gallery upload with Gemini-powered scan |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express |
| AI | Google Gemini API (`gemini-1.5-flash`, multimodal) |
| Weather | Open-Meteo API (free, no key required) |
| Hosting | Firebase Hosting |
| File uploads | Multer |

---

## 📁 Project Structure

```
kisan-mitra/
├── frontend/
│   ├── index.html        # App shell — tabs, forms, upload UI
│   ├── style.css          # Green-themed styling
│   └── script.js          # Tab logic, weather fetch, API calls
├── server/
│   ├── server.js           # Express API (advisory + diagnosis endpoints)
│   ├── package.json
│   └── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- A free [Gemini API key](https://aistudio.google.com/app/apikey)

### 1. Clone the repo
```bash
git clone https://github.com/LokavarapuGovindu1/kisan-mitra.git
cd kisan-mitra
```

### 2. Set up the backend
```bash
cd server
npm install
cp .env.example .env
# Add your GEMINI_API_KEY inside .env
npm start
```
The API will run at `http://localhost:5000`.

### 3. Run the frontend
Open `frontend/index.html` directly in a browser, or serve it locally:
```bash
cd frontend
npx serve .
```

> Update `API_BASE` in `frontend/script.js` if your backend runs on a
> different host/port, or once deployed.

---

## ☁️ Deployment

- **Frontend:** Deploy the `frontend/` folder to Firebase Hosting:
  ```bash
  npm install -g firebase-tools
  firebase login
  firebase init hosting
  firebase deploy
  ```
- **Backend:** Deploy `server/` to any Node host (Render, Railway, Cloud Run,
  Firebase Functions, etc.) and update `API_BASE` in `script.js` with the
  deployed URL.

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key |
| `PORT` | Port for the Express server (default `5000`) |

---

## 🗺️ Roadmap
- [ ] Full Hindi/Telugu translations
- [ ] Offline-first support for low-connectivity rural areas
- [ ] Historical diagnosis tracking per farm
- [ ] SMS/WhatsApp alert integration

---

## 👤 Author

**Lokavarapu Govindu (Gowtham)**
Data Science Undergraduate, Avanthi Institute of Engineering and Technology
[GitHub](https://github.com/LokavarapuGovindu1)

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
