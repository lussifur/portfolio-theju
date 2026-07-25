import { Project, Experience, Education, Certification, Achievement, SkillCategory } from '../types';
import profilePicImage from '../assets/images/regenerated_image_1784974831012.jpg';

export const personalInfo = {
  name: "Thejashwini L",
  title: "B.Tech Computer Science & Engineering Student",
  university: "Alliance University, Bangalore",
  graduationYear: 2028,
  email: "thejashwinil818@gmail.com",
  phone: "+91 7829808279",
  location: "Bangalore, Karnataka, India",
  profilePic: profilePicImage,
  linkedin: "https://www.linkedin.com/in/thejashwini-l-19ab1a379/",
  github: "https://github.com/thejashwini-l",
  leetcode: "https://leetcode.com/",
  hackerrank: "https://www.hackerrank.com/",
  bio: "Computer Science Engineering student at Alliance University with a strong academic record and a solid foundation in C, C++, DSA, and OOP. Hands-on experience in AI-based and web development projects, along with exposure to full-stack development and problem-solving platforms like HackerRank and LeetCode.",
  tagline: "Building Smart Urban Systems, AI Solutions & Modern Web Applications",
  languages: [
    { name: "English", proficiency: "Fluent" },
    { name: "Kannada", proficiency: "Fluent" },
    { name: "Hindi", proficiency: "Intermediate" }
  ],
  stats: [
    { label: "Academic & SIH Projects", value: "4+", icon: "FolderCode" },
    { label: "10th SSLC Top Score", value: "99.06%", icon: "Award" },
    { label: "12th Intermediate Score", value: "95.04%", icon: "GraduationCap" },
    { label: "Industry Internships", value: "2", icon: "Briefcase" },
    { label: "Professional Certificates", value: "5", icon: "CheckCircle2" }
  ]
};

export const projectsData: Project[] = [
  {
    id: "sih-smart-irrigation",
    title: "IoT-Enabled Smart Irrigation with Rainwater Harvesting",
    shortDescription: "Smart India Hackathon project integrating soil sensors, automated pump triggers, and rainwater harvesting analytics.",
    fullDescription: "An intelligent precision agriculture and water management ecosystem designed for the Smart India Hackathon (SIH). The platform monitors micro-soil moisture levels, forecasts rainfall efficiency, and automates water distribution to reduce agricultural water waste by up to 40%.",
    category: "IoT & Hardware",
    tags: ["SIH Hackathon", "IoT Sensors", "C++", "JavaScript", "Rainwater Harvesting", "Data Analytics"],
    features: [
      "Real-time soil moisture and humidity telemetry monitoring",
      "Automated rainwater storage tank capacity calculation",
      "Threshold-based smart irrigation valve trigger logic",
      "Interactive farmer dashboard for water usage metrics"
    ],
    techStack: ["C++", "Embedded Sensors", "HTML5/CSS3", "JavaScript", "IoT Gateway", "MySQL"],
    impact: "Designed for SIH to combat agricultural water scarcity in rural regions.",
    architectureDetails: "Hardware sensor node sends UART/Wi-Fi signals to central gateway -> Edge node evaluates soil moisture thresholds and weather forecasts -> Executes relay switch for irrigation pump.",
    isSIH: true,
    demoType: "irrigation"
  },
  {
    id: "tripmate-travel-tracker",
    title: "TripMate – Travel Information Tracker",
    shortDescription: "A full-featured travel tracking web app to organize itineraries, budget logs, and tourist destination insights.",
    fullDescription: "TripMate is a web-based travel planning and tracking application that simplifies vacation planning. Users can organize daily travel routes, log expenses in real-time, store emergency contacts, and discover curated local guides.",
    category: "Web Apps",
    tags: ["Full Stack Web", "JavaScript", "HTML/CSS", "MySQL", "UI/UX Design"],
    features: [
      "Interactive itinerary planner with chronological timeline",
      "Expense breakdown and budget allocation chart",
      "Saved favorite places and offline accessibility mode",
      "Responsive navigation designed for mobile travellers"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "MySQL", "DOM Manipulation", "VS Code"],
    impact: "Built to streamline multi-stop travel logistics for students and solo travelers.",
    architectureDetails: "Frontend UI handles dynamic DOM rendering for daily schedules -> Express/Node REST endpoints manage itinerary state -> MySQL queries persist user travel profiles.",
    demoType: "travel"
  },
  {
    id: "agritech-smart-farming",
    title: "AgriTech – Smart Farming Support for Higher Productivity",
    shortDescription: "AI & data-driven digital platform helping farmers choose optimal crops, manage fertilizers, and boost crop yields.",
    fullDescription: "AgriTech empowers farmers with data-driven decision tools. By analyzing soil parameters (NPK levels), seasonal weather forecasts, and historical crop yields, AgriTech suggests the most profitable crops and eco-friendly soil nourishment schedules.",
    category: "AI & Smart Systems",
    tags: ["Smart Farming", "AI Logic", "JavaScript", "Crop Yield Analytics", "Sustainability"],
    features: [
      "Optimal crop recommendation engine based on soil composition",
      "Fertilizer dose calculator & schedule planner",
      "Market price trend tracking and yield prediction",
      "Localized language support for Indian regional farming"
    ],
    techStack: ["JavaScript", "HTML5/CSS3", "SQL Logic", "Data Analysis", "Python"],
    impact: "Promotes sustainable agriculture and minimizes fertilizer overuse.",
    architectureDetails: "Analyzes user-provided soil NPK parameters -> Executes classification rules -> Generates tailored crop cultivation blueprint.",
    demoType: "agritech"
  },
  {
    id: "ai-traffic-intelligence",
    title: "AI Powered Smart Urban Mobility & Traffic Intelligence",
    shortDescription: "Intelligent traffic density evaluation system that dynamically adjusts signal timers to prevent urban congestion.",
    fullDescription: "An urban traffic engineering concept using smart computer vision & algorithmic density mapping. The system replaces static green-light timers with dynamic countdowns that adjust based on vehicle queuing severity in real time.",
    category: "AI & Smart Systems",
    tags: ["AI/ML Logic", "DSA Algorithms", "C++", "Traffic Analytics", "Urban Mobility"],
    features: [
      "Real-time intersection density estimation simulation",
      "Dynamic green-light extension for emergency vehicles",
      "Congestion heatmap visualization across city nodes",
      "Carbon emission reduction monitoring through idle mitigation"
    ],
    techStack: ["C++", "DSA Graph Algorithms", "JavaScript", "Python Logic", "Analytics"],
    impact: "Aims to decrease urban traffic delay times and vehicle idle emissions in metropolitan cities like Bangalore.",
    architectureDetails: "Intersection traffic nodes represent graph vertices -> Priority queue algorithm dynamically re-allocates green light intervals to highest-density lanes.",
    demoType: "traffic"
  }
];

