
import React, { useState } from 'react';
import { UserRole } from './types';
import UserSelection from './components/UserSelection';
import PatientDashboard from './components/PatientDashboard';
import FamilyDashboard from './components/FamilyDashboard';
import ClinicDashboard from './components/ClinicDashboard';
import EmployerDashboard from './components/EmployerDashboard';
import Header from './components/Header';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>(UserRole.NONE);

  const renderDashboard = () => {
    switch (userRole) {
      case UserRole.PATIENT:
        return <PatientDashboard />;
      case UserRole.FAMILY:
        return <FamilyDashboard />;
      case UserRole.CLINIC:
        return <ClinicDashboard />;
      case UserRole.EMPLOYER:
        return <EmployerDashboard />;
      default:
        return <UserSelection onSelectRole={setUserRole} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header userRole={userRole} onHomeClick={() => setUserRole(UserRole.NONE)} />
      <main className="p-4 sm:p-6 lg:p-8">
        {renderDashboard()}
      </main>
    </div>
  );
};

export default App;
