
import React from 'react';
import { UserRole } from '../types';
import { Heart, User, Building, Briefcase } from 'lucide-react';

interface UserSelectionProps {
  onSelectRole: (role: UserRole) => void;
}

const RoleCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}> = ({ icon, title, description, onClick }) => (
  <button
    onClick={onClick}
    className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 text-left w-full h-full transform hover:-translate-y-2 transition-transform duration-300 hover:border-pink-500 hover:shadow-2xl hover:shadow-pink-500/10"
  >
    <div className="flex items-center gap-4 mb-3">
      <div className="bg-pink-500/20 text-pink-400 p-3 rounded-full">{icon}</div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
    <p className="text-gray-400">{description}</p>
  </button>
);

const UserSelection: React.FC<UserSelectionProps> = ({ onSelectRole }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-2">Bem-vindo ao Mentaliza</h2>
        <p className="text-lg text-gray-400">Reconectando caminhos, construindo futuros.</p>
        <p className="text-gray-500 mt-2">Selecione seu perfil para continuar.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        <RoleCard
          icon={<User size={24} />}
          title="Paciente"
          description="Inicie sua jornada de recuperação, acompanhe seu progresso e converse com seu apoio virtual."
          onClick={() => onSelectRole(UserRole.PATIENT)}
        />
        <RoleCard
          icon={<Heart size={24} />}
          title="Família / Ente Querido"
          description="Acompanhe a evolução, envie mensagens de apoio e fortaleça os laços de afeto."
          onClick={() => onSelectRole(UserRole.FAMILY)}
        />
        <RoleCard
          icon={<Building size={24} />}
          title="Clínica / Médico"
          description="Monitore o progresso dos pacientes e acesse relatórios detalhados de evolução."
          onClick={() => onSelectRole(UserRole.CLINIC)}
        />
        <RoleCard
          icon={<Briefcase size={24} />}
          title="Empresa Parceira"
          description="Ofereça oportunidades e ajude a reintegrar pessoas recuperadas ao mercado de trabalho."
          onClick={() => onSelectRole(UserRole.EMPLOYER)}
        />
      </div>
    </div>
  );
};

export default UserSelection;