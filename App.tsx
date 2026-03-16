
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from './constants';
import { Vehicle, VehicleStatus, RefurbStep, Dealer, Role, User, ProcessStatus } from './types';
import Dashboard from './components/Dashboard';
import VehicleManagement from './components/VehicleManagement';
import VehicleProcess from './components/VehicleProcess';
import RevertProcess from './components/RevertProcess';
import ProcessMaster from './components/ProcessMaster';
import DealerManagement from './components/DealerManagement';
import RoleManagement from './components/RoleManagement';
import UserManagement from './components/UserManagement';
import Notifications from './components/Notifications';
import AccountSettings from './components/AccountSettings';
import { Menu, X, LogOut, ChevronRight, LucideProps } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  
  // System Management State - 8 main workflow statuses with In/Out pairs
  const [processStatuses, setProcessStatuses] = useState<ProcessStatus[]>([
    { id: '1', label: 'Sourcing Dealer', order: 1, color: 'orange', description: 'Vehicle sourcing from dealer (In/Out workflow)' },
    { id: '2', label: 'T-Sure', order: 2, color: 'blue', description: 'T-Sure processing stage (In/Out workflow)' },
    { id: '3', label: 'TBK BP', order: 3, color: 'yellow', description: 'Body & Paint at TBK (In/Out workflow)' },
    { id: '4', label: 'TBK GJ', order: 4, color: 'red', description: 'General Job at TBK (In/Out workflow)' },
    { id: '5', label: 'TBK PMS', order: 5, color: 'green', description: 'Periodic Maintenance at TBK (In/Out workflow)' },
    { id: '6', label: 'QC/COMPLETION/BILLING', order: 6, color: 'purple', description: 'Quality Control and Billing (In/Out workflow)' },
    { id: '7', label: 'MMC', order: 7, color: 'amber', description: 'MMC/ProCare processing (In/Out workflow)' },
    { id: '8', label: 'Display', order: 8, color: 'emerald', description: 'Vehicle display/showroom (In/Out workflow)' }
  ]);

  const [dealers, setDealers] = useState<Dealer[]>([
    { id: 'd1', name: 'T-Sure Jakarta Central', code: 'JKT01', location: 'Jakarta' },
    { id: 'd2', name: 'T-Sure Surabaya West', code: 'SBY02', location: 'Surabaya' }
  ]);
  
  const [roles, setRoles] = useState<Role[]>([
    { id: 'r1', name: 'Administrator', permissions: ['all'] },
    { id: 'r2', name: 'Fleet Manager', permissions: ['view_dashboard', 'manage_vehicles', 'process_tracking'] },
    { id: 'r3', name: 'Dealer Operator', permissions: ['view_dashboard', 'process_tracking'] }
  ]);
  
  const [users, setUsers] = useState<User[]>([
    { id: 'u1', name: 'John Doe', email: 'john@tsure.com', roleId: 'r1', dealerId: 'd1', status: 'Active' },
    { id: 'u2', name: 'Jane Smith', email: 'jane@tsure.com', roleId: 'r2', dealerId: 'd2', status: 'Active' }
  ]);

  // Initial dummy data
  useEffect(() => {
    const mockVehicles: Vehicle[] = [
      {
        id: '1',
        vin: '1HGCM82633A',
        engineNumber: 'ENG1234567890ABCD',
        licensePlate: 'B 1234 ABC',
        make: 'Honda',
        model: 'Accord',
        year: 2021,
        color: 'Crystal Black',
        currentStatus: 'Sourcing Dealer In',
        refurbStepsCompleted: [],
        history: [{ timestamp: new Date().toISOString(), status: 'Sourcing Dealer In', user: 'Admin', note: 'Initial sourcing from dealer' }],
        qrCode: 'QR_VEH_1',
        imageUrls: ['https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?auto=format&fit=crop&q=80&w=400']
      },
      {
        id: '2',
        vin: 'JN1AZ4EH6HM',
        engineNumber: 'VRE9876543210ZYXW',
        licensePlate: 'D 8888 TS',
        make: 'Nissan',
        model: 'Z',
        year: 2023,
        color: 'Ikazuchi Yellow',
        currentStatus: 'TBK BP In',
        refurbStepsCompleted: [RefurbStep.BP, RefurbStep.PMS],
        history: [{ timestamp: new Date().toISOString(), status: 'TBK BP In', user: 'Admin', note: 'Body and Paint work started' }],
        qrCode: 'QR_VEH_2',
        imageUrls: ['https://images.unsplash.com/photo-1617469767053-d3b508a0d822?auto=format&fit=crop&q=80&w=400']
      }
    ];
    setVehicles(mockVehicles);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard vehicles={vehicles} />;
      case 'management': return <VehicleManagement vehicles={vehicles} setVehicles={setVehicles} />;
      case 'process': return <VehicleProcess vehicles={vehicles} setVehicles={setVehicles} processStatuses={processStatuses} />;
      case 'revert': return <RevertProcess vehicles={vehicles} setVehicles={setVehicles} />;
      case 'process_master': return <ProcessMaster statuses={processStatuses} setStatuses={setProcessStatuses} />;
      case 'dealer_mgmt': return <DealerManagement dealers={dealers} setDealers={setDealers} />;
      case 'role_mgmt': return <RoleManagement roles={roles} setRoles={setRoles} />;
      case 'user_mgmt': return <UserManagement users={users} setUsers={setUsers} dealers={dealers} roles={roles} />;
      case 'notifications': return <Notifications />;
      case 'account': return <AccountSettings />;
      default: return <Dashboard vehicles={vehicles} />;
    }
  };

  const activeNavItem = NAV_ITEMS.find(i => i.id === activeTab);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans select-none">
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed lg:relative z-50 h-full w-[280px] bg-slate-900 text-white flex-shrink-0 transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black shadow-lg shadow-indigo-500/20">T</div>
              <h1 className="text-xl font-bold tracking-tight">T-Sure <span className="text-indigo-400">System</span></h1>
            </div>
            <button 
              onClick={() => setSidebarOpen(false)} 
              className="lg:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto no-scrollbar">
            <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Main Navigation</p>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all group ${
                  activeTab === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="font-semibold text-sm">{item.label}</span>
                </div>
                {activeTab !== item.id && <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800">
            <button className="w-full flex items-center gap-3 px-4 py-3.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all active:scale-95">
              <LogOut size={20} />
              <span className="font-semibold text-sm">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 flex-shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors active:scale-90"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-base md:text-lg font-bold text-slate-900 truncate max-w-[150px] md:max-w-none">
              {activeNavItem?.label}
            </h2>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold text-slate-900">John Doe</p>
              <p className="text-[10px] font-medium text-slate-500">Fleet Administrator</p>
            </div>
            <button 
              onClick={() => setActiveTab('account')}
              className="w-10 h-10 bg-slate-100 rounded-full border-2 border-white shadow-sm overflow-hidden active:scale-90 transition-transform"
            >
              <img src="https://picsum.photos/100" alt="Profile" className="w-full h-full object-cover" />
            </button>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-50/50 -webkit-overflow-scrolling-touch">
          <div className="w-full max-w-7xl mx-auto p-4 md:p-8 pb-24 md:pb-8">
            {renderContent()}
          </div>
        </section>

        <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-t border-slate-200 flex items-center justify-around px-2 pb-safe z-40">
          {NAV_ITEMS.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${
                activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'
              }`}
            >
              {React.cloneElement(item.icon as React.ReactElement<LucideProps>, { size: 20 })}
              <span className="text-[9px] font-bold mt-1 truncate w-full text-center">
                {item.id === 'dashboard' ? 'Home' : item.label.split(' ')[1] || item.label}
              </span>
              {activeTab === item.id && <div className="absolute top-0 w-8 h-1 bg-indigo-600 rounded-b-full" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