export const experienceData: Experience[] = [
  {
    id: "future-interns",
    role: "Full Stack Web Development Intern",
    company: "Future Interns",
    period: "Dec 2025 – 2025",
    year: 2025,
    type: "Fellowship",
    description: "Selected for the competitive Full Stack Fellowship Program. Engaged in hands-on design and engineering of modern web applications, client-side interactions, and database connections.",
    highlights: [
      "Selected for the Full Stack Fellowship Program following a rigorous selection process",
      "Designed and implemented clean, responsive frontend web components using HTML5, CSS3, and JavaScript",
      "Collaborated on backend module structures, API routing, and state management practices",
      "Gained practical experience with modular software design and code optimization"
    ],
    skillsGained: ["HTML5", "CSS3", "JavaScript", "Full-Stack Concepts", "UI Layouts", "Git"]
  },
  {
    id: "ibm-skillsbuild",
    role: "AI + Sustainability Virtual Intern",
    company: "IBM SkillsBuild",
    period: "2025",
    year: 2025,
    type: "Virtual Internship",
    description: "Completed the IBM SkillsBuild virtual internship focusing on artificial intelligence models, sustainable tech solutions, and real-world problem-solving methodologies.",
    highlights: [
      "Studied core concepts of Artificial Intelligence, Machine Learning pipelines, and ethics in AI",
      "Explored technology-driven approaches to environmental sustainability and carbon footprint reduction",
      "Applied design thinking to formulate AI-powered solutions for smart urban and ecological challenges",
      "Earned official IBM SkillsBuild credentials in AI & Sustainability"
    ],
    skillsGained: ["AI Concepts", "Sustainability Tech", "Problem Solving", "Design Thinking", "Ethics in AI"]
  }
];

