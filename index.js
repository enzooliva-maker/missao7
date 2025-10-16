// Importação dos módulos necessários do Node.js
const express = require('express');
const cors = require('cors');

// Inicialização da aplicação Express
const app = express();

// Definição da porta do servidor. O Replit fornecerá a variável de ambiente PORT.
const PORT = process.env.PORT || 3000;

// Habilita o CORS para permitir que aplicações de outros domínios acessem esta API.
app.use(cors());

// --- FONTE DE DADOS (DATA SOURCE) ---
// Array de objetos contendo as piadas.
const piadas = [
  { categoria: "TI", piada: "Qual o animal que é um expert em informática? O-Rato." },
  { categoria: "TI", piada: "O que o pato disse para a pata? Vem Quack!" },
  { categoria: "Animais", piada: "O que o peixe disse para o outro? Nada." },
  { categoria: "Animais", piada: "Por que a galinha atravessou a rua? Para chegar ao outro lado." },
  { categoria: "Comida", piada: "Qual o rei dos queijos? O Reiqueijão." },
  { categoria: "Comida", piada: "O que o tomate foi fazer no banco? Tirar extrato." },
  { categoria: "Geral", piada: "Você conhece a piada do pônei? Pô nem eu." },
  { categoria: "Geral", piada: "Por que o jacaré tirou o filho da escola? Porque ele réptil de ano." },
  { categoria: "TI", piada: "Por que o programador terminou o namoro? Porque não havia mais conexão." },
  { categoria: "Advogado", piada: "Qual o cúmulo da sorte para um advogado? Herdar um processo." },
  { categoria: "TI", piada: "Onde os programadores vão para dançar? No Foo Bar." }
];

// --- ENDPOINTS DA API ---

/**
 * @route GET /piada
 * @description Retorna uma piada aleatória de qualquer categoria.
 */
app.get('/piada', (req, res) => {
  const randomIndex = Math.floor(Math.random() * piadas.length);
  const piadaSelecionada = piadas[randomIndex];
  res.status(200).json({ piada: piadaSelecionada.piada });
});

/**
 * @route GET /piadas/:categoria
 * @description Retorna uma piada aleatória de uma categoria específica.
 */
app.get('/piadas/:categoria', (req, res) => {
  const categoriaRequisitada = req.params.categoria.toLowerCase();
  const piadasFiltradas = piadas.filter(
    p => p.categoria.toLowerCase() === categoriaRequisitada
  );

  if (piadasFiltradas.length === 0) {
    return res.status(404).json({ erro: "Categoria não encontrada." });
  }

  const randomIndex = Math.floor(Math.random() * piadasFiltradas.length);
  const piadaSelecionada = piadasFiltradas[randomIndex];
  res.status(200).json({ piada: piadaSelecionada.piada });
});


// --- INICIALIZAÇÃO DO SERVIDOR ---
app.listen(PORT, () => {
  console.log(`Servidor de piadas rodando na porta ${PORT}`);
});