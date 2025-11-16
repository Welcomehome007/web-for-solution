import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SocialIcon } from '../types';
import type { GameResults } from '../types';
import { 
  SOCIAL_ICONS, 
  GAME_DURATION_S, 
  GO_SIGNAL_VISIBLE_MS,
  NO_GO_SIGNAL_VISIBLE_MS,
  SIGNAL_GAP_MS,
  SIGNAL_GAP_VARIANCE_MS,
  GO_SIGNAL_PROBABILITY 
} from '../constants';
import Button from './Button';

interface GamePageProps {
  noGoIcons: SocialIcon[];
  onGameEnd: (results: GameResults) => void;
}

type Signal = 'GO' | 'NO_GO' | null;

const GamePage: React.FC<GamePageProps> = ({ noGoIcons, onGameEnd }) => {
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_S);
  const [currentSignal, setCurrentSignal] = useState<Signal>(null);
  const [currentNoGoIcon, setCurrentNoGoIcon] = useState<SocialIcon | null>(null);
  const [hits, setHits] = useState(0);
  const [falseAlarms, setFalseAlarms] = useState(0);
  const [totalGoSignals, setTotalGoSignals] = useState(0);
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [isGameRunning, setIsGameRunning] = useState(false);

  const gameLoopTimeout = useRef<number | null>(null);
  const signalTimeout = useRef<number | null>(null);

  // FIX: Use a ref to store latest results to stabilize the endGame callback.
  // This prevents the timer's useEffect from resetting unnecessarily.
  const resultsRef = useRef({ hits, falseAlarms, totalGoSignals, streak, longestStreak });
  useEffect(() => {
    resultsRef.current = { hits, falseAlarms, totalGoSignals, streak, longestStreak };
  }, [hits, falseAlarms, totalGoSignals, streak, longestStreak]);

  const endGame = useCallback(() => {
    setIsGameRunning(false);
    if (gameLoopTimeout.current) clearTimeout(gameLoopTimeout.current);
    if (signalTimeout.current) clearTimeout(signalTimeout.current);
    setCurrentSignal(null);
    setCurrentNoGoIcon(null);

    const finalResults = resultsRef.current;
    onGameEnd({
      hits: finalResults.hits,
      misses: finalResults.totalGoSignals - finalResults.hits,
      falseAlarms: finalResults.falseAlarms,
      totalSignals: finalResults.totalGoSignals,
      finalStreak: finalResults.streak,
      longestStreak: finalResults.longestStreak,
    });
  }, [onGameEnd]);
  
  useEffect(() => {
    if (!isGameRunning) return;
    if (timeLeft <= 0) {
      endGame();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, isGameRunning, endGame]);


  const runGameLoop = useCallback(() => {
    const nextSignal: Signal = Math.random() < GO_SIGNAL_PROBABILITY ? 'GO' : 'NO_GO';
    
    let visibleMs: number;

    if (nextSignal === 'GO') {
        setTotalGoSignals(prev => prev + 1);
        setCurrentNoGoIcon(null);
        visibleMs = GO_SIGNAL_VISIBLE_MS;
    } else { // 'NO_GO'
        if (noGoIcons.length > 0) {
            const randomIndex = Math.floor(Math.random() * noGoIcons.length);
            setCurrentNoGoIcon(noGoIcons[randomIndex]);
        }
        visibleMs = NO_GO_SIGNAL_VISIBLE_MS;
    }
    
    setCurrentSignal(nextSignal);

    signalTimeout.current = window.setTimeout(() => {
      setCurrentSignal(null);
      setCurrentNoGoIcon(null);
    }, visibleMs);

    const randomizedGap = SIGNAL_GAP_MS + (Math.random() * SIGNAL_GAP_VARIANCE_MS) - (SIGNAL_GAP_VARIANCE_MS / 2);

    gameLoopTimeout.current = window.setTimeout(() => {
      runGameLoop();
    }, visibleMs + randomizedGap);
  }, [noGoIcons]);

  useEffect(() => {
    // Start game after a brief countdown/delay
    const startTimeout = setTimeout(() => {
      setIsGameRunning(true);
      runGameLoop();
    }, 1000);

    return () => {
      clearTimeout(startTimeout);
      if (gameLoopTimeout.current) clearTimeout(gameLoopTimeout.current);
      if (signalTimeout.current) clearTimeout(signalTimeout.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runGameLoop]);

  const handleGoClick = () => {
    if (!isGameRunning || !currentSignal) {
        // Clicked when nothing was showing
        setStreak(0);
        setFalseAlarms(prev => prev + 1);
        return;
    };

    if (currentSignal === 'GO') {
      setHits(prev => prev + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
      }
    } else { // NO_GO
      setFalseAlarms(prev => prev + 1);
      setStreak(0);
    }
  };

  const renderSignal = () => {
    if (!currentSignal) return <div className="w-40 h-40" />;

    if (currentSignal === 'GO') {
      return (
        <div className="w-40 h-40 bg-[#00ff66] rounded-full transition-opacity duration-100 opacity-100 animate-pulse"></div>
      );
    }
    
    if (currentSignal === 'NO_GO' && currentNoGoIcon) {
        return (
          <div className="w-40 h-40 transition-opacity duration-100 opacity-100">
            {SOCIAL_ICONS[currentNoGoIcon]}
          </div>
        );
    }
    
    return <div className="w-40 h-40" />;
  };

  return (
    <div className="flex flex-col items-center justify-between h-full w-full max-w-md mx-auto p-4 text-center">
        <header className="w-full flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800">GO/NO-GO Test</h1>
            <div className="text-2xl font-bold text-slate-600 bg-gray-100 px-4 py-2 rounded-lg">{timeLeft}s</div>
        </header>

        <div className="flex-grow flex items-center justify-center my-8">
            {renderSignal()}
        </div>

        <div className="w-full">
            <Button onClick={handleGoClick} disabled={!isGameRunning} className="w-full md:w-auto">
                GO
            </Button>
        </div>
    </div>
  );
};

export default GamePage;