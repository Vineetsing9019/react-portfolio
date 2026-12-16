// All the portfolio content in one place
const base = import.meta.env.BASE_URL;

export const profile = {
  name: "Vineetsing Girase",
  role: "Java Full Stack Developer",
  tagline: "I build back ends in Spring Boot and front ends in React.",
  about:
    "Software Developer Intern at Tsunami by HTI, BCA graduate (First Class, 2025), trained in Java Full Stack Development at I.T. Vedant. I write REST APIs with Spring Boot and Spring Data JPA, secure them with Spring Security and JWT, store data in MySQL, and connect them to React. Every project below has its source code on GitHub, and the web apps have live demos you can try.",
  location: "Badlapur, Mumbai",
  email: "vinygirase@gmail.com",
  github: "https://github.com/Vineetsing9019",
  linkedin: "https://www.linkedin.com/in/vineetsing-girase",
  resume: `${base}Vineetsing_Girase_Resume.pdf`
};

export const experience = {
  title: "Software Developer Intern",
  company: "Tsunami by HTI, Mumbai",
  period: "Sep 2026 - Dec 2026 · Remote",
  points: [
    "Part of the team that moved the live platform to a PostgreSQL database: 117,000+ records in 57 tables, each table checked against the old data before go-live.",
    "Wrote and tested SQL queries and database functions for more than 220 backend workflows.",
    "Fixed issues reported by trainers and the founders on the web and mobile apps, and tested each fix on real data before release.",
    "Worked in an Agile way with daily updates, small tasks and frequent releases; Git and GitHub every day."
  ]
};

export const projects = [
  {
    name: "JeevSetu",
    type: "Full stack · Animal rescue",
    image: `${base}img/jeevsetu.jpg`,
    description: "Animal emergency SOS app: send a photo and live location of a hurt animal, and people nearby see it sorted by distance. 25 pages, 9 MySQL tables, 780 browser checks.",
    tech: ["React", "Spring Boot", "JWT", "MySQL", "Leaflet"],
    live: "https://vineetsing9019.github.io/JeevSetu-FullStack/",
    code: "https://github.com/Vineetsing9019/JeevSetu-FullStack"
  },
  {
    name: "ShopKart",
    type: "Full stack · E-commerce",
    image: `${base}img/shopkart.jpg`,
    description: "Online shop with a Spring Boot REST API and a React front end: register, log in, search products and use a cart; admins manage products.",
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "React"],
    live: "https://vineetsing9019.github.io/ShopKart/",
    code: "https://github.com/Vineetsing9019/ShopKart"
  },
  {
    name: "Paw Friends",
    type: "Full stack · Pet adoption",
    image: `${base}img/pawfriends.jpg`,
    description: "Free pet adoption website with 39 pages: email OTP sign-up, adoption requests with tracking, rehoming, and an admin panel.",
    tech: ["React", "Spring Boot", "JWT", "MySQL"],
    live: "https://vineetsing9019.github.io/PawFriends-FullStack/",
    code: "https://github.com/Vineetsing9019/PawFriends-FullStack"
  },
  {
    name: "MiTu AI",
    type: "Full stack · AI",
    image: `${base}img/mitu.jpg`,
    description: "Upload a PDF and ask questions about it. MiTu answers from the document and shows the page each answer came from (RAG with the Gemini API).",
    tech: ["Java 21", "Spring Boot 3", "Gemini API", "Docker", "Render"],
    live: "https://mitu-ai.onrender.com",
    code: "https://github.com/Vineetsing9019/MiTu-AI"
  },
  {
    name: "Mehfil",
    type: "Real-time web app",
    image: `${base}img/mehfil.jpg`,
    description: "Online Antakshari: friends join a room from a WhatsApp link, take turns singing over live voice and video, and vote on each song.",
    tech: ["JavaScript", "Node.js", "Socket.IO", "WebRTC"],
    live: "https://mehfil-antakshari.onrender.com",
    code: "https://github.com/Vineetsing9019/mehfil-antakshari"
  },
  {
    name: "Currency Converter",
    type: "JavaScript",
    image: `${base}img/converter.jpg`,
    description: "Live exchange rates for 166 currencies from a public REST API, using async/await and fetch, with input checks.",
    tech: ["JavaScript", "Fetch API"],
    live: "https://vineetsing9019.github.io/JavaScriptProject/",
    code: "https://github.com/Vineetsing9019/JavaScriptProject"
  }
];

export const skills = [
  { group: "Java", items: ["Core Java", "OOP", "Collections", "Java 8 Streams", "JDBC"] },
  { group: "Spring", items: ["Spring Boot", "Spring MVC", "REST APIs", "Spring Data JPA", "Hibernate", "Spring Security", "JWT"] },
  { group: "Database", items: ["MySQL", "SQL Joins", "Normalization", "PostgreSQL"] },
  { group: "Front end", items: ["HTML", "CSS", "JavaScript", "Bootstrap", "React", "React Router"] },
  { group: "Testing", items: ["Postman", "JUnit 5", "Mockito"] },
  { group: "Tools", items: ["Git", "GitHub", "Maven", "Eclipse", "VS Code", "Docker", "Render"] }
];

export const certificates = [
  { name: "Web Development Essentials", date: "Jun 2026", image: `${base}img/web-development-essentials-thumb.jpg` },
  { name: "Java Essentials", date: "Sep 2026", image: `${base}img/java-essentials-thumb.jpg` },
  { name: "SQL Deep Dive", date: "Sep 2026", image: `${base}img/sql-deep-dive-thumb.jpg` },
  { name: "JavaScript Essentials", date: "Oct 2026", image: `${base}img/javascript-essentials-thumb.jpg` }
];

export const education = [
  { title: "Java Full Stack Development", place: "I.T. Vedant Education, Mumbai", year: "2026" },
  { title: "BCA, First Class", place: "ISBM University", year: "2025" },
  { title: "HSC", place: "Maharashtra State Board", year: "2022" },
  { title: "SSC", place: "Maharashtra State Board", year: "2020" }
];
