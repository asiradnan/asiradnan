import { projectsData, getProjectBySlug, getProjectById } from '@/data/projectsData';
import ProjectDetailPage from '@/page_components/ProjectDetailPage';
import { notFound, permanentRedirect } from 'next/navigation';

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug) || getProjectById(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.name} - Asir Adnan`,
    description: project.shortDescription,
    alternates: {
      canonical: `https://asiradnan.com/projects/${project.slug}`,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    const legacyProject = getProjectById(slug);
    if (legacyProject) {
      permanentRedirect(`/projects/${legacyProject.slug}`);
    }
    notFound();
  }

  return <ProjectDetailPage project={project} />;
}
