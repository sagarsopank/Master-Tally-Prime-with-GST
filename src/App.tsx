import { useEffect, useMemo, useRef, useState } from 'react';
import { ContentViewer } from './components/ContentViewer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { Sidebar } from './components/Sidebar';
import { TOPICS_DATA } from './data/topicsData';
import {
  computeCourseProgress,
  flattenSubItems,
  getPaginationState,
  stepFontScale,
  type FontScaleKey,
} from './utils/viewerState';

export default function App() {
  const flatItems = useMemo(() => flattenSubItems(TOPICS_DATA), []);
  const initialTopicId = TOPICS_DATA[0]?.id ?? '';
  const initialSubItemId = flatItems[0]?.subItem.id ?? '';
  const [activeView, setActiveView] = useState<'landing' | 'viewer'>('landing');
  const [activeSubItemId, setActiveSubItemId] = useState<string>(initialSubItemId);
  // On entry, expand ONLY the current active session (others remain collapsed until clicked)
  const [expandedTopicIds, setExpandedTopicIds] = useState<Set<string>>(
    () => new Set(initialTopicId ? [initialTopicId] : [])
  );
  const [completedSubItemIds, setCompletedSubItemIds] = useState<Set<string>>(() => {
    try {
      const saved = window.localStorage.getItem('disha-tpg-completed');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return new Set(parsed.filter((id): id is string => typeof id === 'string'));
        }
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    return new Set();
  });
  const [fontScale, setFontScale] = useState<FontScaleKey>('md');
  const [selectedLanguage, setSelectedLanguage] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem('disha-tpg-language');
      return saved === 'mr' ? 'mr' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('disha-tpg-language', selectedLanguage);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [selectedLanguage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'disha-tpg-completed',
        JSON.stringify(Array.from(completedSubItemIds))
      );
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [completedSubItemIds]);

  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState<boolean>(false);
  const [isSidebarVisibleDesktop, setIsSidebarVisibleDesktop] = useState<boolean>(true);

  const scrollContainerRef = useRef<HTMLElement | null>(null);

  const pagination = useMemo(
    () => getPaginationState(flatItems, activeSubItemId),
    [flatItems, activeSubItemId]
  );

  const progress = useMemo(
    () => computeCourseProgress(flatItems, completedSubItemIds),
    [flatItems, completedSubItemIds]
  );

  const activeTopic = useMemo(() => {
    const topicId = pagination.current?.topicId;
    return TOPICS_DATA.find((t) => t.id === topicId) ?? TOPICS_DATA[0];
  }, [pagination.current?.topicId]);

  const activeSubItem = pagination.current?.subItem ?? TOPICS_DATA[0]?.subItems[0];

  const handleToggleTopicExpand = (topicId: string) => {
    setExpandedTopicIds((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
      }
      return next;
    });
  };

  const handleSelectSubItem = (topicId: string, subItemId: string) => {
    setActiveSubItemId(subItemId);
    setExpandedTopicIds((prev) => {
      if (prev.has(topicId)) return prev;
      const next = new Set(prev);
      next.add(topicId);
      return next;
    });
  };

  const handleStartLearning = () => {
    setActiveSubItemId(initialSubItemId);
    setExpandedTopicIds(new Set(initialTopicId ? [initialTopicId] : []));
    setIsSidebarOpenMobile(false);
    setActiveView('viewer');
  };

  const handleGoHome = () => {
    setIsSidebarOpenMobile(false);
    setActiveView('landing');
  };

  const handleToggleComplete = (subItemId: string) => {
    setCompletedSubItemIds((prev) => {
      const next = new Set(prev);
      if (next.has(subItemId)) {
        next.delete(subItemId);
      } else {
        next.add(subItemId);
      }
      return next;
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const isCurrentCompleted = activeSubItem
    ? completedSubItemIds.has(activeSubItem.id)
    : false;

  if (activeView === 'landing') {
    return (
      <LandingPage
        selectedLanguage={selectedLanguage}
        onSelectLanguage={setSelectedLanguage}
        onStartLearning={handleStartLearning}
      />
    );
  }

  return (
    /* Single unified desktop workspace: full-height dark navy Sidebar on left + light workspace column on right */
    <div className="h-dvh w-screen overflow-hidden flex bg-[#F4F7FC]">
      <Sidebar
        topics={TOPICS_DATA}
        expandedTopicIds={expandedTopicIds}
        activeSubItemId={activeSubItem?.id ?? ''}
        completedSubItemIds={completedSubItemIds}
        completedCount={progress.completedCount}
        totalCount={progress.totalCount}
        progressPercent={progress.percent}
        isOpenMobile={isSidebarOpenMobile}
        isVisibleDesktop={isSidebarVisibleDesktop}
        onCloseMobile={() => setIsSidebarOpenMobile(false)}
        onHideDesktop={() => setIsSidebarVisibleDesktop(false)}
        onToggleTopicExpand={handleToggleTopicExpand}
        onSelectSubItem={handleSelectSubItem}
        onGoHome={handleGoHome}
      />

      {/* Right Workspace Column: single top bar + scrollable lesson canvas + clean footer */}
      <div className="flex-1 min-w-0 min-h-0 flex flex-col bg-[#F4F7FC]">
        <Header
          sessionNumber={activeTopic?.sessionNumber ?? 'Session 01'}
          activityTitle={activeSubItem?.title ?? 'Study Notes'}
          fontScale={fontScale}
          onDecreaseFont={() => setFontScale((prev) => stepFontScale(prev, -1))}
          onResetFont={() => setFontScale('md')}
          onIncreaseFont={() => setFontScale((prev) => stepFontScale(prev, 1))}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={setSelectedLanguage}
          isSidebarOpenMobile={isSidebarOpenMobile}
          onToggleSidebarMobile={() => setIsSidebarOpenMobile((prev) => !prev)}
          isSidebarVisibleDesktop={isSidebarVisibleDesktop}
          onToggleSidebarDesktop={() => setIsSidebarVisibleDesktop((prev) => !prev)}
        />

        {activeTopic && activeSubItem && (
          <ContentViewer
            scrollContainerRef={scrollContainerRef}
            topic={activeTopic}
            subItem={activeSubItem}
            fontScale={fontScale}
            selectedLanguage={selectedLanguage}
            onSelectLanguage={setSelectedLanguage}
            onPrint={handlePrint}
          />
        )}

        <Footer
          currentIndex={pagination.currentIndex}
          totalItems={pagination.total}
          isCurrentCompleted={isCurrentCompleted}
          onToggleComplete={() => {
            if (activeSubItem) {
              handleToggleComplete(activeSubItem.id);
            }
          }}
        />
      </div>
    </div>
  );
}
