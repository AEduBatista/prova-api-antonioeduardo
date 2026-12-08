const express = require("express");   // importa o Express (o kit da API) 
const app = express();                // cria a nossa API, chamada app 
app.use(express.json());              // ensina a API a ler JSON 
// loja de artigos religiosos.
let produtos = [
 { id: 1, nome: "Buzios", preco: 10 }, 
  { id: 2, nome: "Pembá", preco: 3 }, 
  { id: 3, nome: "Vela de Anjo da Guarda", preco: 25 }, 
];

let proximoId = 4;

app.get("/produtos", (req, res) => { 
res.status(200).json(produtos.sort((a, b) => a.preco - b.preco)); 
}); 

app.get("/produtos/:id", (req, res) => {
  let id = Number(req.params.id);   // pega o id da rota e transforma em número 
  let posicao = -1;                 // -1 = ainda não achei 
  for (let i = 0; i < produtos.length; i++) {   // passa por cada livro 
    if (produtos[i].id === id) {      // é este o livro? 
      posicao = i;                  // guarda a posição dele no array 
      break;                        // achei! para o for 
    } 
  } 
  if (posicao !== -1) {             // achou? 
    res.status(200).json(produtos[posicao]);   // responde 200 com o livro 
  } else {                          // não achou: 
    res.status(404).json({ mensagem: "produto não encontrado" });   // responde 404
  }
});

app.post("/produtos", (req, res) => {
    const addProduto = {
        id: proximoId,
        nome: req.body.nome,
        preco: req.body.preco,
        promocao: req.body.preco < 100
    };


    proximoId++;
    produtos.push(addProduto);
    return res.status(201).json(addProduto);
});


// REMOVER: DELETE em /produtos/2 
app.delete("/produtos/:id", (req, res) => { 
  let id = Number(req.params.id);   // pega o id da rota e transforma em número 
  let posicao = -1;                 // -1 = ainda não achei 
  for (let i = 0; i < produtos.length; i++) {   // passa por cada produto 
    if (produtos[i].id === id) {      // é este o produto? 
      posicao = i;                  // guarda a posição dele no array 
      break;                        // achei! para o for 
    } 
  } 
  if (posicao !== -1) {                 // achou? 
    produtos.splice(posicao, 1);          // remove 1 produto nessa posição 
    res.status(200).json({ mensagem: "Produto removido" });   // responde 200 
  } else {                          // não achou: 
    res.status(404).json({ mensagem: "Produto não encontrado" });   // responde 404 
  } 
}); 

// liga o servidor na porta 3000 (sempre no FINAL do arquivo) 
 app.listen(3000, () => { 
  console.log("API rodando em http://localhost:3000");   // mensagem no terminal 
});