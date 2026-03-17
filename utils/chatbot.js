const Chatbot = {
  defaultResponses: {

    // SAUDAÇÕES
    'oi': 'Olá! Bem-vindo à Pizzaria Hahn 🍕. Como posso ajudar você hoje?',
    'ola': 'Olá! Bem-vindo à Pizzaria Hahn 🍕. Como posso ajudar você hoje?',
    'olá': 'Olá! Bem-vindo à Pizzaria Hahn 🍕. Como posso ajudar você hoje?',
    'opa': 'Olá! Bem-vindo à Pizzaria Hahn 🍕. Como posso ajudar você?',
    'e ai': 'Olá! Bem-vindo à Pizzaria Hahn 🍕. Como posso ajudar você?',
    'eae': 'Olá! Bem-vindo à Pizzaria Hahn 🍕. Como posso ajudar você?',
    'fala': 'Olá! Bem-vindo à Pizzaria Hahn 🍕. Como posso ajudar você?',
    'bom dia': 'Bom dia! Bem-vindo à Pizzaria Hahn 🍕. Você pode ver o cardápio, preços ou fazer um pedido.',
    'boa tarde': 'Boa tarde! Bem-vindo à Pizzaria Hahn 🍕. Você pode ver o cardápio, preços ou fazer um pedido.',
    'boa tarde': 'Boa tarde! Bem-vindo à Pizzaria Hahn 🍕. Você pode ver o cardápio, preços ou fazer um pedido.',
    'tudo bem': 'Tudo ótimo! Posso te ajudar com o cardápio ou fazer um pedido?',
    'como vai': 'Tudo ótimo por aqui! Posso te mostrar o cardápio ou ajudar com um pedido?',
    'alguem ai': 'Sim! Estou aqui para ajudar. Você pode ver o cardápio, preços ou fazer um pedido.',
    'tem alguem ai': 'Sim! Estou aqui para ajudar. O que você gostaria de saber?',

    // PEDIDOS
    'quero pizza': 'Perfeito! Você pode fazer seu pedido pelo WhatsApp (42) 99999-8888 ou pelo site pizzariahahn.com.',
    'quero uma pizza': 'Claro! Você pode pedir pelo WhatsApp (42) 99999-8888 ou pelo site pizzariahahn.com.',
    'como pedir': 'Você pode fazer seu pedido pelo WhatsApp ou pelo site pizzariahahn.com.',
    'como peço': 'Você pode pedir pelo WhatsApp ou pelo site pizzariahahn.com.',
    'como faço um pedido': 'Os pedidos podem ser feitos pelo WhatsApp ou pelo site pizzariahahn.com.',
    'quero fazer pedido': 'Perfeito! Faça seu pedido pelo WhatsApp ou pelo site pizzariahahn.com.',
    'pedido online': 'Sim! Aceitamos pedidos online pelo site pizzariahahn.com.',
    'posso pedir aqui': 'No momento os pedidos são feitos pelo WhatsApp ou site pizzariahahn.com.',
    'tem delivery': 'Sim! Fazemos entregas em Ponta Grossa.',
    'entrega pizza': 'Sim! Entregamos pizzas em toda Ponta Grossa.',
    'quero pedir delivery': 'Perfeito! Faça seu pedido pelo WhatsApp ou pelo site.',
    'pedir pizza online': 'Você pode pedir pelo nosso site pizzariahahn.com.',
    'pedido telefone': 'Você pode ligar para (42) 3333-4444.',
    'ligar pedido': 'Você pode fazer seu pedido pelo telefone (42) 3333-4444.',
    'numero para pedido': 'Você pode pedir pelo WhatsApp (42) 99999-8888.',

    // HORÁRIO
    'horario': 'Funcionamos todos os dias das 18h às 23h.',
    'horário': 'Funcionamos todos os dias das 18h às 23h.',
    'horario funcionamento': 'Abrimos todos os dias das 18h às 23h.',
    'funcionamento': 'Abrimos das 18h às 23h, todos os dias.',
    'que horas abre': 'Abrimos às 18h.',
    'que horas fecha': 'Fechamos às 23h.',
    'está aberto': 'Funcionamos das 18h às 23h todos os dias.',
    'estao abertos': 'Funcionamos das 18h às 23h todos os dias.',
    'abre hoje': 'Sim! Hoje abrimos das 18h às 23h.',
    'abre domingo': 'Sim! Abrimos domingo das 18h às 23h.',
    'abre sabado': 'Sim! Abrimos sábado das 18h às 23h.',
    'abre segunda': 'Sim! Abrimos segunda das 18h às 23h.',
    'aberto agora': 'Funcionamos das 18h às 23h.',

    // CARDÁPIO
    'cardapio': 'Temos pizzas tradicionais e especiais. Quer ver alguns sabores?',
    'cardápio': 'Temos pizzas tradicionais e especiais. Quer ver alguns sabores?',
    'menu': 'Nosso cardápio inclui pizzas tradicionais e especiais.',
    'sabores': 'Os sabores mais pedidos são: Calabresa, Mussarela, Frango com Catupiry e Quatro Queijos.',
    'quais sabores': 'Temos sabores como calabresa, mussarela, portuguesa, frango com catupiry e quatro queijos.',
    'pizzas': 'Temos pizzas tradicionais e especiais. Quer ver os sabores?',
    'pizza doce': 'Sim! Temos chocolate com morango e banana com canela.',
    'tem pizza doce': 'Sim! Temos chocolate com morango e banana com canela.',
    'pizza vegetariana': 'Sim! Temos opções vegetarianas como marguerita e quatro queijos.',
    'tem vegetariana': 'Sim! Temos opções vegetarianas.',
    'pizza vegana': 'Sim! Temos pizza vegana com queijo vegetal.',
    'pizza sem gluten': 'Temos massa sem glúten sob encomenda.',
    'pizza sem lactose': 'Temos opções com queijo sem lactose.',

    // PREÇOS
    'preço': 'As pizzas médias custam R$35 e as grandes R$50.',
    'preco': 'As pizzas médias custam R$35 e as grandes R$50.',
    'quanto custa': 'Uma pizza média custa R$35 e a grande R$50.',
    'valor pizza': 'As pizzas médias custam R$35 e as grandes R$50.',
    'valores': 'Temos pizzas médias por R$35 e grandes por R$50.',
    'preço pizza doce': 'Pizza doce: R$40 média e R$55 grande.',
    'preço pizza vegana': 'Pizza vegana: R$45 média e R$60 grande.',
    'pizza barata': 'Temos pizzas médias a partir de R$35.',

    // PROMOÇÕES
    'promoção': 'Hoje temos promoção: na compra de 2 pizzas grandes, você ganha 1 refrigerante de 2L!',
    'promocao': 'Hoje temos promoção: na compra de 2 pizzas grandes, você ganha 1 refrigerante de 2L!',
    'tem promoção': 'Sim! Hoje temos promoções especiais.',
    'promoção hoje': 'Promoção do dia: 2 pizzas médias + sobremesa por R$80.',
    'desconto': 'Pedidos pelo site têm 10% de desconto.',
    'oferta': 'Oferta especial: 2 pizzas grandes + refrigerante por R$95.',
    'combo': 'Temos combos promocionais todos os dias.',

    // PAGAMENTO
    'formas de pagamento': 'Aceitamos dinheiro, cartão e Pix.',
    'pagamento': 'Aceitamos dinheiro, cartão e Pix.',
    'aceita cartão': 'Sim! Aceitamos crédito e débito.',
    'aceita pix': 'Sim! Chave Pix: pizzariahahn@pagamentos.com.',
    'aceita dinheiro': 'Sim! Aceitamos dinheiro na entrega.',
    'pagar online': 'Você pode pagar online pelo site.',
    'cartão': 'Aceitamos cartão de crédito e débito.',
    'pix': 'Aceitamos Pix.',

    // CONTATO
    'telefone': 'Telefone: (42) 3333-4444.',
    'numero': 'Telefone: (42) 3333-4444.',
    'whatsapp': 'Nosso WhatsApp é (42) 99999-8888.',
    'contato': 'Você pode falar conosco pelo WhatsApp (42) 99999-8888.',
    'endereço': 'Rua das Pizzas, nº 123, Ponta Grossa - PR.',
    'endereco': 'Rua das Pizzas, nº 123, Ponta Grossa - PR.',
    'localização': 'Rua das Pizzas, nº 123, Ponta Grossa - PR.',
    'onde fica': 'Estamos na Rua das Pizzas, nº 123.',

    // ENTREGA
    'entrega': 'Entregamos em toda Ponta Grossa.',
    'delivery': 'Sim! Temos delivery.',
    'tempo entrega': 'O tempo médio é de 30 a 40 minutos.',
    'quanto tempo demora': 'A entrega leva cerca de 30 a 40 minutos.',
    'taxa entrega': 'A taxa varia entre R$5 e R$10 dependendo do bairro.',
    'entrega gratis': 'Pedidos acima de R$100 têm entrega grátis.',

    // AGRADECIMENTOS
    'obrigado': 'De nada! Conte sempre com a Pizzaria Hahn 🍕.',
    'valeu': 'Valeu! Estamos à disposição 🍕.',
    'thanks': 'You’re welcome! 🍕',
    'agradecido': 'É um prazer atender você!',
    'muito obrigado': 'Disponha! Estamos aqui sempre que precisar 🍕.'
  },

  context: null,

  additionalResponses: {},

  unsuccessfulResponse: `Desculpe, não entendi muito bem. Este chat é exclusivo para dúvidas sobre a Pizzaria Copilot 🍕 (horários, cardápio, preços, promoções, contato e entrega). Pode reformular sua pergunta?`,

  emptyMessageResponse: `Desculpe, parece que sua mensagem está vazia. Por favor, envie uma mensagem e eu responderei.`,

  addResponses: function (additionalResponses) {
    this.additionalResponses = {
      ...this.additionalResponses,
      ...additionalResponses
    };
  },

  getResponse: function (message) {
    if (!message) {
      return this.emptyMessageResponse;
    }

    // tenta entender intenção primeiro
    const intentResponse = this.getIntentResponse(message);
    if (intentResponse) {
      return intentResponse;
    }

    // fallback pro sistema antigo (string similarity)
    const responses = {
      ...this.defaultResponses,
      ...this.additionalResponses,
    };

    const {
      ratings,
      bestMatchIndex,
    } = this.stringSimilarity(message.toLowerCase(), Object.keys(responses));

    const bestResponseRating = ratings[bestMatchIndex].rating;

    if (bestResponseRating <= 0.3) {
      return `
      Desculpe, não entendi 😅

      Você pode perguntar sobre:
      🍕 Sabores
      💰 Preços
      🕒 Horário
      📦 Entrega

      Ou falar com um atendente no WhatsApp: (42) 99999-8888
          `;
      }

    const bestResponseKey = ratings[bestMatchIndex].target;
    const response = responses[bestResponseKey];

    if (typeof response === 'function') {
      return response();
    } else {
      return response;
    }
  },

  getResponseAsync: function (message) {
    return new Promise((resolve) => {
      // Simula que leva um tempo para o chatbot responder.
      setTimeout(() => {
        resolve(this.getResponse(message));
      }, 1000);
    });
  },

  getIntentResponse: function (message) {
    const msg = message
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // remove acento

    // RESPOSTAS CURTAS (SIM / NÃO)
    if (['sim', 's', 'quero', 'claro', 'pode ser'].includes(msg)) {
      if (this.context === 'esperando_cardapio') {
        this.context = null;
        return this.getIntentResponse('cardapio');
      }
    }

    // SAUDAÇÃO 
    if (msg.match(/oi|ola|opa|e ai|fala|boa tarde|bom dia|boa noite/)) {
      return 'Olá! Bem-vindo à Pizzaria Hahn 🍕\nVocê pode ver nosso cardápio, preços ou fazer um pedido.';
    }

    // CARDÁPIO
    if (msg.includes('cardapio') || msg.includes('menu')) {
      this.context = 'esperando_cardapio';
      return 'Temos pizzas salgadas e doces 🍕\nVocê quer ver sabores salgados ou doces?';
    }

    // DOCES 
    if (msg.includes('doce')) {
      return `
        🍫 Sabores doces:
        - Chocolate com Morango
        - Banana com Canela

        Quer ver os preços ou fazer um pedido?
            `;
          }

          // SALGADOS
          if (msg.includes('salgado')) {
            return `
        🍖 Sabores salgados:
        - Calabresa
        - Mussarela
        - Portuguesa
        - Frango com Catupiry
        - Quatro Queijos

        Quer ver os preços ou fazer um pedido?
      `;
    }

    // SABORES GENÉRICO
    if (msg.includes('sabor')) {
      return 'Temos sabores salgados e doces 🍕\nQuer ver os salgados ou doces?';
    }

    // HUMANO
    if (msg.match(/atendente|humano|pessoa|falar com/)) {
      return 'Você pode falar com um atendente pelo WhatsApp: (42) 99999-8888 📱';
    }

    // PEDIDO
    if (msg.match(/pedido|pedir|comprar/)) {
      return 'Faça seu pedido pelo WhatsApp: (42) 99999-8888 ou pelo site pizzariahahn.com 🍕';
    }

    // PREÇO
    if (msg.match(/preco|valor|quanto/)) {
      return 'As pizzas médias custam R$35 e grandes R$50 💰';
    }

    // HORÁRIO
    if (msg.match(/horario|abre|fecha/)) {
      return 'Funcionamos todos os dias das 18h às 23h 🕒';
    }

    // ENTREGA
    if (msg.match(/entrega|delivery/)) {
      return 'Entregamos em toda Ponta Grossa 🚚\nTempo médio: 30 a 40 minutos.';
    }

    return null;
  },


  compareTwoStrings: function (first, second) {
    first = first.replace(/\s+/g, '')
    second = second.replace(/\s+/g, '')

    if (first === second) return 1;
    if (first.length < 2 || second.length < 2) return 0;

    let firstBigrams = new Map();
    for (let i = 0; i < first.length - 1; i++) {
      const bigram = first.substring(i, i + 2);
      const count = firstBigrams.has(bigram)
        ? firstBigrams.get(bigram) + 1
        : 1;

      firstBigrams.set(bigram, count);
    };

    let intersectionSize = 0;
    for (let i = 0; i < second.length - 1; i++) {
      const bigram = second.substring(i, i + 2);
      const count = firstBigrams.has(bigram)
        ? firstBigrams.get(bigram)
        : 0;

      if (count > 0) {
        firstBigrams.set(bigram, count - 1);
        intersectionSize++;
      }
    }

    return (2.0 * intersectionSize) / (first.length + second.length - 2);
  },

  stringSimilarity: function (mainString, targetStrings) {
    const ratings = [];
    let bestMatchIndex = 0;

    for (let i = 0; i < targetStrings.length; i++) {
      const currentTargetString = targetStrings[i];
      const currentRating = this.compareTwoStrings(mainString, currentTargetString)
      ratings.push({target: currentTargetString, rating: currentRating})
      if (currentRating > ratings[bestMatchIndex].rating) {
        bestMatchIndex = i
      }
    }

    const bestMatch = ratings[bestMatchIndex]

    return { ratings: ratings, bestMatch: bestMatch, bestMatchIndex: bestMatchIndex };
  },
};

// Define a função randomUUID() se ela não existir.
function uuidPolyfill() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (char) {
    const randomNumber = Math.random() * 16 | 0;
    const result = char === 'x' ? randomNumber : (randomNumber & 0x3 | 0x8);
    return result.toString(16);
  });
}

// Este código permite que o Chatbot seja usado tanto no navegador quanto
// no NodeJS. Isso é chamado de UMD (Universal Module Definition).
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    // AMD
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    // Node/CommonJS
    module.exports = factory();
  } else {
    // Cria um fallback se window.crypto for undefined.
    if (typeof root.crypto === 'undefined') {
      try {
        root.crypto = {};
      } catch (e) {}
    }

    // Cria uma função fallback crypto.randomUUID().
    if (root.crypto && typeof root.crypto.randomUUID !== 'function') {
      try {
        root.crypto.randomUUID = uuidPolyfill;
      } catch (e) {}
    }

    // Browser global
    root.Chatbot = factory();
    root.chatbot = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  return Chatbot;
}));

export default Chatbot;