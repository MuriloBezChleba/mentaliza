
import React, { useState } from 'react';
import { Send, Heart, BarChart2 } from 'lucide-react';

const FamilyDashboard: React.FC = () => {
    const [message, setMessage] = useState('');
    const [sentMessages, setSentMessages] = useState<string[]>(['Estamos muito orgulhosos de você! Continue forte.']);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim()) {
            setSentMessages(prev => [...prev, message.trim()]);
            setMessage('');
        }
    };

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Acompanhamento e Apoio Familiar</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Progress Report Card */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <BarChart2 className="text-pink-400" size={24} />
            <h3 className="text-xl font-semibold text-white">Relatório de Progresso</h3>
          </div>
          <p className="text-gray-400 mb-4">Veja a evolução do seu ente querido na jornada.</p>
          <ul className="space-y-3 text-gray-300">
            <li className="flex justify-between"><span>Participação em Terapias:</span> <span className="font-bold text-green-400">Excelente</span></li>
            <li className="flex justify-between"><span>Estabilidade Emocional:</span> <span className="font-bold text-yellow-400">Boa</span></li>
            <li className="flex justify-between"><span>Engajamento Social:</span> <span className="font-bold text-green-400">Ótimo</span></li>
            <li className="flex justify-between"><span>Progresso Geral:</span> <span className="font-bold text-pink-400">78%</span></li>
          </ul>
        </div>
        
        {/* Send Message Card */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 flex flex-col">
           <div className="flex items-center gap-3 mb-4">
            <Heart className="text-pink-400" size={24} />
            <h3 className="text-xl font-semibold text-white">Envie uma Mensagem de Apoio</h3>
          </div>
           <div className="flex-grow overflow-y-auto mb-4 p-2 bg-gray-900/50 rounded-md space-y-2">
                {sentMessages.map((msg, index) => (
                    <div key={index} className="bg-pink-500/20 text-white p-2 rounded-lg text-sm">{msg}</div>
                ))}
            </div>
           <form onSubmit={handleSendMessage} className="flex gap-2">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escreva sua mensagem..."
              className="flex-grow bg-gray-700 border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            />
            <button type="submit" className="bg-pink-500 hover:bg-pink-600 text-white font-bold p-3 rounded-md transition-colors flex items-center justify-center">
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FamilyDashboard;
