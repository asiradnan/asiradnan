import { projectsData } from './projectsData.js';
import { certificatesData, competitiveProgrammingData } from './achievementsData.js';

export const skillCategories = {
  "Backend Development": [
    "Django", "Django REST Framework", "Celery", "REST APIs"
  ],
  "Frontend Development": [
    "React", "Next.js", "Tailwind CSS", "JavaScript", "HTML", "CSS"
  ],
  "DevOps & Tools": [
    "Docker", "AWS", "Google Cloud", "CI/CD", "Nginx", "Git"
  ],
  "Database": [
    "PostgreSQL", "Redis", "Room Database"
  ],
  "Mobile Development": [
    "Android", "Kotlin", "Jetpack Compose", "WorkManager", "Retrofit", "Jetpack DataStore", "MVVM"
  ],
  "Programming Languages": [
    "Python", "Kotlin", "JavaScript", "C++"
  ]
};

export const getSkillStats = (skill, projects = projectsData, certificates = certificatesData) => {
  const matchedProjects = projects.filter(project =>
    project.skills.some(projectSkill =>
      projectSkill.toLowerCase() === skill.toLowerCase()
    )
  );

  const matchedCertificates = certificates.filter(certificate =>
    certificate.skills.some(certSkill =>
      certSkill.toLowerCase() === skill.toLowerCase()
    )
  );

  return {
    projectCount: matchedProjects.length,
    certificateCount: matchedCertificates.length,
    projects: matchedProjects,
    certificates: matchedCertificates
  };
};

export const getCategoryTotals = (category, projects = projectsData, certificates = certificatesData) => {
  const skills = skillCategories[category] || [];
  let totalProjects = 0;
  let totalCertificates = 0;

  skills.forEach(skill => {
    const stats = getSkillStats(skill, projects, certificates);
    totalProjects += stats.projectCount;
    totalCertificates += stats.certificateCount;
  });

  return { totalProjects, totalCertificates };
};

export const getAllSkills = () => {
  const projectSkills = projectsData.flatMap(project => project.skills);
  const certificateSkills = certificatesData.flatMap(certificate => certificate.skills);
  const competitiveSkills = competitiveProgrammingData.flatMap(platform =>
    platform.achievements || []
  );
  return [...new Set([...projectSkills, ...certificateSkills, ...competitiveSkills])].sort();
};
