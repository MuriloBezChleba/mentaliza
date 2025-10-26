
import React from 'react';
import { Award, Briefcase, Mail } from 'lucide-react';

const candidates = [
  { name: 'Ricardo Mendes', skills: ['Logística', 'Organização', 'Proatividade'], program: 'Elo de Oportunidades' },
  { name: 'Juliana Alves', skills: ['Atendimento ao Cliente', 'Comunicação', 'Empatia'], program: 'Recomeçar' },
  { name: 'Fernando Lima', skills: ['Marcenaria', 'Trabalho Manual', 'Detalhes'], program: 'Elo de Oportunidades' },
];

const EmployerDashboard: React.FC = () => {
  return (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-2">Programa Mão de Obra Qualificada</h2>
        <p className="text-gray-400">Conecte sua empresa a profissionais dedicados e prontos para um novo começo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {candidates.map((candidate, index) => (
          <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 flex flex-col transform hover:-translate-y-1 transition-transform duration-300">
            <div className="flex-grow">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-xl font-bold text-pink-400">
                        {candidate.name.charAt(0)}
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">{candidate.name}</h3>
                        <p className="text-sm text-pink-400">{candidate.program}</p>
                    </div>
                </div>
                
                <div className="mb-4">
                    <h4 className="font-semibold text-gray-300 mb-2">Habilidades Principais:</h4>
                    <div className="flex flex-wrap gap-2">
                        {candidate.skills.map(skill => (
                            <span key={skill} className="bg-gray-700 text-gray-300 text-xs font-medium px-2.5 py-1 rounded-full">{skill}</span>
                        ))}
                    </div>
                </div>
            </div>

            <button className="w-full mt-4 bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-4 rounded-md transition-colors flex items-center justify-center gap-2">
              <Mail size={16} />
              Entrar em Contato
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployerDashboard;
