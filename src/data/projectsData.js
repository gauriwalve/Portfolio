// Import images
import weatherImg from "../assets/images/weather.webp";
import rgbColorImg from "../assets/images/rgb-color.webp";
import rockPaperScissorImg from "../assets/images/rock-paper-scissor.webp";
/* ===============================
      PROJECT DATA
  =============================== */

const projectsData = [
  {
    title: "Weather App",
    tech: "React, REST API",
    image: weatherImg,
    liveLink: "https://skycast-gauri.netlify.app",
    githubLink: "https://github.com/gauriwalve/Weather-App",
    projectInfo: [
      "Built a responsive weather application using React",
      "Fetched real-time weather data using OpenWeather API",
      "Implemented city search with error handling",
      "Displayed temperature, city name and weather conditions",
      "Tested API requests using Thunder Client",
    ],
  },

  {
    title: "RGB Color Mixer",
    tech: "React, JavaScript",
    image: rgbColorImg,
    liveLink: "https://simple-rgb-color-mixer.netlify.app",
    githubLink: "https://github.com/gauriwalve/RGB_Color_Mixer_Project.git",
    projectInfo: [
      "Developed an interactive RGB color generator",
      "Implemented real-time color preview using sliders",
      "Stored selected colors using localStorage",
      "Enabled update and re-save functionality",
      "Added alert notifications for save actions",
    ],
  },

  {
    title: "Rock Paper Scissor Game",
    tech: "HTML, CSS, JavaScript",
    image: rockPaperScissorImg,
    liveLink: "https://gleeful-biscotti-1489ed.netlify.app/",
    githubLink: "https://github.com/gauriwalve/Rock-Paper-Scissor-Game.git",
    projectInfo: [
      " Built an interactive Rock-Paper-Scissors game",
      " Implemented computer random choice generator",
      " Added game logic to determine win / lose / draw",
      " Used DOM manipulation and event handling",
      " Designed a simple and responsive UI",
    ],
  },
];
export default projectsData;
