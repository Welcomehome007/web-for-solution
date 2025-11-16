import React from 'react';
import Button from './Button';
import { SocialIcon } from '../types';
import { SOCIAL_ICONS } from '../constants';

interface IconSelectPageProps {
  selectedIcons: SocialIcon[];
  onIconSelect: (icon: SocialIcon) => void;
  onStartGame: () => void;
}

const IconSelectPage: React.FC<IconSelectPageProps> = ({ selectedIcons, onIconSelect, onStartGame }) => {
  const icons = Object.keys(SOCIAL_ICONS) as SocialIcon[];

  return (
    <div className="text-center p-6 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 mb-4">Choose Your Distractions</h2>
      <p className="text-slate-600 mb-8">Tap one or more icons to select them as your "No-Go" signals.</p>
      
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-8">
        {icons.map((iconKey) => {
          const isSelected = selectedIcons.includes(iconKey);
          return (
            <button
              key={iconKey}
              onClick={() => onIconSelect(iconKey)}
              className={`p-4 border-2 rounded-xl flex items-center justify-center transition-all duration-200
                ${isSelected ? 'border-[#00ff66] scale-110 shadow-lg' : 'border-gray-200 hover:border-gray-400'}`}
              aria-label={`Select ${iconKey}`}
            >
              <div className="w-12 h-12">
                {SOCIAL_ICONS[iconKey]}
              </div>
            </button>
          );
        })}
      </div>

      <Button onClick={onStartGame} disabled={selectedIcons.length === 0}>
        Start Test
      </Button>
    </div>
  );
};

export default IconSelectPage;
