import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { getFoods, createFood, deleteFood } from "../services/api";

interface Food {
  id: string; // O backend pode retornar id_alimento (number), vamos tratar
  name: string;
  category: string;
  calories?: number;
}

export function FoodManager() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("protein");
  const [calories, setCalories] = useState("");

  // 1. Carrega alimentos do Banco ao abrir a tela
  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const data = await getFoods();
      // Mapeia os dados do banco (id_alimento) para o formato do front (id)
      const formattedFoods = data.map((item: any) => ({
        id: item.id_alimento.toString(),
        name: item.nome,
        category: item.tipo,
        calories: item.calorias,
      }));
      setFoods(formattedFoods);
    } catch (error) {
      console.error("Erro ao carregar alimentos:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await createFood({
        nome: name,
        tipo: category,
        calorias: Number(calories),
      });

      alert("Alimento salvo no banco!");
      loadFoods(); // Recarrega a lista
      resetForm();
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar alimento");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja excluir este alimento?")) {
      try {
        await deleteFood(Number(id));
        loadFoods();
      } catch (error) {
        alert("Erro ao excluir");
      }
    }
  };

  const resetForm = () => {
    setName("");
    setCalories("");
    setShowForm(false);
  };

  const categories = [
    { value: "protein", label: "Proteína" },
    { value: "carb", label: "Carboidrato" },
    { value: "salad", label: "Salada" },
    { value: "fruit", label: "Fruta" },
    { value: "garnish", label: "Guarnição" },
  ];

  return (
    <div className="space-y-6">
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3"
        >
          <Plus className="w-6 h-6" />
          <span>Adicionar Novo Alimento</span>
        </button>
      )}

      {showForm && (
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h3 className="text-slate-800 text-2xl mb-6">Novo Alimento</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 mb-2">Nome</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-2">Categoria</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-700 mb-2">Calorias</label>
                <input
                  type="number"
                  value={calories}
                  onChange={(e) => setCalories(e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-blue-900 text-white py-3 rounded-lg"
              >
                Salvar
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 bg-slate-200 py-3 rounded-lg"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {foods.map((food) => (
          <div
            key={food.id}
            className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
          >
            <div>
              <p className="font-bold">{food.name}</p>
              <p className="text-sm text-gray-500">
                {food.category} - {food.calories} kcal
              </p>
            </div>
            <button
              onClick={() => handleDelete(food.id)}
              className="text-red-500 hover:bg-red-50 p-2 rounded"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
