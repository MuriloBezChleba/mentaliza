
import React from 'react';
import { UserRole } from '../types';
import { HomeIcon } from 'lucide-react';

interface HeaderProps {
    userRole: UserRole;
    onHomeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ userRole, onHomeClick }) => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10 p-4 border-b border-pink-500/30 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-400">
        Mentaliza
      </h1>
      {userRole !== UserRole.NONE && (
         <button 
         onClick={onHomeClick} 
         className="text-white hover:text-pink-400 transition-colors p-2 rounded-full hover:bg-white/10"
         aria-label="Voltar à seleção de perfil"
       >
         <HomeIcon size={24} />
       </button>
      )}
    </header>
  );
};

export default Header;