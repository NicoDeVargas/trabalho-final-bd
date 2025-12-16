import { useState } from 'react';
import { Plus, Trash2, ShoppingCart, Edit2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Product } from '../../App';

interface StockManagementProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onRemoveProduct: (productId: string) => void;
  onUpdateProduct: (productId: string, updates: Partial<Product>) => void;
  onRegisterSale: (productId: string, quantity: number) => boolean;
}

export function StockManagement({
  products,
  onAddProduct,
  onRemoveProduct,
  onUpdateProduct,
  onRegisterSale
}: StockManagementProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSaleForm, setShowSaleForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [saleQuantity, setSaleQuantity] = useState(1);
  
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: 0,
    image: '',
    stock: 0,
    category: 'Premium'
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProduct(newProduct);
    setNewProduct({
      name: '',
      description: '',
      price: 0,
      image: '',
      stock: 0,
      category: 'Premium'
    });
    setShowAddForm(false);
  };

  const handleRegisterSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedProduct) {
      const success = onRegisterSale(selectedProduct.id, saleQuantity);
      if (success) {
        alert('Venda registrada com sucesso!');
        setShowSaleForm(false);
        setSelectedProduct(null);
        setSaleQuantity(1);
      } else {
        alert('Estoque insuficiente!');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
        >
          <Plus className="w-5 h-5" />
          Cadastrar Produto
        </Button>
        <Button
          onClick={() => setShowSaleForm(!showSaleForm)}
          className="bg-amber-600 hover:bg-amber-700 text-white gap-2"
        >
          <ShoppingCart className="w-5 h-5" />
          Registrar Venda
        </Button>
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-amber-900 mb-6">Cadastrar Novo Produto</h2>
          <form onSubmit={handleAddProduct} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Nome do Produto</label>
                <input
                  type="text"
                  required
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Categoria</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option>Premium</option>
                  <option>Especial</option>
                  <option>Clássico</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Descrição</label>
              <textarea
                required
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Preço (R$)</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  min="0"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Estoque</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">URL da Imagem</label>
                <input
                  type="url"
                  required
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Salvar Produto
              </Button>
              <Button type="button" variant="ghost" onClick={() => setShowAddForm(false)}>
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Register Sale Form */}
      {showSaleForm && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-amber-900 mb-6">Registrar Venda</h2>
          <form onSubmit={handleRegisterSale} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Produto</label>
              <select
                required
                value={selectedProduct?.id || ''}
                onChange={(e) => {
                  const product = products.find(p => p.id === e.target.value);
                  setSelectedProduct(product || null);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="">Selecione um produto</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} (Estoque: {product.stock})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Quantidade</label>
              <input
                type="number"
                required
                min="1"
                max={selectedProduct?.stock || 1}
                value={saleQuantity}
                onChange={(e) => setSaleQuantity(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            {selectedProduct && (
              <div className="bg-amber-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  Total: R$ {(selectedProduct.price * saleQuantity).toFixed(2)}
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                Confirmar Venda
              </Button>
              <Button type="button" variant="ghost" onClick={() => setShowSaleForm(false)}>
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Products List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-amber-900">Produtos em Estoque</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700">Produto</th>
                <th className="px-6 py-3 text-left text-gray-700">Categoria</th>
                <th className="px-6 py-3 text-left text-gray-700">Preço</th>
                <th className="px-6 py-3 text-left text-gray-700">Estoque</th>
                <th className="px-6 py-3 text-left text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-gray-700">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-gray-900">{product.name}</p>
                        <p className="text-gray-500 text-sm line-clamp-1">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{product.category}</td>
                  <td className="px-6 py-4 text-gray-700">R$ {product.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-gray-700">{product.stock} un.</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      product.stock > 20
                        ? 'bg-emerald-100 text-emerald-700'
                        : product.stock > 10
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {product.stock > 20 ? 'Em estoque' : product.stock > 10 ? 'Baixo' : 'Crítico'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => {
                        if (confirm(`Deseja remover ${product.name}?`)) {
                          onRemoveProduct(product.id);
                        }
                      }}
                      className="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
