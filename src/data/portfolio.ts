export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Mohamed Salah Eldin Siddig",
    title: "Mechatronics Engineering Student & Designer",
    location: "Mansoura, Dakhalia, Egypt",
    email: "mselshaikh33@gmail.com",
    phone: "+201556599554",
    bio: "Passionate Mechatronics Engineering student with a strong background in graphic and mechanical design, event coordination, and project planning. Dedicated to bridging the gap between engineering concepts and creative visual communication.",
    avatarUrl: "https://images.unsplash.com/photo-1506744037770-40c2297dbcf9?q=80&w=1000&auto=format&fit=crop", 
    socials: {
      linkedin: "https://www.linkedin.com/in/mohamed-salah-254066355",
      github: "https://github.com/MoeSalah020",
      mostaql: "https://mostaql.com/u/Moe_Salah/portfolio",
    }
  },
  education: [
    {
      institution: "Mansoura University",
      degree: "Mechatronics Engineering",
      period: "2023 - Present",
    },
    {
      institution: "University of Khartoum",
      degree: "Electrical and Electronic Engineering",
      period: "2021 - 2023",
    },
  ],
  experience: [
    {
      role: "Media and Logistics Team Member",
      company: "EEExplore",
      period: "August 2025 - Present",
      description: [
        "Assisted in coordinating sessions and logistics for the EEExplore program.",
        "Contributed to the design of the program materials.",
      ],
    },
    {
      role: "Organizer and Director",
      company: "EEElevate",
      period: "June 2025 - Present",
      description: [
        "Initiated the program to introduce students to Electrical and Electronics Engineering specializations and career paths.",
        "Coordinated logistics, prepared content, and managed communication with invited speakers.",
        "Presented in two sessions and gathered participant feedback to continuously improve the program's structure and impact.",
      ],
    },
    {
      role: "Media Secretary",
      company: "Batch Committee of EEE020",
      period: "December 2024 - September 2025",
      description: [
        "Collaborated as one of two Media Secretaries with the Social Secretariat to create a digital archive capturing the batch's key events, milestones, and memories.",
      ],
    },
    {
      role: "Content Creator and Designer",
      company: "Conference Committee, EEESE",
      period: "January 2023 - April 2023",
      description: [
        "Organized an introductory conference to present EEESE's academic projects and opportunities.",
        "Led outreach efforts through an information booth at the 022 batch reception bazaar.",
        "Prepared formal communication materials, including guest invitation letters and detailed proposals.",
      ],
    },
    {
      role: "Writer and Designer",
      company: "Engineering Cultural Magazine",
      period: "January 2023 - August 2023",
      description: [
        "Designed ~3 article layouts in the first issue and ~3 in the second issue.",
      ],
    },
    {
      role: "Member",
      company: "Publication Office, Cultural Secretariat, Steering Engineering Association",
      period: "January 2023 - August 2023",
      description: [
        "Participated in editorial meetings to set magazine themes, sections, and content direction.",
        "Wrote feature articles on student cheering culture in Engineering and the inter-faculty sports league.",
        "Contributed to content sourcing, image selection, and final publication design.",
      ],
    },
    {
      role: "Writer and Designer",
      company: "Flux Magazine",
      period: "November 2022 - March 2023",
      description: [
        "Wrote a feature article on Cosmic Rays for the first issue.",
        "Contributed to the design of multiple sections in the first issue.",
        "Designed a full layout in the second issue.",
      ],
    },
    {
      role: "Member",
      company: "Social Secretariat, Batch Committee of EEE020",
      period: "September 2022 - April 2023",
      description: [
        "Helped organize trips and social events to strengthen cohesion and engagement among batch members.",
        "Contributed to initiatives such as distributing motivational cards during academically challenging periods.",
      ],
    },
    {
      role: "Member",
      company: "Cultural Secretariat, Batch Committee of EEE020",
      period: "September 2022 - April 2023",
      description: [
        "Supported the publication of Flux magazine as part of cultural activities.",
        "Assisted in organizing a seminar introducing the different Electrical Engineering specializations.",
      ],
    },
  ],
  voluntaryWork: [
    {
      role: "Designer",
      company: "Media committee of Thimar Takaful initiative",
      period: "",
      description: [],
    },
  ],
  projects: [
    {
      title: "Mohamed Salah Portfolio",
      category: "Web Development",
      description: "A dynamic personal portfolio website showcasing projects, skills, and experience, built with modern web technologies.",
      technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      liveUrl: "/",
      imageUrl: "https://images.unsplash.com/photo-1506744037770-40c2297dbcf9?q=80&w=1000&auto=format&fit=crop",
    },
    // Web Development
    {
      title: "IndabaX Sudan: AI Cipher Hunt",
      category: "Web Development",
      description: "An intensive interactive web-based puzzle sequence for IndabaX Sudan. Features responsive layouts, countdown timers, level progressions, and fully integrated Firebase leaderboard scoring.",
      technologies: ["JavaScript", "Firebase", "CSS", "HTML5"],
      liveUrl: "/Ai Cipher Hunt.html",
      imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Game Hub: Yalla Nelaab",
      category: "Web Development",
      description: "A centralized dark-themed gaming hub integrating multiplayer rooms for Real-time Tic-Tac-Toe, Reaction Clicker, and Rock Paper Scissors using Firebase Firestore for synchronization.",
      technologies: ["JavaScript", "Firebase Auth", "Firestore", "Tailwind CSS"],
      liveUrl: "/game-hub.html",
      imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "IndabaX Crosswords",
      category: "Web Development",
      description: "An advanced Arabic/English browser crossword engine with cell mapping, dynamic hints, success modals via Confetti.js, and an accompanying Admin Dashboard to orchestrate active puzzles.",
      technologies: ["Canvas", "Tailwind CSS", "Firebase", "Javascript"],
      liveUrl: "/Crosswords.html",
    },
    {
      title: "Word Search Puzzle Engine",
      category: "Web Development",
      description: "A dynamic Word Search grid generator with real-time selection, responsive mobile grid calculations, string reversal matching, and live puzzle syncing.",
      technologies: ["HTML5", "CSS", "Javascript", "Firebase"],
      liveUrl: "/WordSearch.html",
    },
    {
      title: "IndabaX Crosswords Admin",
      category: "Web Development",
      description: "Admin dashboard used to manage and orchestrate the crossword puzzles.",
      technologies: ["HTML5", "CSS", "Javascript", "Tailwind CSS"],
      liveUrl: "/admin_dashboard.html",
    },
    {
      title: "IndabaX Sub-Admin",
      category: "Web Development",
      description: "Alternative admin panel for managing the crossword engine.",
      technologies: ["HTML5", "Tailwind"],
      liveUrl: "/admin.html",
    },
    {
      title: "L3buh XO (Clean Tic-Tac-Toe)",
      category: "Web Development",
      description: "A beautifully simplistic single-file Tic-Tac-Toe board featuring Tailwind CSS integration, win highlighting, and a dark mode interface.",
      technologies: ["HTML", "Tailwind CSS", "JavaScript"],
      liveUrl: "/xo.html",
    },
    // Graphic Design
    {
      title: "Engineering Magazine Layout Design",
      category: "Graphic Design",
      description: "Designed multi-page editorial layouts and cover art for the Student Engineering Association magazine, combining technical information with engaging creative visuals.",
      technologies: ["Graphic Design", "Adobe InDesign", "Typography", "Visual Communication"],
      liveUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1585804561081-3064ca5d2cc4?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Student Event Branding Identity",
      category: "Graphic Design",
      description: "Created comprehensive brand guidelines, logos, and promotional materials for the EEExplore tech conference, unifying print and digital aesthetics.",
      technologies: ["Adobe Illustrator", "Photoshop", "Brand Strategy"],
    },
    // Mechatronics
    {
      title: "Autonomous Obstacle Avoidance Robot",
      category: "Mechatronics",
      description: "Designed and programmed a wheeled robot using Arduino and ultrasonic sensors to navigate environments autonomously, avoiding obstacles in real-time. Created the 3D model for the chassis using SolidWorks.",
      technologies: ["Arduino", "C++", "SolidWorks", "Proteus", "Sensors"],
      liveUrl: "#",
      repoUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Smart Home Automation Prototype",
      category: "Mechatronics",
      description: "Developed an IoT prototype simulating a smart home environment. Integrated environmental sensors and actuator controls connected via Wi-Fi for remote monitoring.",
      technologies: ["IoT", "Microcontrollers", "Sensors", "Tinkercad"],
      repoUrl: "#",
    }
  ],
  skills: {
    technical: [
      "Graphic Design",
      "Mechanical Design",
      "Creative Writing & Artworking",
      "Video Editing",
      "Proteus",
      "Tinkercad",
      "SolidWorks",
      "Coding",
    ],
    soft: [
      "Logistic Support",
      "Event Coordination",
      "Team Leadership",
      "Public Relations",
      "Effective Communication",
      "Problem Solving",
      "Teamwork & Collaboration",
      "Project Planning & Execution",
    ],
  },
  courses: [
    { title: "MATLAB Onramp", issuer: "MathWorks", date: "April 2026", certificateUrl: "/Matlab Certificate.pdf" },
    { title: "MATLAB Onramp (Report)", issuer: "MathWorks", date: "April 2026", certificateUrl: "/Matlab Report Certificate.pdf" },
    { title: "Control Design Onramp with Simulink", issuer: "MathWorks", date: "April 2026", certificateUrl: "/Control Design Certificate.pdf" },
    { title: "Control Design Onramp with Simulink (Report)", issuer: "MathWorks", date: "April 2026", certificateUrl: "/Control Design Report.pdf" },
    { title: "Simulink Onramp", issuer: "MathWorks", date: "January 2026", certificateUrl: "/Simulink Certificate.pdf" },
    { title: "Arduino Programming Fundamentals", issuer: "Edraak", date: "January 2026", certificateUrl: "/Arduino Certificate.pdf" },
    { title: "Egypt SOLIDWORKS User Group Event", issuer: "Mansoura SWUGN", date: "May 2025", certificateUrl: "/Mohamed Salah Eldin Siddig Salih - Attendee.pdf" },
    { title: "User Experience Design", issuer: "Edraak", date: "September 2023", certificateUrl: "/uxdesign-v1_certificate.pdf" },
    { title: "Search Engine Optimization", issuer: "Edraak", date: "August 2023", certificateUrl: "/seo-v2019sp_certificate-1.pdf" },
    { title: "Digital Advertising - Managing Paid Campaigns", issuer: "Edraak", date: "August 2023", certificateUrl: "/da-v2018sp_certificate-1.pdf" },
    { title: "Word Processor (ICDL Base)", issuer: "Specto", date: "June 2021", certificateUrl: "/Edraak-Certificate_(1)-1-.pdf" },
    { title: "Basics of Digital Marketing", issuer: "AlqadasiBiz", date: "May 2021", certificateUrl: "/209_Mohamed Salah Siddig Salih.pdf" },
  ]
};
