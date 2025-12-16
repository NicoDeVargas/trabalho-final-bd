import { useState } from 'react';
import { User, MenuData, MenuItem } from '../App';
import { LogOut, Calendar as CalendarIcon, Plus } from 'lucide-react';
import { MenuEditor } from './MenuEditor';
import { FoodManager } from './FoodManager';

interface AdminPortalProps {
  user: User;
  menuData: MenuData;
  onLogout: () => void;
  onUpdateMenu: (date: string, menu: MenuItem) => void;
}

export function AdminPortal({ user, menuData, onLogout, onUpdateMenu }: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<'menu' | 'food'>('menu');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src={user.photo}
              alt={user.name}
              className="w-14 h-14 rounded-full border-4 border-white shadow-lg object-cover"
            />
            <div>
              <h2 className="text-white">{user.name}</h2>
              <p className="text-slate-300 text-sm">Painel Administrativo</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
            title="Sair"
          >
            <LogOut className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-800 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-6 py-4 transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'menu'
                  ? 'bg-slate-700 text-white border-b-2 border-blue-500'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <CalendarIcon className="w-5 h-5" />
              <span>Alterar Cardápio</span>
            </button>
            <button
              onClick={() => setActiveTab('food')}
              className={`px-6 py-4 transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'food'
                  ? 'bg-slate-700 text-white border-b-2 border-blue-500'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Plus className="w-5 h-5" />
              <span>Adicionar Alimento</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'menu' ? (
          <MenuEditor menuData={menuData} onUpdateMenu={onUpdateMenu} />
        ) : (
          <FoodManager />
        )}
      </div>
    </div>
  );
}
