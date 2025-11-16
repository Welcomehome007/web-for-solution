import React, { useMemo } from 'react';
import Button from './Button';
import useLocalStorage from '../hooks/useLocalStorage';
import { GameResults, StoredProgress } from '../types';
import { Award, Repeat, Share2 } from 'lucide-react';

interface ResultsPageProps {
  results: GameResults;
  onTryAgain: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ results, onTryAgain }) => {
  const [progress, setProgress] = useLocalStorage<StoredProgress>('go-no-go-progress', {
    longestStreak: 0,
    bestAccuracy: 0,
  });

  // FIX: Corrected accuracy calculation to handle division by zero and remove flawed logic.
  const accuracy = useMemo(() => {
    if (results.totalSignals === 0) {
      // If there were no GO signals, any tap is a false alarm. 100% if no false alarms.
      return results.falseAlarms > 0 ? 0 : 100;
    }

    const penaltyAccuracy = ( (results.hits - results.falseAlarms) / results.totalSignals) * 100;

    return Math.max(0, Math.round(penaltyAccuracy));
  }, [results]);

  React.useEffect(() => {
    const newProgress = { ...progress };
    if (results.longestStreak > progress.longestStreak) {
      newProgress.longestStreak = results.longestStreak;
    }
    if (accuracy > progress.bestAccuracy) {
      newProgress.bestAccuracy = accuracy;
    }
    setProgress(newProgress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [results, accuracy, setProgress]);

  const motivationalLine = useMemo(() => {
    if (accuracy >= 90) return "Excellent focus! You're in control.";
    if (accuracy >= 70) return "Great job! Keep training your control.";
    return "Good start! Consistency is key to improvement.";
  }, [accuracy]);
  
  const handleShare = () => {
    const shareText = `I scored ${accuracy}% accuracy with a streak of ${results.longestStreak} on the Go/No-Go Test! Train your focus here.`;
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: 'Go/No-Go Test Results',
        text: shareText,
        url: shareUrl,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      alert('Results copied to clipboard!');
    }
  };

  return (
    <div className="text-center p-6 max-w-lg mx-auto bg-gray-50 rounded-xl shadow-lg w-full">
      <h2 className="text-3xl font-bold text-slate-800 mb-2">Test Complete!</h2>
      <p className="text-slate-600 mb-6">{motivationalLine}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-slate-500">Accuracy</p>
          <p className="text-4xl font-bold text-slate-800">{accuracy}%</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-sm text-slate-500">Longest Streak</p>
          <p className="text-4xl font-bold text-slate-800">{results.longestStreak}</p>
        </div>
      </div>
      
      <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-lg mb-8">
        <h3 className="font-bold mb-2 flex items-center justify-center gap-2"><Award size={20}/> All-Time Bests</h3>
        <div className="flex justify-around">
            <div>
                <p className="text-sm">Longest Streak</p>
                <p className="text-xl font-semibold">{progress.longestStreak}</p>
            </div>
            <div>
                <p className="text-sm">Best Accuracy</p>
                <p className="text-xl font-semibold">{progress.bestAccuracy}%</p>
            </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button onClick={onTryAgain} className="flex items-center justify-center gap-2 w-full sm:w-auto">
            <Repeat size={20} /> Try Again
        </Button>
        <button onClick={handleShare} className="bg-slate-700 text-white font-bold py-3 px-8 rounded-lg text-lg flex items-center justify-center gap-2 transform transition-transform duration-200 hover:scale-105 active:scale-95 w-full sm:w-auto">
            <Share2 size={20} /> Share
        </button>
      </div>
    </div>
  );
};

export default ResultsPage;