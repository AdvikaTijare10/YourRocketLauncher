// Get selected purpose
const selectedPurpose = localStorage.getItem("selectedPurpose");

if (!selectedPurpose) {
  alert("Please select a purpose first.");
  window.location.href = "../HTML/purpose.html";
}

// Orbit data with supported purposes
const orbits = [
  {
    name: "Low Earth Orbit (LEO)",
  
    supports: ["Earth Observation & Imaging", "Telecommunications / Internet", "Scientific Research", "Military / Surveillance"]
  },
  {
    name: "Medium Earth Orbit (MEO)",
  
    supports: ["Navigation (GPS)"]
  },
  {
    name: "Geostationary Orbit (GEO)",
   
    supports: ["Telecommunications / Internet", "Weather Monitoring"]
  },
  {
    name: "Sun-Synchronous Orbit (SSO)",

    supports: ["Earth Observation & Imaging", "Military / Surveillance","Weather Monitoring","Scientific Research"]
  },
  {
    name: "Highly Elliptical Orbit (HEO)",
    supports: ["Scientific Research"]
  },
  {
    name: "Polar Orbit",   
    supports: ["Earth Observation & Imaging", "Military / Surveillance"]
  },
  {
    name: "Heliocentric/ Interplanetary",   
    supports: ["Deep Space / Planetary"]
  },
  {
    name: "TLI",   
    supports: [ "Deep Space / Planetary"]
  },
  {
    name: "Suborbital",
    supports: [ "Suborbital / Space Tourism"]
  }
];


const container = document.getElementById("orbitContainer");


const colors = ["#3498db", "#e67e22", "#9b59b6", "#1abc9c", "#f39c12", "#2ecc71"];
let colorIndex = 0;

orbits.forEach(orbit => {
  const box = document.createElement("div");
  box.className = "box";
  const isSupported = orbit.supports.includes(selectedPurpose);

  if (isSupported) {
    box.style.backgroundColor = colors[colorIndex % colors.length];
    colorIndex++;
    box.onclick = () => {
      localStorage.setItem("selectedOrbit", orbit.name);
      window.location.href = "../HTML/rocket.html";
    };
  } else {
    box.style.backgroundColor = "#ccc";
    box.style.cursor = "not-allowed";
    box.style.opacity = "0.5";
    box.title = `Not compatible with "${selectedPurpose}"`;
  }

  box.innerHTML = `<strong>${orbit.name}</strong>`;
  container.appendChild(box);
});
