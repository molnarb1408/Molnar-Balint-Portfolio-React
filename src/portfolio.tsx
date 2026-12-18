import splashAnimation from "./assets/lottie/splashAnimation.json";
import type { Translation } from "./i18n";

/**
 * Language-neutral site configuration: feature flags, links, logos, colors, ids.
 * All visible text lives in src/i18n/locales/{hu,en}.json and is looked up by `id`.
 */

type EducationId = keyof Translation["education"]["items"];
type ExperienceId = keyof Translation["experience"]["items"];
type ProjectId = keyof Translation["projects"]["items"];
type AchievementId = keyof Translation["achievements"]["items"];
type StackId = keyof Translation["stack"]["items"];

// Splash Screen

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 1200
};

// Summary And Greeting Section

const illustration = {
  animated: true
};

const greeting = {
  resumeLink: true,
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/molnarb1408",
  linkedin: "https://www.linkedin.com/in/bálint-molnár-a3b66a24b/",
  gmail: "molnar.balint1408@gmail.com",
  gitlab: "",
  facebook: "",
  instagram: "",
  twitter: "",
  medium: "",
  stackoverflow: "",
  kaggle: "",
  display: true
};

// Skills Section

const skillsSection = {
  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Angular",
      fontAwesomeClassname: "fab fa-angular"
    },
    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "bootstrap",
      fontAwesomeClassname: "fab fa-bootstrap"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "noSql-database",
      fontAwesomeClassname: "fas fa-database"
    },
  ],
  display: true
};

// Proficient stacks/tech experience

const techStack: {
  viewSkillBars: boolean;
  experience: { id: StackId; progressPercentage: string }[];
  displayCodersrank: boolean;
} = {
  viewSkillBars: true,
  experience: [
    { id: "frontend", progressPercentage: "80%" },
    { id: "backend", progressPercentage: "60%" },
    { id: "programming", progressPercentage: "71%" }
  ],
  displayCodersrank: false
};

// Education Section

const educationInfo: {
  display: boolean;
  schools: { id: EducationId; logo: string }[];
} = {
  display: true,
  schools: [
    {
      id: "pte",
      logo: new URL("./assets/images/pteLogo.webp", import.meta.url).href,
    },
    {
      id: "jurideco",
      logo: new URL("./assets/images/pteJuridecoLogo.webp", import.meta.url).href,
    },
    {
      id: "tinodi",
      logo: new URL("./assets/images/savariaLogo.webp", import.meta.url).href,
    },
    {
      id: "savaria",
      logo: new URL("./assets/images/eclLogo.webp", import.meta.url).href,
    },
  ]
};

// Work experience section

const workExperiences: {
  display: boolean;
  experience: {
    id: ExperienceId;
    backgroundColor: number[];
    company: string;
    companylogo: string;
  }[];
} = {
  display: true,
  experience: [
    {
      id: "aphyra",
      backgroundColor: [60, 60, 60],
      company: "Aphyra Games",
      companylogo: new URL("./assets/images/aphyraGameslogo.webp", import.meta.url).href,
    },
    {
      id: "greensense",
      backgroundColor: [226, 92, 76],
      company: "Greensense Consulting",
      companylogo: new URL("./assets/images/greenssenseCroppedLogo.webp", import.meta.url).href,
    },
    {
      id: "autoliv",
      backgroundColor: [64, 105, 225],
      company: "Autoliv Kft.",
      companylogo: new URL("./assets/images/autolivLogo.webp", import.meta.url).href,
    },
    {
      id: "provertha",
      backgroundColor: [226, 50, 50],
      company: "Provertha Zrt.",
      companylogo: new URL("./assets/images/proverthaLogo.webp", import.meta.url).href,
    },
    {
      id: "ey",
      backgroundColor: [255, 229, 0],
      company: "Ernst & Young",
      companylogo: new URL("./assets/images/eyLogo.webp", import.meta.url).href,
    },
    {
      id: "proitcon",
      backgroundColor: [46, 139, 87],
      company: "ProITCon",
      companylogo: new URL("./assets/images/proitconLogo.webp", import.meta.url).href,
    },
    {
      id: "flex",
      backgroundColor: [70, 130, 180],
      company: "FLEX Sárvár",
      companylogo: new URL("./assets/images/flexLogo.webp", import.meta.url).href,
    },
    {
      id: "galambos",
      backgroundColor: [229, 39, 39],
      company: "Galambos Logistic Kft.",
      companylogo: new URL("./assets/images/galambosLogo.webp", import.meta.url).href,
    },
    {
      id: "saga",
      backgroundColor: [178, 234, 74],
      company: "Sága Foods Zrt.",
      companylogo: new URL("./assets/images/sagaLogo.webp", import.meta.url).href,
    },
  ]
};

// Big projects

const bigProjects: {
  display: boolean;
  projects: {
    id: ProjectId;
    image: string;
    projectName: string;
    footerLink: { id: string; url: string }[];
  }[];
} = {
  projects: [
    {
      id: "fmd",
      image: new URL("./assets/images/fmdLogo.webp", import.meta.url).href,
      projectName: "For My Darling",
      footerLink: [
        { id: "website", url: "https://aphyra-games.com" },
        { id: "steam", url: "https://store.steampowered.com/app/4599310/For_My_Darling/" },
        { id: "itch", url: "https://aphyra-games.itch.io/for-my-darling" }
      ]
    },
    {
      id: "greensense",
      image: new URL("./assets/images/greenssenseCroppedLogo.webp", import.meta.url).href,
      projectName: "GreenSense.hu",
      footerLink: [
        { id: "website", url: "https://greensense.hu" }
      ]
    },
    {
      id: "bossRush",
      image: new URL("./assets/images/bossRushDemoLogo.webp", import.meta.url).href,
      projectName: "Boss Rush - Demo",
      footerLink: [
        { id: "play", url: "https://boss-rush-demo.netlify.app" }
      ]
    }
  ],
  display: true
};

// Achievement Section

const achievementSection: {
  display: boolean;
  achievementsCards: {
    id: AchievementId;
    image: string;
    imageAlt: string;
    footerLink: { id: string; url: string }[];
  }[];
} = {
  achievementsCards: [
    {
      id: "mnb",
      image: new URL("./assets/images/mnbLogo.webp", import.meta.url).href,
      imageAlt: "MNB Logo",
      footerLink: [
        { id: "scholarship", url: "https://mega.nz/file/8H5wlAIZ#RuKZYqNavUr6ikjAOqbQJkaYb2Sq0mymMB6KlecFaE0" },
        { id: "call", url: "https://www.mnb.hu/oktatas/mnb-kivalosagi-osztondij" }
      ]
    },
    {
      id: "ruanderFrontend",
      image: new URL("./assets/images/ruanderLogo.webp", import.meta.url).href,
      imageAlt: "Ruander Logo",
      footerLink: [
        { id: "call", url: "https://www.ruander.hu/junior-frontend-fejleszto-tanfolyam.html" }
      ]
    },
    {
      id: "ruanderBackend",
      image: new URL("./assets/images/ruanderLogo.webp", import.meta.url).href,
      imageAlt: "Ruander Logo",
      footerLink: [
        { id: "call", url: "https://www.ruander.hu/java-programozo.html" }
      ]
    },
  ],
  display: true
};

// GitHub Section

const openSource = {
  showGithubProfile: "true",
  display: true
};

// Resume Section
const resumeSection = {
  display: false
};

const contactInfo = {
  number: "",
  email_address: "molnar.balint1408@gmail.com"
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  contactInfo,
  isHireable,
  resumeSection
};
