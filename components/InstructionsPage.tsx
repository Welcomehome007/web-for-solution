import React from 'react';
import Button from './Button';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { GAME_DURATION_S } from '../constants';

interface InstructionsPageProps {
  onNext: () => void;
}

const InstructionItem: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
    <li className="flex items-center space-x-4 mb-4 text-left">
        <div className="flex-shrink-0 text-[#00ff66]">{icon}</div>
        <span className="text-slate-700 md:text-lg">{text}</span>
    </li>
);

const InstructionsPage: React.FC<InstructionsPageProps> = ({ onNext }) => {
  return (
    <div className="text-center p-6 max-w-lg mx-auto bg-gray-50 rounded-xl shadow-md">
      <h2 className="text-3xl font-bold text-slate-800 mb-6">How to Play</h2>
      <ul className="mb-8 inline-block">
        <InstructionItem
            icon={<CheckCircle size={32} />}
            text="Tap the circle when you see the green Go icon."
        />
        <InstructionItem
            icon={<XCircle size={32} />}
            text="Do not react when any other icons appear."
        />
        <InstructionItem
            icon={<Clock size={32} />}
            // FIX: Use GAME_DURATION_S constant instead of hardcoded value.
            text={`You have ${GAME_DURATION_S} seconds to test your focus.`}
        />
      </ul>
      <Button onClick={onNext}>
        Next
      </Button>
    </div>
  );
};

export default InstructionsPage;