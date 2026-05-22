# Test Strategy - E-commerce QA Automation

## 1. Objetivo

Este projeto tem como objetivo validar os principais fluxos críticos de um e-commerce,
garantindo que funcionalidades essenciais estejam funcionando corretamente do ponto de vista do usuário final.

Os testes cobrem cenários com:

- um único item
- múltiplos itens, simulando comportamentos reais de compra

---

## 2. Escopo de Testes

### Funcionalidades cobertas:

- Login de usuário
- Navegação de produtos
- Visualização de detalhes de produtos
- Adição e remoção de itens no carrinho
- Processo de checkout (single e multiple items)
- Logout

---

### Fora do escopo:

- Testes de performance
- Testes de segurança
- Testes mobile
- Testes cross-browser (podem ser adicionados futuramente)

---

## 3. Tipos de Teste

- Testes End-to-End (E2E)
- Testes positivos (fluxos válidos)
- Testes negativos (validações e erros)

---

## 4. Abordagem de Teste

A automação é realizada utilizando Cypress, focando em:

- Simular o comportamento real do usuário
- Validar fluxos completos (login → compra)
- Garantir independência entre os testes
- Cobrir cenários com diferentes combinações de produtos

---

## 5. Estratégia de Automação

- Estrutura baseada em separação por features (login, cart, checkout)
- Organização adicional por tipo de cenário: single item e multiple items
- Utilização de Page Object Model (POM)
- Reutilização de comandos para evitar duplicação
- Uso de fixtures para dados de teste
- Uso de dados de teste dinâmicos com Faker.js para evitar hardcode e aumentar a variabilidade dos testes
- Validação de valores (subtotal, tax, total) no checkout

---

## 6. Ambiente de Teste

- URL base: https://www.saucedemo.com/ 
- Execução local via Cypress Test Runner
- Possibilidade de execução em CI/CD (GitHub Actions futuramente)

---

## 7. Critérios de Sucesso

Um teste é considerado bem-sucedido quando:

- Executa sem falhas
- Valida corretamente o comportamento esperado
- Não depende de execução anterior (independente)

---

## 8. Riscos e Limitações

- Dependência do ambiente externo (site pode ficar indisponível)
- Dados fixos podem limitar alguns cenários
- Possíveis flakiness em testes E2E
- Aumento de complexidade em cenários com múltiplos itens

---

## 9. Estratégia de Manutenção

- Revisão periódica dos seletores
- Refatoração de código duplicado
- Atualização conforme mudanças no sistema testado
- Evolução contínua dos cenários (ex: múltiplos itens, edge cases)

---

## 10. Melhorias Futuras

- Implementar testes de API
- Adicionar interceptação de requisições (mock)
- Implementar testes em múltiplos browsers
- Geração de relatórios automatizados
- Integração com CI/CD

 