import express from "express";
import { PrismaClient } from "@prisma/client";
import cors from "cors";
import "dotenv/config"; // Adicione esta linha

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// --- ROTAS DO SISTEMA (CRUD e Funcionalidades) ---

// Login Simples
app.post("/login", async (req, res) => {
  const { login, senha } = req.body; // login pode ser matricula ou cpf

  // Lógica simplificada: busca usuário pelo CPF ou tenta buscar na tabela vinculado pela matricula
  let user = await prisma.usuario.findFirst({
    where: {
      OR: [{ cpf: login }],
      senha: senha,
    },
    include: { categoria: true },
  });

  if (!user) {
    const vinculado = await prisma.vinculado.findFirst({
      where: { matricula: login },
    });
    if (vinculado) {
      user = await prisma.usuario.findUnique({
        where: { id_usuario: vinculado.id_usuario },
        include: { categoria: true },
      });
      if (user?.senha !== senha) user = null;
    }
  }

  if (user) return res.json(user);
  return res.status(401).json({ error: "Credenciais inválidas" });
});

// Buscar Cardápio do dia
app.get("/menu/:date", async (req, res) => {
  const { date } = req.params;
  // Query bruta ou Prisma include para pegar alimentos
  const menu = await prisma.cardapio.findFirst({
    where: { data: new Date(date) },
    include: {
      composicao_cardapio: {
        include: { alimento: true },
      },
    },
  });

  // Formatar para o formato que seu frontend espera
  if (!menu) return res.json(null);

  // Transformação de dados para bater com a interface MenuItem do frontend
  const formattedMenu = {
    protein: menu.composicao_cardapio.find((c) => c.alimento.tipo === "protein")
      ?.alimento.nome,
    garnish: menu.composicao_cardapio.find(
      (c) => c.alimento.tipo === "guarnicao"
    )?.alimento.nome,
    carbs: menu.composicao_cardapio
      .filter((c) => c.alimento.tipo === "carb")
      .map((c) => c.alimento.nome),
    salads: menu.composicao_cardapio
      .filter((c) => c.alimento.tipo === "salad")
      .map((c) => c.alimento.nome),
    fruit: menu.composicao_cardapio.find((c) => c.alimento.tipo === "fruit")
      ?.alimento.nome,
    // ... calcular nutrição somando os alimentos
  };

  res.json(formattedMenu);
});

// Realizar Recarga (Aciona Trigger 1)
app.post("/recharge", async (req, res) => {
  const { userId, amount } = req.body;
  const recarga = await prisma.recarga.create({
    data: { id_usuario: userId, valor: amount },
  });
  res.json(recarga);
});

// Realizar Consumo/Transferência (Aciona Triggers 2, 3, 4)
// Transferência simulada como um consumo negativo para um e positivo para outro,
// ou apenas manipulando saldo direto, mas vamos focar no Consumo de cantina:
app.post("/purchase", async (req, res) => {
  const { userId, menuId, price } = req.body;
  try {
    const consumo = await prisma.consumo.create({
      data: {
        id_usuario: userId,
        id_cardapio: menuId,
        valor_cobrado: price,
      },
    });
    res.json(consumo);
  } catch (e: any) {
    res.status(400).json({ error: e.message }); // Pega o erro da Trigger de saldo insuficiente
  }
});

// --- ETAPA 5b: RELATÓRIOS SQL ESPECÍFICOS ---

app.get("/reports", async (req, res) => {
  try {
    // 1. Junção Interna (Inner Join): Usuários e suas categorias
    const innerJoin = await prisma.$queryRaw`
      SELECT u.nome, c.nome as categoria 
      FROM usuario u 
      INNER JOIN categoria c ON u.id_categoria = c.id_categoria
    `;

    // 2. Junção Externa (Left Join): Cardápios que talvez não tenham consumo
    const outerJoin = await prisma.$queryRaw`
      SELECT card.data, cons.valor_cobrado 
      FROM cardapio card 
      LEFT JOIN consumo cons ON card.id_cardapio = cons.id_cardapio
    `;

    // 3. Sentença de Grupo (Group By): Total gasto por categoria de usuário
    const groupBy = await prisma.$queryRaw`
      SELECT c.nome, SUM(cons.valor_cobrado) as total_faturado
      FROM consumo cons
      INNER JOIN usuario u ON cons.id_usuario = u.id_usuario
      INNER JOIN categoria c ON u.id_categoria = c.id_categoria
      GROUP BY c.nome
    `;

    // 4. Cláusula HAVING: Categorias que gastaram mais de R$ 100,00
    const havingClause = await prisma.$queryRaw`
      SELECT c.nome, SUM(cons.valor_cobrado) as total_faturado
      FROM consumo cons
      INNER JOIN usuario u ON cons.id_usuario = u.id_usuario
      INNER JOIN categoria c ON u.id_categoria = c.id_categoria
      GROUP BY c.nome
      HAVING SUM(cons.valor_cobrado) > 100
    `;

    // 5. Subconsulta: Usuários que gastaram acima da média geral
    const subQuery = await prisma.$queryRaw`
      SELECT nome, total_gasto_mes 
      FROM usuario 
      WHERE total_gasto_mes > (SELECT AVG(total_gasto_mes) FROM usuario WHERE total_gasto_mes > 0)
    `;

    res.json({
      innerJoin,
      outerJoin,
      groupBy,
      havingClause,
      subQuery,
    });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});
