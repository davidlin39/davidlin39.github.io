import { MotionConfig } from 'motion/react';
import { Nav } from './components/Nav';
import { Hero } from './sections/Hero';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Footer } from './sections/Footer';
import { ProjectCaseStudy } from './pages/ProjectCaseStudy';
import { projectBySlug } from './data/projects';
import { visibleExperience } from './data/experience';
import { useHashRoute } from './hooks/useHashRoute';

export default function App() {
  const route = useHashRoute();
  const project =
    route.name === 'project' ? projectBySlug.get(route.slug) : undefined;

  // Numbered sections — index shifts when Experience is hidden.
  const hasExperience = visibleExperience.length > 0;
  const projectsIndex = hasExperience ? '02' : '01';
  const contactIndex = hasExperience ? '03' : '02';

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-bg text-fg">
        <Nav onHome={route.name === 'home'} />
        <main>
          {route.name === 'project' && project ? (
            <ProjectCaseStudy key={project.slug} project={project} />
          ) : (
            <>
              <Hero />
              <Experience />
              <Projects index={projectsIndex} />
            </>
          )}
        </main>
        <Footer index={contactIndex} />
      </div>
    </MotionConfig>
  );
}
