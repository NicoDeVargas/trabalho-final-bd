import { useState } from "react";
import { User } from "../App";
import { LogIn } from "lucide-react";
import { loginUser } from "../services/api";

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [document, setDocument] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await loginUser(document, password);

      // --- CORREÇÃO AQUI ---
      // O backend novo retorna "id", "name", "balance".
      // O código antigo esperava "id_usuario", "nome", "saldo".
      // Aqui garantimos que ele pegue o dado certo independente do nome:

      const userType =
        (data.type || data.tipo_usuario) === "admin" ? "admin" : "consumidor";

      const appUser: User = {
        // Usa o ID que vier (do backend novo ou velho) e converte pra string com segurança
        id: String(data.id || data.id_usuario),
        name: data.name || data.nome,
        document: data.document || data.cpf,
        photo: data.photo || data.foto_url || "https://github.com/shadcn.png",
        // Garante que é número
        balance: Number(data.balance !== undefined ? data.balance : data.saldo),
        type: userType,
      };

      onLogin(appUser);
    } catch (error) {
      console.error(error);
      alert("Login ou senha inválidos!");
    } finally {
      setLoading(false);
    }
  };

  // --- AQUI ABAIXO É O SEU ESTILO ORIGINAL INTACTO ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-900 mb-4">
            <LogIn className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-white text-3xl mb-2">CEFET-MG BH</h1>
          <p className="text-slate-300">Sistema de Cantina</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-slate-700 mb-2">
                CPF ou Matrícula
              </label>
              <input
                type="text"
                value={document}
                onChange={(e) => setDocument(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Digite seu login (apenas números)"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 mb-2">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Digite sua senha"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-white transition-all duration-300 hover:opacity-90 bg-blue-900 disabled:opacity-50 font-semibold text-lg"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
