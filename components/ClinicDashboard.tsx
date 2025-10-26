
import React from 'react';
import { UserCheck, TrendingUp, AlertCircle, FileText } from 'lucide-react';

const patients = [
  { id: 1, name: 'João Silva', progress: 85, status: 'Em Progresso', statusColor: 'text-green-400' },
  { id: 2, name: 'Maria Oliveira', progress: 42, status: 'Requer Atenção', statusColor: 'text-yellow-400' },
  { id: 3, name: 'Carlos Pereira', progress: 95, status: 'Conclusão Próxima', statusColor: 'text-cyan-400' },
  { id: 4, name: 'Ana Costa', progress: 67, status: 'Em Progresso', statusColor: 'text-green-400' },
];

const ClinicDashboard: React.FC = () => {
  return (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Painel da Clínica</h2>
      
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg overflow-hidden">
        <div className="p-4 bg-gray-800 border-b border-gray-700 flex items-center justify-between">
           <h3 className="text-xl font-semibold">Pacientes Ativos</h3>
           <span className="text-sm text-gray-400">{patients.length} pacientes</span>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-900/50">
            <tr>
              <th className="p-4 font-semibold">Paciente</th>
              <th className="p-4 font-semibold">Progresso</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Ações</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(patient => (
              <tr key={patient.id} className="border-b border-gray-700 last:border-b-0 hover:bg-gray-800/60 transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-pink-500/30 flex items-center justify-center text-pink-400">
                    {patient.name.charAt(0)}
                  </div>
                  {patient.name}
                </td>
                <td className="p-4">
                  <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div className="bg-pink-500 h-2.5 rounded-full" style={{ width: `${patient.progress}%` }}></div>
                  </div>
                </td>
                <td className={`p-4 font-medium ${patient.statusColor}`}>
                  {patient.status}
                </td>
                <td className="p-4">
                  <button className="text-gray-400 hover:text-white p-2 rounded-md hover:bg-gray-700 transition-colors">
                    <FileText size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClinicDashboard;
