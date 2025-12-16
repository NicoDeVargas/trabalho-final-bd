import { useState } from 'react';
import { User, MenuData } from '../App';
import { LogOut, ArrowUpCircle, ArrowDownCircle, History, X } from 'lucide-react';
import { Calendar } from './Calendar';
import { MenuDetails } from './MenuDetails';
import { TransferModal } from './TransferModal';
import { HistoryModal } from './HistoryModal';

interface ConsumerPortalProps {
  user: User;
  menuData: MenuData;
  onLogout: () => void;
  onUpdateBalance: (newBalance: number) => void;
}

export function ConsumerPortal({ user, menuData, onLogout, onUpdateBalance }: ConsumerPortalProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
  };

  const handleCloseDetails = () => {
    setSelectedDate(null);
  };

  const handleTransfer = (amount: number) => {
    onUpdateBalance(user.balance - amount);
    setShowTransferModal(false);
  };

  const handleRecharge = (amount: number) => {
    onUpdateBalance(user.balance + amount);
    setShowRechargeModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-blue-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src={user.photo}
              alt={user.name}
              className="w-14 h-14 rounded-full border-4 border-white shadow-lg object-cover"
            />
            <div>
              <h2 className="text-white">{user.name}</h2>
              <p className="text-blue-200 text-sm">Portal do Consumidor</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-blue-200 text-sm">Saldo disponível</p>
              <p className="text-white text-2xl">
                R$ {user.balance.toFixed(2)}
              </p>
            </div>
            <button
              onClick={onLogout}
              className="p-2 hover:bg-blue-800 rounded-lg transition-colors"
              title="Sair"
            >
              <LogOut className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setShowRechargeModal(true)}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-3"
          >
            <ArrowUpCircle className="w-6 h-6" />
            <span>Recarregar</span>
          </button>
          <button
            onClick={() => setShowTransferModal(true)}
            className="flex-1 bg-blue-900 hover:bg-blue-800 text-white px-6 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-3"
          >
            <ArrowDownCircle className="w-6 h-6" />
            <span>Transferir</span>
          </button>
        </div>

        <button
          onClick={() => setShowHistoryModal(true)}
          className="w-full bg-slate-700 hover:bg-slate-600 text-white px-6 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-3 mb-8"
        >
          <History className="w-6 h-6" />
          <span>Histórico de Transações</span>
        </button>

        {/* Calendar Section */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h3 className="text-slate-800 text-2xl mb-6">Cardápio do Mês</h3>
          <Calendar menuData={menuData} onDateClick={handleDateClick} />
        </div>
      </div>

      {/* Modals */}
      {selectedDate && menuData[selectedDate] && (
        <MenuDetails
          date={selectedDate}
          menu={menuData[selectedDate]}
          onClose={handleCloseDetails}
        />
      )}

      {showTransferModal && (
        <TransferModal
          currentBalance={user.balance}
          onTransfer={handleTransfer}
          onClose={() => setShowTransferModal(false)}
        />
      )}

      {showRechargeModal && (
        <TransferModal
          currentBalance={user.balance}
          onTransfer={handleRecharge}
          onClose={() => setShowRechargeModal(false)}
          isRecharge
        />
      )}

      {showHistoryModal && (
        <HistoryModal onClose={() => setShowHistoryModal(false)} />
      )}
    </div>
  );
}
