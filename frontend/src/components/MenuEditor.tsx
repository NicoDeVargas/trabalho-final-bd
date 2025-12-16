import { useState } from 'react';
import { MenuData, MenuItem } from '../App';
import { Calendar, Save, Plus, Trash2 } from 'lucide-react';

interface MenuEditorProps {
  menuData: MenuData;
  onUpdateMenu: (date: string, menu: MenuItem) => void;
}

export function MenuEditor({ menuData, onUpdateMenu }: MenuEditorProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [protein, setProtein] = useState('');
  const [garnish, setGarnish] = useState('');
  const [carb1, setCarb1] = useState('');
  const [carb2, setCarb2] = useState('');
  const [salad1, setSalad1] = useState('');
  const [salad2, setSalad2] = useState('');
  const [salad3, setSalad3] = useState('');
  const [salad4, setSalad4] = useState('');
  const [fruit, setFruit] = useState('');
  const [calories, setCalories] = useState('');
  const [proteinGrams, setProteinGrams] = useState('');
  const [carbsGrams, setCarbsGrams] = useState('');
  const [fatGrams, setFatGrams] = useState('');

  const loadMenuForDate = (date: string) => {
    const menu = menuData[date];
    if (menu) {
      setProtein(menu.protein);
      setGarnish(menu.garnish);
      setCarb1(menu.carbs[0] || '');
      setCarb2(menu.carbs[1] || '');
      setSalad1(menu.salads[0] || '');
      setSalad2(menu.salads[1] || '');
      setSalad3(menu.salads[2] || '');
      setSalad4(menu.salads[3] || '');
      setFruit(menu.fruit);
      if (menu.nutritionalInfo) {
        setCalories(menu.nutritionalInfo.calories.toString());
        setProteinGrams(menu.nutritionalInfo.protein.toString());
        setCarbsGrams(menu.nutritionalInfo.carbs.toString());
        setFatGrams(menu.nutritionalInfo.fat.toString());
      }
    } else {
      clearForm();
    }
  };

  const clearForm = () => {
    setProtein('');
    setGarnish('');
    setCarb1('');
    setCarb2('');
    setSalad1('');
    setSalad2('');
    setSalad3('');
    setSalad4('');
    setFruit('');
    setCalories('');
    setProteinGrams('');
    setCarbsGrams('');
    setFatGrams('');
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value;
    setSelectedDate(date);
    loadMenuForDate(date);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate) {
      alert('Por favor, selecione uma data');
      return;
    }

    const menu: MenuItem = {
      protein,
      garnish,
      carbs: [carb1, carb2].filter(Boolean),
      salads: [salad1, salad2, salad3, salad4].filter(Boolean),
      fruit,
      nutritionalInfo: calories && proteinGrams && carbsGrams && fatGrams ? {
        calories: parseFloat(calories),
        protein: parseFloat(proteinGrams),
        carbs: parseFloat(carbsGrams),
        fat: parseFloat(fatGrams)
      } : undefined
    };

    onUpdateMenu(selectedDate, menu);
    alert('Cardápio salvo com sucesso!');
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-8 h-8 text-blue-900" />
        <h3 className="text-slate-800 text-2xl">Alterar Cardápio</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Date Selection */}
        <div>
          <label className="block text-slate-700 mb-2">
            Selecionar Data
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
            required
          />
        </div>

        {selectedDate && (
          <>
            {/* Protein */}
            <div>
              <label className="block text-slate-700 mb-2">
                Proteína *
              </label>
              <input
                type="text"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Ex: Frango Grelhado"
                required
              />
            </div>

            {/* Garnish */}
            <div>
              <label className="block text-slate-700 mb-2">
                Guarnição *
              </label>
              <input
                type="text"
                value={garnish}
                onChange={(e) => setGarnish(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Ex: Batata Corada"
                required
              />
            </div>

            {/* Carbs */}
            <div>
              <label className="block text-slate-700 mb-2">
                Carboidratos (2 opções) *
              </label>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  value={carb1}
                  onChange={(e) => setCarb1(e.target.value)}
                  className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Ex: Arroz Branco"
                  required
                />
                <input
                  type="text"
                  value={carb2}
                  onChange={(e) => setCarb2(e.target.value)}
                  className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Ex: Feijão Preto"
                  required
                />
              </div>
            </div>

            {/* Salads */}
            <div>
              <label className="block text-slate-700 mb-2">
                Saladas (4 opções) *
              </label>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  value={salad1}
                  onChange={(e) => setSalad1(e.target.value)}
                  className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Ex: Alface"
                  required
                />
                <input
                  type="text"
                  value={salad2}
                  onChange={(e) => setSalad2(e.target.value)}
                  className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Ex: Tomate"
                  required
                />
                <input
                  type="text"
                  value={salad3}
                  onChange={(e) => setSalad3(e.target.value)}
                  className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Ex: Cenoura"
                  required
                />
                <input
                  type="text"
                  value={salad4}
                  onChange={(e) => setSalad4(e.target.value)}
                  className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Ex: Beterraba"
                  required
                />
              </div>
            </div>

            {/* Fruit */}
            <div>
              <label className="block text-slate-700 mb-2">
                Fruta *
              </label>
              <input
                type="text"
                value={fruit}
                onChange={(e) => setFruit(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Ex: Banana"
                required
              />
            </div>

            {/* Nutritional Info */}
            <div className="border-t border-slate-200 pt-6">
              <h4 className="text-slate-700 mb-4">Informação Nutricional (Opcional)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 text-sm mb-2">
                    Calorias (kcal)
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="650"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-sm mb-2">
                    Proteínas (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={proteinGrams}
                    onChange={(e) => setProteinGrams(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="45"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-sm mb-2">
                    Carboidratos (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={carbsGrams}
                    onChange={(e) => setCarbsGrams(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="75"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-sm mb-2">
                    Gorduras (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={fatGrams}
                    onChange={(e) => setFatGrams(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="15"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-lg transition-colors flex items-center justify-center gap-3 text-lg"
            >
              <Save className="w-6 h-6" />
              <span>Salvar Cardápio</span>
            </button>
          </>
        )}
      </form>
    </div>
  );
}
