import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResourcesSection } from './components/ResourcesSection';
import { TopicsSection } from './components/TopicsSection';
import { TutorialsSection } from './components/TutorialsSection';
import { TOPICS } from './data/curriculum';
import { PROJECTS } from './data/projects';

const THEME_KEY = 'aiml-hub-theme';
const TOPICS_KEY = 'aiml-hub-completed-topics';
const MILESTONES_KEY = 'aiml-hub-completed-milestones';

function loadStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });

  const [completedTopics, setCompletedTopics] = useState<string[]>(() =>
    loadStringArray(TOPICS_KEY)
  );
  const [completedMilestones, setCompletedMilestones] = useState<string[]>(() =>
    loadStringArray(MILESTONES_KEY)
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TOPICS_KEY, JSON.stringify(completedTopics));
    } catch {
      // Ignore storage errors
    }
  }, [completedTopics]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MILESTONES_KEY, JSON.stringify(completedMilestones));
    } catch {
      // Ignore storage errors
    }
  }, [completedMilestones]);

  const totalMilestones = useMemo(
    () => PROJECTS.reduce((acc, proj) => acc + proj.milestones.length, 0),
    []
  );

  const { totalHours, completedHours } = useMemo(() => {
    const doneSet = new Set(completedTopics);
    return TOPICS.reduce(
      (acc, topic) => {
        acc.totalHours += topic.estimatedHours;
        if (doneSet.has(topic.id)) acc.completedHours += topic.estimatedHours;
        return acc;
      },
      { totalHours: 0, completedHours: 0 }
    );
  }, [completedTopics]);

  const handleToggleTopic = (topicId: string) => {
    setCompletedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const handleToggleMilestone = (key: string) => {
    setCompletedMilestones((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          completedTopics={completedTopics.length}
          totalTopics={TOPICS.length}
          completedHours={completedHours}
          totalHours={totalHours}
          completedMilestones={completedMilestones.length}
          totalMilestones={totalMilestones}
          totalProjects={PROJECTS.length}
          onNavigate={handleNavigate}
        />

        <TopicsSection
          completedIds={completedTopics}
          onToggleComplete={handleToggleTopic}
        />

        <TutorialsSection />

        <ProjectsSection
          completedMilestones={completedMilestones}
          onToggleMilestone={handleToggleMilestone}
        />

        <ResourcesSection />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
