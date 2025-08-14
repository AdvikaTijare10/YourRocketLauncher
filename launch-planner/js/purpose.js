
const purposes = [
  { name: "Earth Observation & Imaging", color: "#4CAF50" },
  { name: "Weather Monitoring", color: "#2196F3" },
  { name: "Telecommunications / Internet", color: "#FF9800" },
  { name: "Navigation (GPS)", color: "#9C27B0" },
  { name: "Military / Surveillance", color: "#F44336" },
  { name: "Deep Space / Planetary", color: "#3F51B5" },
  { name: "Suborbital / Space Tourism", color: "#009688" },
  { name: "Scientific Research", color: "#879600ff" },
];

const container = document.getElementById('purposeContainer');

purposes.forEach(purpose => {
  const box = document.createElement('div');
  box.className = 'box';
  box.textContent = purpose.name;
  box.style.backgroundColor = purpose.color;

  box.onclick = () => {
    localStorage.setItem('selectedPurpose', purpose.name);
    window.location.href = '../HTML/orbit.html';
  };

  container.appendChild(box);
});
