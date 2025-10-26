
import React from 'react';

interface ProgressTrackerProps {
  currentProgress: number;
  total: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentProgress, total }) => {
  const percentage = Math.round((currentProgress / total) * 100);
  const strokeDashoffset = 283 - (283 * percentage) / 100; // 283 is the circumference (2 * pi * 45)

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 flex flex-col items-center justify-center">
      <h3 className="text-xl font-semibold mb-4 text-white">Seu Progresso</h3>
      <div className="relative w-48 h-48">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            className="text-gray-700"
            strokeWidth="10"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
          />
          {/* Progress circle */}
          <circle
            className="text-pink-500"
            strokeWidth="10"
            strokeDasharray="283"
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
            style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.5s ease-in-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-white">{percentage}%</span>
          <span className="text-sm text-gray-400">Completo</span>
        </div>
      </div>
      <div className="text-center mt-4">
        <p className="text-lg text-gray-300">
            <span className="font-bold text-pink-400">{currentProgress}</span> de <span className="font-bold">{total}</span> dias
        </p>
        <p className="text-sm text-gray-500">Rumo ao seu "Pote de Ouro"</p>
      </div>
    </div>
  );
};

export default ProgressTracker;
