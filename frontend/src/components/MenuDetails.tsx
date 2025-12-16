import { MenuItem } from '../App';
import { X, Utensils } from 'lucide-react';

interface MenuDetailsProps {
  date: string;
  menu: MenuItem;
  onClose: () => void;
}

export function MenuDetails({ date, menu, onClose }: MenuDetailsProps) {
  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-blue-900 text-white p-6 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <Utensils className="w-8 h-8" />
            <div>
              <h3 className="text-2xl">Cardápio do Dia</h3>
              <p className="text-blue-200">{formatDate(date)}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-blue-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Menu Content */}
        <div className="p-6 space-y-6">
          {/* Protein */}
          <div className="border-b border-slate-200 pb-4">
            <h4 className="text-slate-600 text-sm mb-2">Proteína</h4>
            <p className="text-slate-800 text-lg">{menu.protein}</p>
          </div>

          {/* Garnish */}
          <div className="border-b border-slate-200 pb-4">
            <h4 className="text-slate-600 text-sm mb-2">Guarnição</h4>
            <p className="text-slate-800 text-lg">{menu.garnish}</p>
          </div>

          {/* Carbs */}
          <div className="border-b border-slate-200 pb-4">
            <h4 className="text-slate-600 text-sm mb-2">Carboidratos</h4>
            <ul className="space-y-1">
              {menu.carbs.map((carb, index) => (
                <li key={index} className="text-slate-800 text-lg flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-900 rounded-full" />
                  {carb}
                </li>
              ))}
            </ul>
          </div>

          {/* Salads */}
          <div className="border-b border-slate-200 pb-4">
            <h4 className="text-slate-600 text-sm mb-2">Saladas</h4>
            <ul className="grid grid-cols-2 gap-2">
              {menu.salads.map((salad, index) => (
                <li key={index} className="text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-600 rounded-full" />
                  {salad}
                </li>
              ))}
            </ul>
          </div>

          {/* Fruit */}
          <div className="border-b border-slate-200 pb-4">
            <h4 className="text-slate-600 text-sm mb-2">Fruta</h4>
            <p className="text-slate-800 text-lg">{menu.fruit}</p>
          </div>

          {/* Nutritional Info */}
          {menu.nutritionalInfo && (
            <div className="bg-slate-50 rounded-xl p-6">
              <h4 className="text-slate-800 mb-4">Informação Nutricional</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-slate-600 text-sm">Calorias</p>
                  <p className="text-slate-800 text-2xl">{menu.nutritionalInfo.calories} kcal</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-slate-600 text-sm">Proteínas</p>
                  <p className="text-slate-800 text-2xl">{menu.nutritionalInfo.protein}g</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-slate-600 text-sm">Carboidratos</p>
                  <p className="text-slate-800 text-2xl">{menu.nutritionalInfo.carbs}g</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-slate-600 text-sm">Gorduras</p>
                  <p className="text-slate-800 text-2xl">{menu.nutritionalInfo.fat}g</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-lg transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
