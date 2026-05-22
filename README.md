# Testes E2E com Cypress – SauceDemo

## Visão Geral

Este projeto contém testes automatizados End-to-End (E2E) para a aplicação de e-commerce SauceDemo.

O objetivo é validar os principais fluxos do usuário, com foco em **carrinho e checkout**, incluindo validação de regras de negócio como cálculo de valores.

---

## Cobertura de Testes

### Login
- Login com credenciais válidas
- Login com dados inválidos
- Validação de campos obrigatórios

---

### Produtos
- Visualização da lista de produtos
- Acesso ao detalhe do produto

---

### Carrinho – Item único
- Adicionar produto ao carrinho
- Remover produto do carrinho
- Persistência de itens após navegação

---

### Carrinho – Múltiplos itens
- Adicionar múltiplos produtos ao carrinho
- Remover item específico mantendo os demais
- Garantir que um produto não pode ser duplicado
- Persistência do carrinho com múltiplos itens

---

### Checkout

#### ✅ Item único
- Finalizar compra com sucesso
- Validação de campos obrigatórios

#### ✅ Múltiplos itens
- Finalizar compra com múltiplos produtos

## ⚠️ Observações

- A aplicação SauceDemo não permite múltiplas unidades do mesmo produto  
- Cada produto pode ser adicionado apenas uma vez ao carrinho 

## Autor

https://github.com/Jottinhas
