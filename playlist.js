const audio = document.getElementById("audio");
const title = document.getElementById("player-title");
const img = document.getElementById("player-img");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");

const songs = [
  { title: "Adigaa", src: "songs/adiga-adiga.mp3.mp3", img: "images/adigaa.jpg" },
  { title: "Neeve", src: "songs/neeveneeve.mp3.mp3", img: "images/neeve.jpg" },
  { title: "Tera Hone Laga Hoon", src: "songs/terahoonlaga.mp3.mp3", img: "images/tera.jpg" },
  { title: "Faded", src: "songs/faded.mp3.mp3", img: "images/faded.jpg" },
  { title: "On My Way", src: "songs/onmyway.mp3. (2)mp3", img: "images/onmyway.jpg" }
];

let currentIndex = 0;
let isPlaying = false;

function updatePlayButton(isPlayingNow){
  playBtn.innerHTML=isPlayingNow? '<i class ="fa-solid fa-pause"></i>': '<i class ="fa-solid  fa-play"></i>';
}



function playSongByIndex(index) {
  const song = songs[index];

  audio.src = song.src;
  audio.currentTime = 0;
  audio.play().then(()=>{
    isPlaying=true;
    updatePlayButton(true);
  });

  title.textContent = song.title;
  img.src = song.img;

  playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  currentIndex = index;
  isPlaying = true;
  updatePlayButton(true);
}



//   // const index = songs.findIndex(s => s.src === src);
//   // if (index !== -1) {
//   //   playSongByIndex(index);
//   // }
function playSong(src, songName, image) {
  audio.src = src;
  audio.currentTime=0;
  audio.play().then(()=>{
    isPlaying=true;
    updatePlayButton(true);
  });
  currentIndex = songs.findIndex(song => song.src === src);

  // mini player
  img.src = image;
  title.textContent = songName;

  // now playing screen
  document.getElementById("np-title").textContent = songName;
  document.getElementById("np-img").src = image;

  document.getElementById("nowPlaying").style.display = "flex";
  playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';
  // isPlaying = true;
  // updatePlayButton(true);
}
  
function closeNowPlaying() {
  document.getElementById("nowPlaying").style.display = "none";
}

// PLAY / PAUSE
function togglePlay() {
  if (!audio.src) {
    playSongByIndex(currentIndex);
    return;
  }

  if (isPlaying) {
    audio.pause();
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    isPlaying = false;
  } else {
    audio.play();
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    isPlaying = true;
    updatePlayButton(true);
  }
}

// NEXT / PREV
function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  playSongByIndex(currentIndex);
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  playSongByIndex(currentIndex);
}

// PROGRESS BAR
audio.addEventListener("loadedmetadata", () => {
  duration.textContent = format(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  currentTime.textContent = format(audio.currentTime);
});

function format(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2,"0");
  return `${m}:${s}`;
}
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (progress.value / 100) * audio.duration;
});