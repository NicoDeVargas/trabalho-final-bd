import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { Package, DollarSign, TrendingUp, ShoppingCart } from 'lucide-react';
import { Product } from '../../App';

interface DashboardProps {
  products: Product[];
  sales: Array<{ id: string; productId: string; productName: string; quantity: number; total: number; date: string }>;
}

export function Dashboard({ products, sales }: DashboardProps) {
  // Calculate metrics
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalSales = sales.length;
  const totalProducts = products.length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const averageTicket = totalSales > 0 ? totalRevenue / totalSales : 0;

  // Sales by product
  const salesByProduct = products.map(product => {
    const productSales = sales.filter(sale => sale.productId === product.id);
    const quantity = productSales.reduce((sum, sale) => sum + sale.quantity, 0);
    const revenue = productSales.reduce((sum, sale) => sum + sale.total, 0);
    return {
      name: product.name,
      quantity,
      revenue
    };
  }).filter(item => item.quantity > 0);

  // Stock by category
  const stockByCategory = products.reduce((acc: any[], product) => {
    const existing = acc.find(item => item.name === product.category);
    if (existing) {
      existing.value += product.stock;
    } else {
      acc.push({ name: product.category, value: product.stock });
    }
    return acc;
  }, []);

  // Sales by date
  const salesByDate = sales.reduce((acc: any[], sale) => {
    const existing = acc.find(item => item.date === sale.date);
    if (existing) {
      existing.revenue += sale.total;
      existing.quantity += sale.quantity;
    } else {
      acc.push({ date: sale.date, revenue: sale.total, quantity: sale.quantity });
    }
    return acc;
  }, []).sort((a, b) => a.date.localeCompare(b.date));

  const COLORS = ['#059669', '#10b981', '#34d399', '#6ee7b7'];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-emerald-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-emerald-700" />
            </div>
          </div>
          <p className="text-gray-600 mb-1">Receita Total</p>
          <p className="text-emerald-700 text-2xl">R$ {totalRevenue.toFixed(2)}</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-amber-100 p-3 rounded-lg">
              <ShoppingCart className="w-6 h-6 text-amber-700" />
            </div>
          </div>
          <p className="text-gray-600 mb-1">Total de Vendas</p>
          <p className="text-amber-700 text-2xl">{totalSales}</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Package className="w-6 h-6 text-blue-700" />
            </div>
          </div>
          <p className="text-gray-600 mb-1">Produtos em Estoque</p>
          <p className="text-blue-700 text-2xl">{totalStock} un.</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-700" />
            </div>
          </div>
          <p className="text-gray-600 mb-1">Ticket Médio</p>
          <p className="text-purple-700 text-2xl">R$ {averageTicket.toFixed(2)}</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Product */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-amber-900 mb-6">Vendas por Produto</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesByProduct}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quantity" fill="#10b981" name="Quantidade" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stock by Category */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-amber-900 mb-6">Estoque por Categoria</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stockByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {stockByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-6">
        {/* Revenue Over Time */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-amber-900 mb-6">Receita ao Longo do Tempo</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesByDate}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" name="Receita (R$)" strokeWidth={2} />
              <Line type="monotone" dataKey="quantity" stroke="#f59e0b" name="Quantidade" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Revenue by Product */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-amber-900 mb-6">Receita por Produto</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesByProduct}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#f59e0b" name="Receita (R$)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Low Stock Alert */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-amber-900 mb-6">Alertas de Estoque Baixo</h3>
        <div className="space-y-3">
          {products
            .filter(product => product.stock < 20)
            .sort((a, b) => a.stock - b.stock)
            .map(product => (
              <div key={product.id} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center gap-3">
                  <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <p className="text-gray-900">{product.name}</p>
                    <p className="text-gray-600 text-sm">{product.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-red-700">Estoque: {product.stock} un.</p>
                  <p className="text-red-600 text-sm">
                    {product.stock < 10 ? 'Crítico' : 'Baixo'}
                  </p>
                </div>
              </div>
            ))}
          {products.filter(product => product.stock < 20).length === 0 && (
            <p className="text-gray-500 text-center py-4">Todos os produtos com estoque adequado</p>
          )}
        </div>
      </div>
    </div>
  );
}
