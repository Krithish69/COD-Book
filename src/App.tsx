import { useState, useEffect } from 'react';
import { Book, Menu, X, Sun, Moon, ChevronLeft, ChevronRight, Home, BookOpen, Download } from 'lucide-react';
import { chapters } from './data/chapters';
import ContentRenderer from './components/ContentRenderer';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const savedProgress = localStorage.getItem('ebookProgress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    const sectionId = `${chapters[currentChapter].id}-${chapters[currentChapter].sections[currentSection].id}`;
    const newProgress = { ...progress, [sectionId]: true };
    setProgress(newProgress);
    localStorage.setItem('ebookProgress', JSON.stringify(newProgress));
  }, [currentChapter, currentSection]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', !darkMode ? 'dark' : 'light');
  };

  const goToSection = (chapterIdx: number, sectionIdx: number) => {
    setCurrentChapter(chapterIdx);
    setCurrentSection(sectionIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    const chapter = chapters[currentChapter];
    if (currentSection < chapter.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else if (currentChapter < chapters.length - 1) {
      setCurrentChapter(currentChapter + 1);
      setCurrentSection(0);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    } else if (currentChapter > 0) {
      setCurrentChapter(currentChapter - 1);
      setCurrentSection(chapters[currentChapter - 1].sections.length - 1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    window.print();
  };

  const totalSections = chapters.reduce((sum, ch) => sum + ch.sections.length, 0);
  const completedSections = Object.keys(progress).length;
  const progressPercentage = Math.round((completedSections / totalSections) * 100);

  const chapter = chapters[currentChapter];
  const section = chapter.sections[currentSection];

  const hasPrevious = currentChapter > 0 || currentSection > 0;
  const hasNext = currentChapter < chapters.length - 1 || currentSection < chapter.sections.length - 1;

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <aside
          className={`fixed lg:sticky top-0 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 z-40 ${
            sidebarOpen ? 'w-80' : 'w-0 lg:w-20'
          } overflow-hidden`}
        >
          <div className="h-full flex flex-col">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              {sidebarOpen && (
                <div className="flex items-center gap-2">
                  <Book className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">System Design</h1>
                </div>
              )}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                {sidebarOpen ? (
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                ) : (
                  <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                )}
              </button>
            </div>

            {sidebarOpen && (
              <>
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Progress: {progressPercentage}%
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                  {chapters.map((ch, chIdx) => (
                    <div key={ch.id} className="space-y-1">
                      <div className="font-semibold text-gray-800 dark:text-gray-100 text-sm py-2">
                        {ch.title}
                      </div>
                      {ch.sections.map((sec, secIdx) => {
                        const sectionId = `${ch.id}-${sec.id}`;
                        const isCompleted = progress[sectionId];
                        const isActive = chIdx === currentChapter && secIdx === currentSection;

                        return (
                          <button
                            key={sec.id}
                            onClick={() => goToSection(chIdx, secIdx)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                              isActive
                                ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-2 h-2 rounded-full ${
                                  isCompleted ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                                }`}
                              />
                              <span className="flex-1">{sec.title}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </nav>
              </>
            )}
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-h-screen">
          <header className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-30 print:hidden">
            <div className="flex items-center justify-between px-4 lg:px-8 py-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Chapter {currentChapter + 1} - Section {currentSection + 1}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  title="Print/Export"
                >
                  <Download className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5 text-gray-300" />
                  ) : (
                    <Moon className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 lg:px-8 py-8 max-w-5xl mx-auto w-full">
            <div className="mb-8">
              <div className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-2">
                {chapter.title}
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                {section.title}
              </h2>
            </div>

            <ContentRenderer content={section.content} />

            <div className="mt-12 flex justify-between items-center border-t border-gray-200 dark:border-gray-700 pt-8 print:hidden">
              <button
                onClick={handlePrevious}
                disabled={!hasPrevious}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  hasPrevious
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                Previous
              </button>

              <button
                onClick={() => goToSection(0, 0)}
                className="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                title="Back to start"
              >
                <Home className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>

              <button
                onClick={handleNext}
                disabled={!hasNext}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  hasNext
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                }`}
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </main>

          <footer className="border-t border-gray-200 dark:border-gray-700 px-8 py-6 text-center text-sm text-gray-600 dark:text-gray-400 print:hidden">
            <p>Interactive eBook: System Design Fundamentals</p>
            <p className="mt-1">Signed Number Representation & Logic Gates</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
