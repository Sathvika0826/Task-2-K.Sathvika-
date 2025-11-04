const colors = [
  "#ef4444","#f59e0b","#f97316","#10b981","#06b6d4",
  "#3b82f6","#6366f1","#8b5cf6","#ec4899","#f43f5e"
];

const btn = document.getElementById("randomBtn");
const txt = document.getElementById("colorText");
const hexInput = document.getElementById("hexInput");
const applyHex = document.getElementById("applyHex");
const palette = document.getElementById("palette");

function setBackground(hex){
  document.body.style.background = hex;
  txt.textContent = `Background Color: ${hex.toUpperCase()}`;
}

// build palette
colors.forEach(c=>{
  const s = document.createElement("div");
  s.className = "swatch";
  s.style.background = c;
  s.title = c;
  s.addEventListener("click", ()=> setBackground(c));
  palette.appendChild(s);
});

btn.addEventListener("click", ()=>{
  const random = colors[Math.floor(Math.random()*colors.length)];
  setBackground(random);
});

// allow typed hex application
applyHex.addEventListener("click", ()=>{
  let value = (hexInput.value || "").trim();
  if(!/^#([0-9A-Fa-f]{6})$/.test(value)){
    alert("Please enter a valid hex color like #1a2b3c");
    return;
  }
  setBackground(value);
});

// set initial
setBackground("#FFFFFF");
