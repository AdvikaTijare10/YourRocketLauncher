// Get selected rocket
const selectedRocket = localStorage.getItem("selectedRocket");

if (!selectedRocket) {
  alert("Please select a rocket first.");
  window.location.href = "../HTML/rocket.html";
}

const apiKey = "##add your open weather api key here";

// Launch sites data
const sites = [
  { name: "Cape Canaveral", lat: 28.396837, lon: -80.605659, supported_rockets: ["Falcon 9", "Atlas V", "Falcon Heavy"] },
  { name: "Vandenberg", lat: 34.7483, lon: -120.5182, supported_rockets: ["Falcon 9"] },
  { name: "Sriharikota", lat: 13.72, lon: 80.23, supported_rockets: ["PSLV", "GSLV Mk III"] },
  { name: "Kourou", lat: 5.169, lon: -52.6903, supported_rockets: ["Ariane 6"] },
  { name: "Mahia Peninsula", lat: -39.12, lon: 177.86, supported_rockets: ["Electron"] },
  { name: "Wenchang", lat: 19.6149, lon: 110.9513, supported_rockets: ["Long March 5", "Long March 8"] },
  { name: "Corn Ranch", lat: 31.848, lon: -104.772, supported_rockets: ["New Shepard"] }
];


const container = document.getElementById("siteContainer");

// Filtering sites that support the selected rocket
const compatibleSites = sites.filter(site => site.supported_rockets.includes(selectedRocket));

// Displaying the weather for all compatible sites
compatibleSites.forEach(site => {
  fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${site.lat}&lon=${site.lon}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      const condition = data.weather[0].main; 
      const windSpeed = data.wind.speed; 
      const clouds = data.clouds.all; 

      
      let launchStatus = "";
      let statusColor = "";

      if (condition === "Rain" || windSpeed > 12 || clouds > 70) {
        launchStatus = "🚫 Launch NOT possible right now.";
        statusColor = "red";
      } else {
        launchStatus = "✅ Launch is POSSIBLE!";
        statusColor = "green";
      }

      const box = document.createElement("div");
      box.className = "box1";
      box.style.backgroundColor = "#3498db";

      box.innerHTML = `
        <strong>${site.name}</strong><br>
       
        🌡 Temp: ${data.main.temp}°C<br>
        💨 Wind: ${windSpeed} m/s<br>
        ☁ Clouds: ${clouds}%<br>
        <span style="color:${statusColor}; font-weight:bold;">${launchStatus}</span>
      `;

      container.appendChild(box);
    })
    .catch(err => console.error(`Error fetching weather for ${site.name}:`, err));
});
