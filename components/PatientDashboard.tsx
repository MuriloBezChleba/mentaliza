
import React from 'react';
import Chatbot from './Chatbot';
import ProgressTracker from './ProgressTracker';

const PatientDashboard: React.FC = () => {
    const totalDays = 730; // 2 years
    const currentDay = 125; // Mock data

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold mb-6 text-center">Sua Jornada de Superação</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 flex flex-col gap-8">
            <ProgressTracker currentProgress={currentDay} total={totalDays} />
             <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                 <h3 className="text-xl font-semibold mb-3 text-pink-400">O Pote de Ouro</h3>
                 <p className="text-gray-300 mb-2">
                     Ao completar sua jornada de {totalDays} dias, você desbloqueia o benefício "Recomeço", uma bolsa de auxílio para apoiar sua reintegração social e financeira.
                 </p>
                 <p className="text-gray-400 text-sm">Continue firme, você está cada dia mais perto!</p>
             </div>
        </div>
        <div className="lg:col-span-2">
            <Chatbot />
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
