// Get selected purpose
const selectedOrbit = localStorage.getItem("selectedOrbit");

if (!selectedOrbit) {
  alert("Please select an orbit first.");
  window.location.href = "../HTML/orbit.html";
}

// Orbit data with supported purposes
const rockets = [
  {
      name: "Falcon 9",
      supported_orbits: ["Low Earth Orbit (LEO)", "SSun-Synchronous Orbit (SSO)", "Geostationary Orbit (GEO)", "Medium Earth Orbit (MEO)", "Highly Elliptical Orbit (HEO)"],
      
    },
    {
      name: "PSLV",
      supported_orbits: ["Low Earth Orbit (LEO)", "Sun-Synchronous Orbit (SSO)", "Polar Orbit", "Highly Elliptical Orbit (HEO)"],
      
    },
    {
      name: "Ariane 6",
      supported_orbits: ["Geostationary Orbit (GEO)", "Sun-Synchronous Orbit (SSO)", "Medium Earth Orbit (MEO)", "Heliocentric / Interplanetary"],
      
    },
    {
      name: "GSLV Mk III",
      supported_orbits: ["Geostationary Orbit (GEO)", "Heliocentric / Interplanetary", "TLI"],
      
    },
    {
      name: "Atlas V",
      supported_orbits: ["Medium Earth Orbit (MEO)", "Heliocentric / Interplanetary"],
     
    },
    {
      name: "Falcon Heavy",
      supported_orbits: ["Heliocentric / Interplanetary"],
     
    },
    {
      name: "Electron",
      supported_orbits: ["Low Earth Orbit (LEO)", "Sun-Synchronous Orbit (SSO)"],
      
    },
    {
      name: "Long March 5",
      supported_orbits: ["Low Earth Orbit (LEO)", "Geostationary Orbit (GEO)", "TLI", "Heliocentric / Interplanetary"],
      
    },
    {
      name: "Long March 8",
      supported_orbits: ["Low Earth Orbit (LEO)", "SSO", "Geostationary Orbit (GEO)", "TLI"],
      
    },
    {
      name: "New Shepard",
      supported_orbits: ["Suborbital"],
      
    }

];
console.log("Selected orbit from localStorage:", selectedOrbit);


const container = document.getElementById("rocketContainer");


const colors = ["#3498db", "#e67e22", "#9b59b6", "#1abc9c", "#f39c12", "#2ecc71"];
let colorIndex = 0;

rockets.forEach(rocket => {
  const box = document.createElement("div");
  box.className = "box";
  const isSupported = rocket.supported_orbits.includes(selectedOrbit);

  if (isSupported) {
    box.style.backgroundColor = colors[colorIndex % colors.length];
    colorIndex++;
    box.onclick = () => {
      localStorage.setItem("selectedRocket", rocket.name);
      window.location.href = "../HTML/site.html";
    };
  } else {
    box.style.backgroundColor = "#ccc";
    box.style.cursor = "not-allowed";
    box.style.opacity = "0.5";
    box.title = `Not compatible with "${selectedOrbit}"`;
  }

  box.innerHTML = `<strong>${rocket.name}`;
  console.log(`Rocket: ${rocket.name}, Supports selected orbit: ${isSupported}`);

  container.appendChild(box);
});
