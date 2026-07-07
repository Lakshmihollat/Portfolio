// --- Subtle Binary Rain Background ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

// Make canvas full screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Binary characters for a cleaner, modern look
const chars = '01'.split('');
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];

// Initialize drops
for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    // Translucent dark background to create the "fading" trail effect
    ctx.fillStyle = 'rgba(26, 27, 38, 0.05)'; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Cyan text color (Matches your --accent-light)
    ctx.fillStyle = '#00c6ff'; 
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to top randomly to create staggered falling
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

// Run the animation loop
setInterval(drawMatrix, 35);

// Handle window resize dynamically
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// --- Existing Typing Animation & Project Rendering Below ---
// (Keep your existing script.js code for the typewriter and projects here)

// --- Complete Clean Project Datastore ---
const projects = [
  {
    name: "College Success Predictor",
    description: "Predicts a student's success based on attendance, scores, and activities.",
    image: "College_Success_Predictor.jpg", 
    tech: ["Python", "ML", "Flask"],
    github: "https://github.com/Lakshmihollat/College_Success_Predictor"
  },
  {
    name: "WalkBuddy",
    description: "AI-powered object detection and tracking system for safety.",
    image: "Walkbuddy_pic.jpg",
    tech: ["Python", "YOLOv8", "DeepSORT"],
    github: "https://github.com/Lakshmihollat/WalkBuddy"
  },
  {
    name: "Voice-to-Text Summarizer",
    description: "Real-time voice transcription and summarization using Whisper and GPT API.",
    image: "voice_to_text.webp",
    tech: ["Python", "Whisper", "OpenAI GPT"],
    github: "https://github.com/Lakshmihollat/Voice-to-Text-Summarizer"
  },
  {
    name: "BootCamp Tracker",
    description: "Website to track bootcamp progress across multiple subjects such as AIML and DSA.",
    image: "Coding-Bootcamps.png",
    tech: ["HTML5", "CSS", "JavaScript"],
    github: "https://github.com/Lakshmihollat/BootCamp-Tracker"
  },
  {
    name: "Numeric Code Authenticator",
    description: "A microcontroller-based numeric PIN authentication system built using a 4x4 matrix keypad, LCD display, LEDs, and a buzzer.",
    image: "arm-cortex-m3-1768-development-board-1000x1000.jpg",
    tech: ["Embedded C", "Microcontroller"],
    github: "https://github.com/Lakshmihollat/Numeric-Code-Authenticator"
  },
  {
    name: "Weather App",
    description: "Easily search for any city and view real-time temperature, humidity, wind speed, and weather conditions, with dynamic icons.",
    image: "whether_pic.jpg",
    tech: ["JS", "OpenWeather Map API"],
    github: "https://github.com/Lakshmihollat/Weather-App"
  }
];

// --- Typewriter Loop Engine ---
const textElement = document.getElementById('typewriter');
const phrases = ["Machine Learning Models", "AI-Powered Apps", "Distributed Systems"];
let i = 0, j = 0;

function type() {
    if (j < phrases[i].length) {
        textElement.textContent += phrases[i].charAt(j);
        j++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (j > 0) {
        textElement.textContent = phrases[i].substring(0, j - 1);
        j--;
        setTimeout(erase, 50);
    } else {
        i = (i + 1) % phrases.length;
        setTimeout(type, 500);
    }
}

// Kick off typing loop
type();

// --- Structural Dynamic Project Renderer ---
const projectList = document.getElementById("project-list");

projects.forEach(p => {
  const card = document.createElement("div");
  card.className = "project-card";
  
  card.innerHTML = `
    <img src="${p.image}" alt="${p.name}" class="project-image">
    <div class="project-info">
      <div>
        <h3>${p.name}</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 8px;">${p.description}</p>
      </div>
      <div>
        <div class="tech-container">
          ${p.tech.map(t => `<span class="tech-btn">${t}</span>`).join('')}
        </div>
        <a href="${p.github}" class="github-link" target="_blank">View Repository →</a>
      </div>
    </div>
  `;
  
  projectList.appendChild(card);
});