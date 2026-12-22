import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CreativeBackground } from './components/CreativeBackground';
import { HomePage } from './pages/HomePage';
import { StudioPage } from './pages/StudioPage';
import { GuidesPage } from './pages/GuidesPage';
import { ToolsPage } from './pages/ToolsPage';
import { LearnPage } from './pages/LearnPage';
import { AboutPage } from './pages/AboutPage';
import type { AiTopicId, PageRoute } from './types/studio';

const VALID_ROUTES: PageRoute[] = ['home', 'studio', 'guides', 'tools', 'learn', 'about'];

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase() as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => getRouteFromHash());
  const [pendingAi, setPendingAi] = useState<{
    question?: string;
    topic?: AiTopicId;
  } | null>(null);

  useEffect(() => {
    const onHashChange = () => setActiveRoute(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((route: PageRoute) => {
    setActiveRoute(route);
    if (window.location.hash !== `#${route}`) {
      window.location.hash = route;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAskAi = useCallback(
    (question: string, topic: AiTopicId = 'general') => {
      setPendingAi({ question, topic });
      navigate('studio');
    },
    [navigate]
  );

  const handleConsumeSeed = useCallback(() => {
    setPendingAi(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090E] text-[#F2F4F8] studio-backdrop relative">
      <CreativeBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar activeRoute={activeRoute} onNavigate={navigate} />

        <main className="flex-1">
          {activeRoute === 'home' && (
            <HomePage onNavigate={navigate} onAskAi={handleAskAi} />
          )}
          {activeRoute === 'studio' && (
            <StudioPage
              initialQuestion={pendingAi?.question}
              initialTopic={pendingAi?.topic}
              onConsumeSeed={handleConsumeSeed}
            />
          )}
          {activeRoute === 'guides' && <GuidesPage onAskAi={handleAskAi} />}
          {activeRoute === 'tools' && <ToolsPage />}
          {activeRoute === 'learn' && <LearnPage onAskAi={handleAskAi} />}
          {activeRoute === 'about' && <AboutPage onNavigate={navigate} />}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </div>
  );
}
