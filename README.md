# 🚀 Rocket Launch Planner

A simple interactive web app to choose a rocket launch purpose, orbit, rocket type, and see suitable launch sites — with live weather checks via OpenWeather API.

---

## 📂 Project Structure
- **HTML/** → Pages for purpose, orbit, rocket, and site selection.
- **js/** → Logic for each step (purpose.js, orbit.js, rocket.js, site.js).
- **style.css** → Basic styling.

---

## 🔑 Setup
1. **Get your OpenWeather API key**  
   - Sign up at: [https://openweathermap.org/api](https://openweathermap.org/api)  
   - Copy your API key.

2. **Add your key**  
   - Open `site.js`  
   - Find:
     ```js
     const apiKey = "##add your open weather api key here";
     ```
   - Replace with your key:
     ```js
     const apiKey = "YOUR_API_KEY";
     ```

3. **Run the project**  
   - Open `HTML/purpose.html` in your browser.
   - Follow the steps to choose purpose → orbit → rocket → site.
   - Weather data will show for compatible launch sites.

---

## ⚠ Notes
- This is a pure frontend app — your API key will be visible in the browser.
- For real deployments, use a backend proxy to keep the key private.

---
