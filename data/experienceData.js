export const experiencesData = [
  {
    id: 12,
    company: "CPS Academy",
    logo: "/company-logos/cps_academy.png",
    position: "Junior Software Engineer",
    duration: "Nov 2025 - Feb 2026",
    location: "Remote",
    type: "Full-time",
    description: "Managing and developing the learning platform for CPS Academy, a competitive programming and technical training institute using Next.js and Strapi CMS",
    achievements: [
      "Developing course management and student enrollment features for programming courses",
      "Building interactive quiz system and progress tracking for student assessment",
      "Managing content delivery through Strapi CMS for dynamic course materials",
      "Collaborating with team using Scrum methodology for agile development and sprint planning",
      "Ensuring platform reliability and performance optimization for seamless learning experience"
    ],
    technologies: ["Next.js", "React", "Strapi", "JavaScript", "Node.js", "REST APIs", "Git"]
  },
  // {
  //   id: 13,
  //   company: "Upwork",
  //   logo: "/company-logos/upwork.png",
  //   position: "Freelance Software Engineer",
  //   duration: "Sep 2025 - Present",
  //   location: "Remote",
  //   type: "Freelance",
  //   description: "Developing full-stack web applications with Django and Next.js for international clients on Upwork platform",
  //   achievements: [
  //     "Building, fixing, testing and deploying web applications using Django and Next.js",
  //     "Delivering high-quality full-stack solutions for diverse client requirements",
  //     "Managing complete project lifecycle from requirements to deployment",
  //     "Providing technical consultation and support for web development projects"
  //   ],
  //   technologies: ["Python", "Django", "Django REST Framework", "Next.js", "React", "Web Hosting"]
  // },
  {
    id: 11,
    company: "Fiverr",
    logo: "/company-logos/fiverr.png",
    position: "Freelance Software Engineer",
    duration: "Aug 2025 - Present",
    location: "Remote",
    type: "Freelance",
    description: "Building, fixing, testing and deploying web apps made with Django, Next.JS, ReactJS",
    achievements: [
      "Achieved 5.0/5.0 rating with 100% response rate and success score of 8/10",
      "Completed 11 orders earning $800+ with 2 unique international clients",
      "Built full-stack web applications with Django, React, and Next.js for the clients",
      "Managed end-to-end project delivery including requirements gathering, development, testing, and deployment",
      "Maintained high service quality standards ensuring on-time delivery and 100% client satisfaction"
    ],
    technologies: ["Django", "Django REST Framework", "Next.js", "React", "Web Hosting", "Python"]
  },
  {
    id: 10,
    company: "BRAC Business School",
    logo: "/company-logos/bbs.png",
    position: "Web Developer",
    duration: "Nov 2024 - Jul 2025",
    location: "Dhaka, Bangladesh",
    type: "Part-time",
    description: "Developed International Conference Websites, hosted and maintained them using Django, HTML, CSS, JavaScript",
    achievements: [
      "Led end-to-end development of public-facing web systems, including requirements gathering, testing, and deployment",
      {
        text: "Single-handedly built the official ICCBM 2025 conference website: ",
        link: { url: "https://iccbm.bracu.ac.bd/2025", text: "iccbm.bracu.ac.bd/2025" }
      },
      "Deployed a PHP-based internal portal on Hostinger with a custom domain for streamlined faculty collaboration"
    ],
    technologies: ["Django", "HTML", "CSS", "JavaScript", "Nginx", "Linux"]
  }
];

export const calculateTotalExperience = (startDateStr = '2024-11-01') => {
  const startDate = new Date(startDateStr);
  const currentDate = new Date();
  const diffTime = Math.abs(currentDate - startDate);
  const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30));
  const years = Math.floor(diffMonths / 12);
  const months = diffMonths % 12;

  if (years === 0) {
    return `${months} months`;
  } else if (months === 0) {
    return `${years} ${years === 1 ? 'year' : 'years'}`;
  } else {
    return `${years} ${years === 1 ? 'year' : 'years'} ${months} months`;
  }
};