export const educationData: Education[] = [
  {
    id: "btech-alliance",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    institution: "Alliance University, Bangalore",
    period: "2024 – 2028",
    grade: "Pursuing (Graduation Year: 2028)",
    boardOrUniversity: "Alliance University",
    highlights: [
      "Focusing on Data Structures & Algorithms, Object-Oriented Programming (C/C++), and Web Technologies",
      "Active Student Coordinator at Institute Innovation Council (IIC)",
      "NSS Member and active organizer of campus hackathons and technical events"
    ]
  },
  {
    id: "pu-college",
    degree: "12th Grade (Intermediate)",
    institution: "Krupanidhi PU College, Bangalore",
    period: "2022 – 2024",
    grade: "95.04%",
    boardOrUniversity: "KSEAB, PUE Karnataka",
    highlights: [
      "Achieved outstanding academic score of 95.04%",
      "Excelled in Physics, Chemistry, and Mathematics foundation"
    ]
  },
  {
    id: "high-school",
    degree: "10th Grade (SSLC)",
    institution: "Bangalore English High School, Bangalore",
    period: "2021 – 2022",
    grade: "99.06%",
    boardOrUniversity: "KSEEB Karnataka",
    highlights: [
      "Exceptional academic record with 99.06% top score",
      "Strong foundation in Mathematics and Science"
    ]
  }
];

export const certificationsData: Certification[] = [
  {
    id: "nptel-dsa",
    title: "Data Structure & Algorithm Design",
    issuer: "NPTEL",
    year: "2025",
    category: "Computer Science",
    iconName: "Code2",
    verificationBadge: "Verified NPTEL Certificate"
  },
  {
    id: "matlab-stats",
    title: "Statistics Onramp",
    issuer: "MATLAB MathWorks",
    year: "2025",
    category: "Data Analysis",
    iconName: "LineChart",
    verificationBadge: "MathWorks Certified"
  },
  {
    id: "microsoft-powerapps",
    title: "Create and Manage Canvas Apps with Power Apps",
    issuer: "Microsoft",
    year: "2025",
    category: "App Development",
    iconName: "AppWindow",
    verificationBadge: "Microsoft Learn Certified"
  },
  {
    id: "deloitte-analytics",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    year: "2025",
    category: "Analytics",
    iconName: "BarChart3",
    verificationBadge: "Deloitte Forage Simulation"
  },
  {
    id: "aws-solutions",
    title: "Solutions Architecture Job Simulation",
    issuer: "AWS (Amazon Web Services)",
    year: "2025",
    category: "Cloud Architecture",
    iconName: "Cloud",
    verificationBadge: "AWS Forage Simulation"
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "iic-coordinator",
    title: "Student Coordinator",
    organization: "Institute Innovation Council (IIC)",
    description: "Coordinating innovation workshops, startup mentorship events, and technology expos at Alliance University.",
    badgeText: "Leadership"
  },
  {
    id: "nss-member",
    title: "Active Member",
    organization: "National Service Scheme (NSS)",
    description: "Participating in community development, environmental awareness, and social outreach initiatives.",
    badgeText: "Community Service"
  },
  {
    id: "sai-ram-3rd",
    title: "3rd Place Winner",
    organization: "Pradyut Parva-2 (Sai Ram College)",
    description: "Awarded 3rd place in technical paper & project presentation event competing with regional engineering teams.",
    badgeText: "3rd Place Award"
  },
  {
    id: "sih-hackathon",
    title: "SIH Hackathon Participant",
    organization: "Alliance University",
    description: "Selected to participate in the prestigious Smart India Hackathon internal campus round presenting IoT Smart Irrigation.",
    badgeText: "Hackathon"
  }
];

export const skillCategoriesData: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "C Language", level: 90, highlight: true },
      { name: "C++", level: 92, highlight: true },
      { name: "JavaScript (ES6+)", level: 85, highlight: true },
      { name: "HTML5 & CSS3", level: 95 }
    ]
  },
  {
    category: "Core CS & Engineering",
    skills: [
      { name: "Data Structures & Algorithms (DSA)", level: 88, highlight: true },
      { name: "Object-Oriented Programming (OOP)", level: 90, highlight: true },
      { name: "Logic Building & Problem Solving", level: 92 },
      { name: "Algorithm Analysis & Time Complexity", level: 85 }
    ]
  },
  {
    category: "Web & Database Tech",
    skills: [
      { name: "Full Stack Web Concepts", level: 82, highlight: true },
      { name: "MySQL / Relational Databases", level: 85, highlight: true },
      { name: "DOM & Dynamic Web UI", level: 90 },
      { name: "Responsive Web Design", level: 92 }
    ]
  },
  {
    category: "Tools & Problem Solving",
    skills: [
      { name: "VS Code", level: 92 },
      { name: "LeetCode & HackerRank", level: 88, highlight: true },
      { name: "GitHub / Version Control", level: 85 },
      { name: "MS Excel / Data Analysis", level: 88 }
    ]
  },
  {
    category: "Soft Skills & Leadership",
    skills: [
      { name: "Critical Thinking", level: 92 },
      { name: "Analytical Problem Solving", level: 95 },
      { name: "Leadership Qualities", level: 90, highlight: true },
      { name: "Event Hosting & Public Speaking", level: 92 }
    ]
  }
];
