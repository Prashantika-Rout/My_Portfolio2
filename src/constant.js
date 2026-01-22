// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
// import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import companylogo from './assets/company_logo/companylogo.jpeg';


// Education Section Logo's
import Driems from './assets/education_logo/Driems.png';
import Govt from './assets/education_logo/GovtHS.png';
import Vinayak from './assets/education_logo/Vinayak.png';

// Project Section Logo's
import quotifiee from './assets/project_logo/quotifiee.png';
import smartresume from './assets/project_logo/smartresume.png';
import weather  from './assets/project_logo/weather_app.png';


export const SkillInfo = [
  {
    title: 'Frontend',
    skill: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skill: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'Languages',
    skill: [
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      // { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skill: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
    ],
  },
];

 export const experiences = [
  {
    id: 0,
    img: companylogo,
    role: "Frontend Developer",
    company: "Generative AI Techshila",
    date: "June 2025 - September 2025",
    desc: "Developed a dynamic and scalable full-stack e-commerce web application, handling both frontend and backend development. Built responsive and user-friendly interfaces, implemented RESTful APIs for core functionalities such as authentication, product management, and cart operations, and optimized application performance to ensure a smooth user experience.",
 skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "Spring Boot",
      "Node JS",
      "Tailwind CSS",
      "MySQL",
    ],
  },
];
  
  export const education = [
  {
    id: 0,
    img: Driems,
    school: "DRIEMS University, Cuttack, Odisha",
    date: "Sept 2022 - Continuing",
    cgpa: "9.5",
    desc: "Currently, I am pursuing my Bachelor’s degree in Computer Science at DRIEMS University. During my studies, I am gaining a strong foundation in computing and technology through subjects such as Data Structures and Algorithms, Web Development, and Database Management Systems. Along with academics, I am actively working on projects that help me apply theoretical concepts to real-world software development problems and strengthen my practical skills.",
    degree: "B.Tech - Computer Science Engineering",
  },
  {
    id: 1,
    img: Vinayak,
    school: "Vatsalya Public School, Govardhan, Mathura",
    date: "Apr 2020 - April 2022",
    grade: "79%",
    desc: "I completed my class 12 education from Vinayak Residential HS, Bhadrak, under the CHSE board, where I studied Physics, Chemistry, Mathematics, and Biology (PCMB).",
    degree: "CHSE (XII) - PCMB",
  },
  {
    id: 2,
    img: Govt,
    school: "Govt Girl's High School, Tihidi",
    date: "Apr 2019 - March 2020",
    grade: "83%",
    desc: "I completed my class 10 education from Govt Girl's High School, Tihidi, under the BSE board.",
    degree: "BSE (X) - All Subjects",
  },
];

  
  export const projects = [
    {
      id: 0,
      title: "Weather",
      description:
        "A responsive weather application built with React that provides real-time weather details and a 5-day forecast using a public weather API, with city search and dynamic UI updates.",
      image: weather,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Prashantika-Rout/Weather-App",
      webapp: "https://weatherforecast-system.netlify.app//",
    },
    {
      id: 1,
      title: "Quotify",
      description:
        "Quotify is a modern web app that generates inspiring and thought-provoking quotes dynamically, designed with a clean UI to enhance daily motivation and positivity.",
      image: quotifiee,
      tags: ["React JS", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Prashantika-Rout/Quotify",
      webapp: "https://quotifiee.netlify.app/",
    },
    {
      id: 2,
      title: "Smart Resume Builder ",
      description:
        "A smart resume builder that allows users to create, customize, and download professional resumes through a clean, user-friendly interface with real-time preview.",
      image: smartresume,
      tags: ["React JS", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Prashantika-Rout/Smart-Resume-Builder",
      webapp: "https://resume-builder-prashantika.netlify.app/",
    },
  ];  