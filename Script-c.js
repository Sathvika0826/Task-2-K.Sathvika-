const video = document.getElementById("bgVideo");
const playPause = document.getElementById("playPause");
const muteToggle = document.getElementById("muteToggle");

playPause.addEventListener("click", ()=>{
  if(video.paused){ video.play(); playPause.textContent = "Pause"; }
  else { video.pause(); playPause.textContent = "Play"; }
});

muteToggle.addEventListener("click", ()=>{
  video.muted = !video.muted;
  muteToggle.textContent = video.muted ? "Unmute" : "Mute";
});

// ensure button labels reflect initial state
muteToggle.textContent = video.muted ? "Unmute" : "Mute";
playPause.textContent = video.paused ? "Play" : "Pause";
