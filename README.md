# Chatbot Pizzaria

Aplicação web desenvolvida com React que simula um chatbot de atendimento automático para uma pizzaria.

O sistema permite que usuários enviem mensagens e recebam respostas automáticas sobre cardápio, preços, pedidos, horários de funcionamento, promoções e entrega.

O projeto foi desenvolvido como prática de lógica de chatbot e organização de aplicações React baseadas em componentes.

Link do Site: https://chatbot-pizzaria-olive.vercel.app/

---

## Objetivo do Projeto

Este projeto foi criado com foco principal no estudo de:

- lógica de chatbot  
- interpretação de mensagens do usuário  
- organização de componentes React  
- manipulação de estado com hooks  
- construção de interfaces de chat  

---

## Tecnologias Utilizadas

- React  
- JavaScript  
- HTML  
- CSS  
- Vite  

---

## Funcionalidades

- envio de mensagens pelo usuário  
- respostas automáticas do chatbot  
- detecção de intenção da mensagem  
- sistema de similaridade de texto para encontrar respostas próximas  
- fallback inteligente quando o chatbot não entende a pergunta  
- scroll automático para a última mensagem  
- interface de chat semelhante a aplicativos de mensagens  
- separação de mensagens entre usuário e robô  

---

## Tema do Chatbot

O chatbot simula o atendimento automatizado de uma pizzaria fictícia chamada **Pizzaria Hahn**.

O bot consegue responder perguntas relacionadas a:

- cardápio  
- sabores de pizza  
- preços  
- pedidos  
- horário de funcionamento  
- promoções  
- entrega  
- formas de contato  

---

## Funcionamento

O fluxo da aplicação funciona da seguinte forma:

1. O usuário digita uma mensagem no campo de entrada.  
2. Ao pressionar **Enter** ou clicar no botão de envio, a mensagem é adicionada ao histórico do chat.  
3. O sistema envia a mensagem para o motor de resposta do chatbot.  
4. O chatbot tenta identificar a intenção da mensagem.  
5. Caso encontre uma intenção correspondente, retorna a resposta apropriada.  
6. Caso contrário, o sistema utiliza comparação de similaridade de texto para encontrar a resposta mais próxima.  
7. Se nenhuma correspondência relevante for encontrada, o chatbot retorna uma mensagem padrão informando que não entendeu a pergunta.  

---

## Estrutura do Projeto

A interface foi construída utilizando componentes React separados para organizar melhor a aplicação.

Principais componentes:

- **Input** – responsável pela entrada de mensagens  
- **Chat** – responsável por renderizar a lista de mensagens  
- **UserMessage** – componente para mensagens do usuário  
- **RobotMessage** – componente para mensagens do chatbot  
- **Message** – estrutura base das mensagens  
- **ImageSender** – avatar do remetente  

Essa separação facilita manutenção, reutilização e escalabilidade do projeto.

---

## Lógica do Chatbot

O chatbot utiliza duas abordagens principais para responder o usuário.

### Detecção de Intenção

O sistema identifica palavras ou padrões específicos dentro da mensagem para determinar a intenção do usuário.

Exemplos:

- perguntar sobre cardápio  
- perguntar preços  
- perguntar horário  
- perguntar sobre entrega  

### Similaridade de Texto

Quando a intenção não é detectada diretamente, o sistema utiliza um algoritmo de comparação de strings baseado em **bigramas** para encontrar a resposta mais semelhante dentro da base de perguntas cadastradas.

---

## Observação Sobre o Chatbot

A interface da aplicação em React foi desenvolvida completamente do zero.

O arquivo `chatbot.js` foi inicialmente baseado em uma implementação encontrada em um site estrangeiro.

A lógica foi adaptada e modificada para:

- funcionar em português  
- simular atendimento de pizzaria  
- adicionar novas respostas  
- ajustar a lógica de detecção de intenção  

---

## Como Executar o Projeto

Clone o repositório:

```
git clone https://github.com/mateushahndev/chatbot-pizzaria.git
```

Acesse a pasta do projeto:

```
cd chatbot-pizzaria
```

Instale as dependências:

```
npm install
```

Execute o projeto:

```
npm run dev
```

Depois abra no navegador:

```
http://localhost:5173
```

