import { X, History, ArrowUpCircle, ArrowDownCircle, ShoppingBag } from 'lucide-react';

interface HistoryModalProps {
  onClose: () => void;
}

interface Transaction {
  id: string;
  type: 'recharge' | 'transfer' | 'purchase';
  amount: number;
  description: string;
  date: string;
  time: string;
}

export function HistoryModal({ onClose }: HistoryModalProps) {
  // Mock transaction history
  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'purchase',
      amount: -15.00,
      description: 'Almoço - 15/01/2025',
      date: '15/01/2025',
      time: '12:30'
    },
    {
      id: '2',
      type: 'recharge',
      amount: 100.00,
      description: 'Recarga via PIX',
      date: '14/01/2025',
      time: '08:15'
    },
    {
      id: '3',
      type: 'transfer',
      amount: -20.00,
      description: 'Transferência para João Pedro (Mat. 67890)',
      date: '13/01/2025',
      time: '14:45'
    },
    {
      id: '4',
      type: 'purchase',
      amount: -15.00,
      description: 'Almoço - 12/01/2025',
      date: '12/01/2025',
      time: '12:25'
    },
    {
      id: '5',
      type: 'recharge',
      amount: 50.00,
      description: 'Recarga via Cartão',
      date: '10/01/2025',
      time: '09:00'
    }
  ];

  const getIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'recharge':
        return <ArrowUpCircle className="w-5 h-5 text-green-600" />;
      case 'transfer':
        return <ArrowDownCircle className="w-5 h-5 text-blue-600" />;
      case 'purchase':
        return <ShoppingBag className="w-5 h-5 text-orange-600" />;
    }
  };

  const getTypeLabel = (type: Transaction['type']) => {
    switch (type) {
      case 'recharge':
        return 'Recarga';
      case 'transfer':
        return 'Transferência';
      case 'purchase':
        return 'Compra';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-slate-700 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <History className="w-8 h-8" />
            <h3 className="text-2xl">Histórico de Transações</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Transactions List */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-3">
            {transactions.map(transaction => (
              <div
                key={transaction.id}
                className="bg-slate-50 rounded-lg p-4 hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="mt-1">
                      {getIcon(transaction.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-800">{transaction.description}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-slate-500">{transaction.date}</span>
                        <span className="text-xs text-slate-500">{transaction.time}</span>
                        <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded">
                          {getTypeLabel(transaction.type)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}R$ {Math.abs(transaction.amount).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-200">
          <button
            onClick={onClose}
            className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
