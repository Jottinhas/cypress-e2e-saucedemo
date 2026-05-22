| LG01   | Login com credenciais válidas   | 
|--------|--------------------------------|
| Descrição | Validar acesso com usuário válido |
| Pré-condição   | Usuário cadastrado |
| Passos | <ol> <li>Acessar página de login</li> <li>Inserir usuário válido</li> <li>Inserir senha válida</li> <li>Clicar em login</li> </ol> |
| Resultado esperado  | Redirecionar para página de produtos |

<br>

| LG02   | Login com dados inválidos  | 
|--------|--------------------------------|
| Descrição | Validar erro ao dados incorretos |
| Pré-condição   | Usuário cadastrado |
| Passos | <ol> <li>Acessar página de login</li> <li>Inserir usuário inválido</li> <li>Inserir senha inválida</li> <li>Clicar em login</li> </ol> |
| Resultado esperado  | Exibir mensagem de erro |

<br>

| LG03   | Campos vazios  | 
|--------|--------------------------------|
| Descrição | Validar obrigatoriedade dos campos |
| Pré-condição   | Usuário cadastrado |
| Passos | <ol> <li>Acessar página de login</li> <li>Clicar em login sem preencher campos obrigatórios</li> <li>Clicar em login</li> </ol> |
| Resultado esperado  | Validação de campos obrigatórios |

<br>

| LG04  | Listagem de produto  | 
|--------|--------------------------------|
| Descrição | Validar exibição dos produto |
| Pré-condição   | Usuário válido |
| Passos | <ol> <li>Realizar login</li>
| Resultado esperado  | Lista de produtos de produtos visivel |

<br>

| PR01     | Visualização de produto  | 
|--------|--------------------------------|
| Descrição | Validar acesso ao detalhe do produto |
| Pré-condição   | Usuário válido |
| Passos | <ol> <li>Realizar login</li> <li>Visualizar a lista de produtos</li> <li>Clicar em um produto</li>
| Resultado esperado  | Página de detalhe carregada |

<br>

| CA01   | Adicionar produto ao carrinho | 
|--------|--------------------------------|
| Descrição | Validar inclusão de itens ao carrinho |
| Pré-condição   | Acesso à loja |
| Passos | <ol> <li>Selecionar um produto</li> <li>Clicar em "Add to cart"</li> 
| Resultado esperado  | Produto incluído no carrinho |

<br>

| CA02   | Remover produto ao carrinho | 
|--------|--------------------------------|
| Descrição | Validar remoção de itens ao carrinho |
| Pré-condição   | Acesso à loja |
| Passos | <ol> <li>Adicionar um carrinho</li> <li>Acessar carrinho</li> <li>Remover item</li> 
| Resultado esperado  | Produto removido do carrinho |

<br>

| CA03   | Persistência do carrinho | 
|--------|--------------------------------|
| Descrição | Validar itens mantidos após navegação |
| Pré-condição   | Itens adicionados ao carrinho |
| Passos | <ol> <li>Adicionar um carrinho</li> <li>Navegar para outra página</li> <li>Voltar ao carrinho</li> 
| Resultado esperado  | Produto ainda presente no carrinho |

<br>

Nota: O sistema SauceDemo não permite adicionar múltiplas unidades do mesmo produto.
Cada item pode ser adicionado apenas uma vez ao carrinho.

<br>

| CM01   | Adicionar múltiplos produtos diferentes ao carrinho | 
|--------|--------------------------------|
| Descrição | Validar que o usuário consegue adicionar diferentes produtos ao carrinho |
| Pré-condição   | Usuário logado e na página de produtos |
| Passos | <ol> <li>Selecionar o produto A</li> <li>Clicar em "Add to cart"</li> <li>Selecionar o produto B</li> <li>Clicar em "Add to cart"</li> <li>Observar o badge do carrinho</li><li>Acessar o carrinho</li> 
| Resultado esperado  | <ul> <li>O badge do carrinho deve exibir o valor 2</li> <li>Ambos os produtos devem estar listados no carrinho</li> <li>Os nomes exibidos no carrinho devem corresponder aos produtos selecionados</li> </ul>  |

