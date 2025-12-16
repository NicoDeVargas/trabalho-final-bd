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
      const userFromDb = await loginUser(document, password);

      const userType =
        userFromDb.tipo_usuario === "consumidor" ? "consumidor" : "admin";

      const appUser: User = {
        id: userFromDb.id_usuario.toString(),
        name: userFromDb.nome,
        document: userFromDb.cpf,
        photo: userFromDb.foto_url || "https://github.com/shadcn.png",
        balance:
          typeof userFromDb.saldo === "string"
            ? parseFloat(userFromDb.saldo)
            : userFromDb.saldo,
        type: userType, // Agora está passando "consumidor" corretamente
      };

      onLogin(appUser);
    } catch (error) {
      console.error(error);
      alert("Login ou senha inválidos!");
    } finally {
      setLoading(false);
    }
  };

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
                placeholder="Digite seu login"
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
              className="w-full py-3 rounded-lg text-white transition-all duration-300 hover:opacity-90 bg-blue-900 disabled:opacity-50"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
