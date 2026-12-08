const express = require('express');
const app = express();
const port = 8080;

const livro1 = {
  id: '1',
  titulo: 'O Senhor dos Anéis',
  autor: 'J.R.R. Tolkien',
  ano: 1954,
};

const livro2 = {
  id: '2',
  titulo: 'O Hobbit',
  autor: 'J.R.R. Tolkien',
  ano: 1937,
};

const livro3 = {
  id: '3',
  titulo: 'O Silmarillion',
  autor: 'J.R.R. Tolkien',
  ano: 1977,
};

// Array de livros
const livros = [livro1, livro2, livro3];

// Rota principal: listar todos os livros
app.get('/', (req, res) => {
  res.json(livros);
});

// Buscar livro usando req.query
app.get('/livros', (req, res) => {
  const { id } = req.query;

  const findlivros = livros.find(
    (livro) => livro.id === id
  );

  if (!findlivros) {
    return res.status(404).json({
      mensagem: 'Livro não encontrado',
    });
  }

  res.json(findlivros);
});

// Buscar livro usando req.params
app.get('/livros/:id', (req, res) => {
  const { id } = req.params;

  const findlivros = livros.find(
    (livro) => livro.id === id
  );

  if (!findlivros) {
    return res.status(404).json({
      mensagem: 'Livro não encontrado',
    });
  }

  res.json(findlivros);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

