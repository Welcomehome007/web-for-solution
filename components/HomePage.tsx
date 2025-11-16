import React from 'react';
import Button from './Button';
import { Target } from 'lucide-react';

interface HomePageProps {
  onStart: () => void;
  onNavigateToScience: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStart, onNavigateToScience }) => {
  return (
    <div className="text-center flex flex-col items-center justify-center p-6 max-w-lg mx-auto">
      <div className="w-24 h-24 bg-gradient-to-br from-green-300 to-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
        <Target size={48} className="text-white" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
        Go/No-Go Test
      </h1>
      <p className="text-lg text-slate-600 mb-8">
        Train your impulse control by reacting — or not reacting — at the right time.
      </p>
      <Button onClick={onStart}>
        Start Test
      </Button>
      <button 
        onClick={onNavigateToScience} 
        className="mt-8 text-slate-500 hover:text-slate-700 transition-colors underline"
      >
        Learn about the science behind this test
      </button>
    </div>
  );
};

export default HomePage;