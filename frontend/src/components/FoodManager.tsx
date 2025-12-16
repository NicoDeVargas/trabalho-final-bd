import { useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';

interface Food {
  id: string;
  name: string;
  category: 'protein' | 'garnish' | 'carb' | 'salad' | 'fruit';
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
}

export function FoodManager() {
  const [foods, setFoods] = useState<Food[]>([
    { id: '1', name: 'Frango Grelhado', category: 'protein', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
    { id: '2', name: 'Arroz Branco', category: 'carb', calories: 130, protein: 2.7, carbs: 28, fat: 0.3 },
    { id: '3', name: 'Feijão Preto', category: 'carb', calories: 132, protein: 8.9, carbs: 23, fat: 0.5 },
    { id: '4', name: 'Alface', category: 'salad', calories: 5, protein: 0.5, carbs: 1, fat: 0.1 },
    { id: '5', name: 'Banana', category: 'fruit', calories: 89, protein: 1.1, carbs: 23, fat: 0.3 }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingFood, setEditingFood] = useState<Food | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Food['category']>('protein');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');

  const categories = [
    { value: 'protein', label: 'Proteína' },
    { value: 'garnish', label: 'Guarnição' },
    { value: 'carb', label: 'Carboidrato' },
    { value: 'salad', label: 'Salada' },
    { value: 'fruit', label: 'Fruta' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const food: Food = {
      id: editingFood ? editingFood.id : Date.now().toString(),
      name,
      category,
      calories: calories ? parseFloat(calories) : undefined,
      protein: protein ? parseFloat(protein) : undefined,
      carbs: carbs ? parseFloat(carbs) : undefined,
      fat: fat ? parseFloat(fat) : undefined
    };

    if (editingFood) {
      setFoods(foods.map(f => f.id === editingFood.id ? food : f));
      alert('Alimento atualizado com sucesso!');
    } else {
      setFoods([...foods, food]);
      alert('Alimento adicionado com sucesso!');
    }

    resetForm();
  };

  const resetForm = () => {
    setName('');
    setCategory('protein');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFat('');
    setEditingFood(null);
    setShowForm(false);
  };

  const handleEdit = (food: Food) => {
    setEditingFood(food);
    setName(food.name);
    setCategory(food.category);
    setCalories(food.calories?.toString() || '');
    setProtein(food.protein?.toString() || '');
    setCarbs(food.carbs?.toString() || '');
    setFat(food.fat?.toString() || '');
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este alimento?')) {
      setFoods(foods.filter(f => f.id !== id));
      alert('Alimento excluído com sucesso!');
    }
  };

  const getCategoryLabel = (category: Food['category']) => {
    return categories.find(c => c.value === category)?.label || category;
  };

  const groupedFoods = categories.reduce((acc, cat) => {
    acc[cat.value] = foods.filter(f => f.category === cat.value);
    return acc;
  }, {} as Record<string, Food[]>);

  return (
    <div className="space-y-6">
      {/* Add Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl flex items-center gap-3"
        >
          <Plus className="w-6 h-6" />
          <span>Adicionar Novo Alimento</span>
        </button>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h3 className="text-slate-800 text-2xl mb-6">
            {editingFood ? 'Editar Alimento' : 'Adicionar Novo Alimento'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 mb-2">
                  Nome do Alimento *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  placeholder="Ex: Frango Grelhado"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-2">
                  Categoria *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Food['category'])}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  required
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h4 className="text-slate-700 mb-4">Informação Nutricional (Opcional)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 text-sm mb-2">
                    Calorias (kcal)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="165"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-sm mb-2">
                    Proteínas (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={protein}
                    onChange={(e) => setProtein(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="31"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-sm mb-2">
                    Carboidratos (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={carbs}
                    onChange={(e) => setCarbs(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 text-sm mb-2">
                    Gorduras (g)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={fat}
                    onChange={(e) => setFat(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    placeholder="3.6"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-lg transition-colors"
              >
                {editingFood ? 'Atualizar' : 'Adicionar'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-3 rounded-lg transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Food List */}
      <div className="space-y-6">
        {categories.map(cat => {
          const categoryFoods = groupedFoods[cat.value];
          if (categoryFoods.length === 0) return null;

          return (
            <div key={cat.value} className="bg-white rounded-2xl shadow-2xl p-8">
              <h3 className="text-slate-800 text-xl mb-4">{cat.label}</h3>
              <div className="space-y-2">
                {categoryFoods.map(food => (
                  <div
                    key={food.id}
                    className="bg-slate-50 rounded-lg p-4 flex items-center justify-between hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="text-slate-800">{food.name}</p>
                      {food.calories && (
                        <p className="text-sm text-slate-600 mt-1">
                          {food.calories} kcal
                          {food.protein && ` • ${food.protein}g proteína`}
                          {food.carbs && ` • ${food.carbs}g carbs`}
                          {food.fat && ` • ${food.fat}g gordura`}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(food)}
                        className="p-2 hover:bg-blue-100 text-blue-900 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(food.id)}
                        className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                        title="Excluir"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
