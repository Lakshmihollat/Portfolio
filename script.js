const projectList = document.getElementById("project-list");

// Add your chosen projects here
const projects = [
  {
    name: "College Success Predictor",
    description: "Predicts a student's success based on attendance, scores, and activities.",
    image: "College_Success_Predictor.jpg", // replace with your project image path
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
    description: "website to track bootcamp progress across multiple subjects such as AIML and DSA.",
    image: "Coding-Bootcamps.png",
    tech: ["HTML5", "CSS", "JavaScript"],
    github: "https://github.com/Lakshmihollat/BootCamp-Tracker"
  },
  {
    name: "Numeric Code Authenticator",
    description: "A microcontroller-based numeric PIN authentication system built using a 4x4 matrix keypad, LCD display, LEDs, and a buzzer.",
    image: "arm-cortex-m3-1768-development-board-1000x1000.jpg",
    tech: ["Embedded C", "Micro controlller"],
    github: "https://github.com/Lakshmihollat/Numeric-Code-Authenticator"
  },
  {
    name: "Weather App",
    description: "Easily search for any city and view real-time temperature, humidity, wind speed, and weather conditions, with dynamic icons that match the forecast.",
    image: "whether_pic.jpg",
    tech: ["HTML5", "CSS", "JavaScript"," OpenWeatherMap API"],
    github: "https://github.com/Lakshmihollat/Weather-App"
  }
  // Add more projects here
];

projects.forEach(project => {
  const card = document.createElement("div");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.name;
  img.classList.add("project-image");

  const info = document.createElement("div");
  info.classList.add("project-info");

  const title = document.createElement("h3");
  title.textContent = project.name;

  const desc = document.createElement("p");
  desc.textContent = project.description;

  const techStack = document.createElement("div");
  techStack.classList.add("tech-stack");
  project.tech.forEach(tech => {
    const btn = document.createElement("span");
    btn.classList.add("tech-btn");
    btn.textContent = tech;
    techStack.appendChild(btn);
  });

  const link = document.createElement("a");
  link.href = project.github;
  link.target = "_blank";
  link.classList.add("github-link");
  link.textContent = "GitHub →";

  info.appendChild(title);
  info.appendChild(desc);
  info.appendChild(techStack);
  info.appendChild(link);

  card.appendChild(img);
  card.appendChild(info);

  projectList.appendChild(card);
});