<br>

| CM02   |  Remover item específico mantendo os demais | 
|--------|--------------------------------|
| Descrição | Validar que a remoção de um item não impacta os demais produtos no carrinho |
| Pré-condição   | Carrinho contendo pelo menos dois produtos distintos |
| Passos | <ol> <li>Acessa o carrinho</li> <li>Identificar dois ou mais produtos adicionados</li> <li>Remover um produto específico</li> <li>Observar o badge do carrinho</li>
| Resultado esperado  |  <ul> <li>O produto removido não deve aparecer no carrinho</li> <li>Os demais produtos devem permanecer</li> <li>O badge do carrinho deve ser decrementado corretamente</li> <li>Apenas o item selecionado deve ser removido</li></ul> |

<br>

| CM03   | Garantir que um produto não pode ser duplicado | 
|--------|--------------------------------|
| Descrição | Validar que o sistema não permite adicionar o mesmo produto mais de uma vez |
| Pré-condição   | Usuário na página de produtos |
| Passos | <ol> <li>Selecionar um produto</li> <li>Clicar em "Add to cart"</li> <li>Observar mudança do botão para "Remove"</li> <li>Tentar adicionar novamente o mesmo produto (validar ausência de opção)</li> <li>Acessar o carrinho</li>
| Resultado esperado  | <ul> <li>O botão deve mudar para "Remove" após a primeira adição</li> <li>Não deve existir opção para adicionar o mesmo produto novamente</li> <li>O carrinho deve conter apenas 1 unidade daquele produto</li></ul>  |

<br>

| CM04   | Persistência do carrinho com múltiplos itens | 
|--------|--------------------------------|
| Descrição | Validar que os itens permanecem no carrinho após navegação entre páginas |
| Pré-condição   | Carrinho com múltiplos produtos |
| Passos | <ol> <li>Adicionar 2 ou mais produtos ao carrinho</li> <li>Navegar para outra página (ex: detalhes de produto)</li> <li>Acessar o carrinho</li> 
| Resultado esperado  |<ul> <li>Todos os produtos previamente adicionados devem permanecer no carrinho</li> <li>O badge deve manter a contagem correta</li> <li>Nenhum item deve ser perdido</li> </ul> |

<br>

| CHM01   | Checkout com validação completa de valores | 
|--------|--------------------------------|
| Descrição | Validar o fluxo completo de checkout com mais de um item |
| Pré-condição   | Carrinho contendo múltiplos produtos |
| Passos | <ol> <li>Acessar o carrinho</li> <li>Clicar em "Checkout"</li> <li>Preencher os dados obrigatórios</li> <li>Continuar o processo</li> <li>Visualizar o resumo da compra</li> <li>Finalizar a compra</li>
| Resultado esperado  | <ul> <li>O resumo deve exibir todos os produtos adicionados</li> <li>As informações dos produtos devem estar corretas</li> <li>A compra deve ser finalizada com sucesso</li> <li>Mensagem de confirmação deve ser exibida</li> <li>Valores corretos na compra</li></ul> |

<br>

| CH01   | Finalizar compra com sucesso | 
|--------|--------------------------------|
| Descrição | Finalizar o fluxo completo |
| Pré-condição   | Carrinho com itens |
| Passos | <ol> <li>Ir para o checkout</li> <li>Preencher dados</li> <li>Confirmar</li>  
| Resultado esperado  | Compra finalizada com sucesso |

<br>

| CH02   | Checkout com campos vazios | 
|--------|--------------------------------|
| Descrição | Validar obrigatoriedade no checkout |
| Pré-condição   | Carrinho com itens |
| Passos | <ol> <li>Ir para o checkout</li> <li>Não preencher dados</li> <li>Confirmar</li>  
| Resultado esperado  | Mensagem de erro |

<br>

| LT01   | Logout | 
|--------|--------------------------------|
| Descrição | Validar saída do sistema |
| Pré-condição   | Estar logado no sistema |
| Passos | <ol> <li>Clicar em logout</li>  
| Resultado esperado  | Redirecionar para o login |
