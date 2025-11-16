import React, { useState, useCallback } from 'react';
import HomePage from './components/HomePage';
import InstructionsPage from './components/InstructionsPage';
import IconSelectPage from './components/IconSelectPage';
import GamePage from './components/GamePage';
import ResultsPage from './components/ResultsPage';
import SciencePage from './components/SciencePage';
import { Page, SocialIcon as SocialIconType, GameResults } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedIcons, setSelectedIcons] = useState<SocialIconType[]>([]);
  const [lastGameResult, setLastGameResult] = useState<GameResults | null>(null);

  const handleStart = useCallback(() => {
    setCurrentPage(Page.Instructions);
  }, []);
  
  const handleInstructionsNext = useCallback(() => {
    setCurrentPage(Page.IconSelect);
  }, []);

  const handleIconSelect = useCallback((icon: SocialIconType) => {
    setSelectedIcons(prev => 
      prev.includes(icon)
        ? prev.filter(i => i !== icon)
        : [...prev, icon]
    );
  }, []);

  const handleStartGame = useCallback(() => {
    if (selectedIcons.length > 0) {
      setCurrentPage(Page.Game);
    }
  }, [selectedIcons]);
  
  const handleGameEnd = useCallback((results: GameResults) => {
    setLastGameResult(results);
    setCurrentPage(Page.Results);
  }, []);

  const handleTryAgain = useCallback(() => {
    setSelectedIcons([]);
    setLastGameResult(null);
    setCurrentPage(Page.IconSelect);
  }, []);

  const handleNavigateToScience = useCallback(() => {
    setCurrentPage(Page.Science);
  }, []);

  const handleBackToHome = useCallback(() => {
    setCurrentPage(Page.Home);
  }, []);
  
  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage onStart={handleStart} onNavigateToScience={handleNavigateToScience} />;
      case Page.Instructions:
        return <InstructionsPage onNext={handleInstructionsNext} />;
      case Page.IconSelect:
        return <IconSelectPage selectedIcons={selectedIcons} onIconSelect={handleIconSelect} onStartGame={handleStartGame} />;
      case Page.Game:
        if (selectedIcons.length > 0) {
          return <GamePage noGoIcons={selectedIcons} onGameEnd={handleGameEnd} />;
        }
        // Fallback if no icon is selected
        setCurrentPage(Page.IconSelect); 
        return null;
      case Page.Results:
        if (lastGameResult) {
          return <ResultsPage results={lastGameResult} onTryAgain={handleTryAgain} />;
        }
         // Fallback if no results
        setCurrentPage(Page.Home);
        return null;
      case Page.Science:
        return <SciencePage onBack={handleBackToHome} />;
      default:
        return <HomePage onStart={handleStart} onNavigateToScience={handleNavigateToScience} />;
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-800 flex flex-col items-center justify-center p-4 transition-all duration-300">
      {renderPage()}
    </main>
  );
};

export default App;