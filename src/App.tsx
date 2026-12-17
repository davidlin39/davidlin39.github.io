import { MotionConfig } from 'motion/react';
import { Nav } from './components/Nav';
import { Hero } from './sections/Hero';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Footer } from './sections/Footer';
import { ProjectCaseStudy } from './pages/ProjectCaseStudy';
import { projectBySlug } from './data/projects';
import { useHashRoute } from './hooks/useHashRoute';

export default function App() {
  const route = useHashRoute();
  const project =
    route.name === 'project' ? projectBySlug.get(route.slug) : undefined;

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
              <Projects />
            </>
          )}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
