import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { ConsumerPortal } from "./components/ConsumerPortal";
import { AdminPortal } from "./components/AdminPortal";
import { useEffect } from "react";
import { getMenuByDate } from "./services/api";

export interface User {
  id: string;
  name: string;
  document: string;
  photo: string;
  balance: number;
  type: "consumidor" | "admin";
}

export interface MenuItem {
  protein: string;
  garnish: string;
  carbs: string[];
  salads: string[];
  fruit: string;
  nutritionalInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface MenuData {
  [date: string]: MenuItem;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  // Inicializa vazio, pois vamos carregar do banco
  const [menuData, setMenuData] = useState<MenuData>({});

  // EFEITO: Carrega o menu do banco quando o app abre
  useEffect(() => {
    const loadInitialMenu = async () => {
      // Exemplo: carrega os dias 15 e 16 de Janeiro (conforme seu insert no banco)
      const datesToLoad = ["2025-01-15", "2025-01-16"];
      const newMenuData: MenuData = {};

      for (const date of datesToLoad) {
        const menu = await getMenuByDate(date);
        if (menu) {
          newMenuData[date] = menu;
        }
      }
      setMenuData(newMenuData);
    };

    loadInitialMenu();
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const updateMenu = (date: string, menu: MenuItem) => {
    setMenuData((prev) => ({
      ...prev,
      [date]: menu,
    }));
  };

  const updateUserBalance = (newBalance: number) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, balance: newBalance });
    }
  };

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (currentUser.type === "consumidor") {
    return (
      <ConsumerPortal
        user={currentUser}
        menuData={menuData}
        onLogout={handleLogout}
        onUpdateBalance={updateUserBalance}
      />
    );
  }

  return (
    <AdminPortal
      user={currentUser}
      menuData={menuData}
      onLogout={handleLogout}
      onUpdateMenu={updateMenu}
    />
  );
}

export default App;
