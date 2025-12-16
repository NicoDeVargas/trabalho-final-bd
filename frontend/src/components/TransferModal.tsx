import { useState } from 'react';
import { X, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

interface TransferModalProps {
  currentBalance: number;
  onTransfer: (amount: number) => void;
  onClose: () => void;
  isRecharge?: boolean;
}

export function TransferModal({ currentBalance, onTransfer, onClose, isRecharge = false }: TransferModalProps) {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [userPassword, setUserPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Por favor, insira um valor válido');
      return;
    }

    if (!isRecharge && numAmount > currentBalance) {
      alert('Saldo insuficiente');
      return;
    }

    if (!isRecharge) {
      if (!recipient.trim()) {
        alert('Por favor, insira o destinatário');
        return;
      }
      
      if (!userPassword.trim()) {
        alert('Por favor, insira sua senha para confirmar');
        return;
      }
      
      // Mock password validation - in production this would be server-side
      if (userPassword !== '12345') {
        alert('Senha incorreta');
        return;
      }
    }

    onTransfer(numAmount);
    alert(isRecharge 
      ? `Recarga de R$ ${numAmount.toFixed(2)} realizada com sucesso!`
      : `Transferência de R$ ${numAmount.toFixed(2)} para ${recipient} realizada com sucesso!`
    );
  };

  const quickAmounts = [10, 20, 50, 100];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        {/* Header */}
        <div className={`${isRecharge ? 'bg-green-600' : 'bg-blue-900'} text-white p-6 flex items-center justify-between rounded-t-2xl`}>
          <div className="flex items-center gap-3">
            {isRecharge ? (
              <ArrowUpCircle className="w-8 h-8" />
            ) : (
              <ArrowDownCircle className="w-8 h-8" />
            )}
            <h3 className="text-2xl">{isRecharge ? 'Recarregar Saldo' : 'Transferir Saldo'}</h3>
          </div>
          <button
            onClick={onClose}
            className={`p-2 ${isRecharge ? 'hover:bg-green-700' : 'hover:bg-blue-800'} rounded-lg transition-colors`}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Current Balance */}
          <div className="bg-slate-50 p-4 rounded-lg">
            <p className="text-slate-600 text-sm">Saldo atual</p>
            <p className="text-slate-800 text-2xl">R$ {currentBalance.toFixed(2)}</p>
          </div>

          {/* Recipient (only for transfer) */}
          {!isRecharge && (
            <div>
              <label className="block text-slate-700 mb-2">
                Destinatário (Matrícula)
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Digite a matrícula do destinatário"
                required
              />
            </div>
          )}

          {/* User Password (only for transfer) */}
          {!isRecharge && (
            <div>
              <label className="block text-slate-700 mb-2">
                Sua Senha
              </label>
              <input
                type="password"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Digite sua senha para confirmar"
                required
              />
            </div>
          )}

          {/* Amount */}
          <div>
            <label className="block text-slate-700 mb-2">
              Valor (R$)
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 ${
                isRecharge ? 'focus:ring-green-600' : 'focus:ring-blue-900'
              }`}
              placeholder="0,00"
              required
            />
          </div>

          {/* Quick Amount Buttons */}
          <div>
            <p className="text-slate-700 text-sm mb-2">Valores rápidos</p>
            <div className="grid grid-cols-4 gap-2">
              {quickAmounts.map(quickAmount => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => setAmount(quickAmount.toString())}
                  className={`py-2 rounded-lg border-2 ${
                    isRecharge 
                      ? 'border-green-600 text-green-600 hover:bg-green-50'
                      : 'border-blue-900 text-blue-900 hover:bg-blue-50'
                  } transition-colors`}
                >
                  R$ {quickAmount}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`w-full ${
              isRecharge ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-900 hover:bg-blue-800'
            } text-white py-3 rounded-lg transition-colors`}
          >
            {isRecharge ? 'Confirmar Recarga' : 'Confirmar Transferência'}
          </button>
        </form>
      </div>
    </div>
  );
}