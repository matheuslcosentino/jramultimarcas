/* ==========================================================================
   JRA MULTIMARCAS — MECÂNICA AUTOMOTIVA — CONFIGURAÇÃO CENTRAL
   Fontes (conferidas em 02/12/2026):
   • Logo enviada pelo cliente
   • Google Maps "Jra multimarcas navegantes" (endereço, telefone, horários,
     nota, avaliações, serviços citados em avaliação, acessibilidade, pagamentos)
   • Receita Federal via Solutudo (razão social, CNPJ, abertura em 2016)
   • Texto enviado pelo cliente ("atuação na área desde 1986")
   ========================================================================== */
window.SITE_CONFIG = {
  business: {
    name: 'JRA Multimarcas',
    tagline: 'Mecânica Automotiva',
    legalName: 'Jose Rodrigues Alves - JRA Multimarcas',
    cnpj: '24.843.753/0001-27',
    since: 1986, // "atuação na área desde 1986" (divulgação local). Confirme com o cliente.
  },

  contact: {
    whatsapp: { number: '5547999311801', display: '(47) 99931-1801' },
    facebook: { label: 'Jra multimarcas navegantes', url: 'https://www.facebook.com/Jramultimarcasnavegantes' },
  },

  messages: {
    general: 'Olá! Vim pelo site da JRA Multimarcas e gostaria de agendar um horário para o meu carro.',
    service: 'Olá! Vim pelo site da JRA Multimarcas e gostaria de um orçamento de {servico}.',
    symptom: 'Olá! Vim pelo site da JRA Multimarcas. Meu carro está com: {sintoma}. Podem me ajudar?',
  },

  address: {
    street: 'R. José Francisco Laurindo, 2007 (fundos)',
    district: 'São Domingos',
    city: 'Navegantes',
    state: 'SC',
    zip: '88370-700', // Google; a Receita Federal mostra 88370-750
    geo: { lat: -26.8788249, lng: -48.6806505 },
    mapsQuery: 'Jra multimarcas navegantes', // nome exato da ficha no Google Maps
  },

  // Google Maps: seg. a qui. 06:30–18:30; sexta aparece como "03:30–18:30",
  // o que parece erro de digitação no Google. Usamos 06:30 na sexta. CONFIRME com o cliente.
  // days: 0 = domingo … 6 = sábado
  hours: [
    { label: 'Segunda a sexta', days: [1, 2, 3, 4, 5], ranges: [['06:30', '18:30']] },
    { label: 'Sábado e domingo', days: [0, 6], ranges: [] },
  ],
  hoursNote: 'Recomendamos agendar o horário pelo WhatsApp.',

  rating: { value: '5,0', count: 5, source: 'Google' },

  // Serviços citados numa avaliação do Google
  services: [
    { icon: 'wrench', name: 'Manutenção de automóveis', text: 'Manutenção e reparo mecânico para carros de várias marcas.' },
    { icon: 'oil', name: 'Troca de óleo e lubrificantes', text: 'Óleo e lubrificação em dia para o motor trabalhar bem.' },
    { icon: 'filter', name: 'Filtros de ar e de cabine', text: 'Troca do filtro de ar do motor e do filtro de cabine (ar-condicionado).' },
    { icon: 'suspension', name: 'Suspensão e direção', text: 'Reparo de suspensão e direção para o carro rodar firme e seguro.' },
    { icon: 'sparkle', name: 'Limpeza geral do veículo', text: 'Limpeza geral para o carro voltar para você caprichado.' },
  ],

  // Atalhos "O que seu carro está sentindo?" (sintomas na fala do cliente)
  symptoms: [
    { icon: 'noise', title: 'Barulho estranho', text: 'Rangido, batida ou chiado que não tinha antes.' },
    { icon: 'dash', title: 'Luz acesa no painel', text: 'Alguma luz de alerta acendeu e não apagou.' },
    { icon: 'brake', title: 'Freio diferente', text: 'Pedal mole, chiado ou o carro puxando ao frear.' },
    { icon: 'engine', title: 'Falhando ou sem força', text: 'Engasgando, tremendo ou demorando para pegar.' },
    { icon: 'drop', title: 'Vazamento', text: 'Mancha de óleo ou água embaixo do carro.' },
    { icon: 'wrench', title: 'Hora da revisão', text: 'Quer deixar o carro em dia antes que dê problema.' },
  ],

  // Avaliações do Google (texto literal; só o primeiro nome)
  reviews: [
    { author: 'Phillype', text: 'Grande profissional, preço justo, e bom atendimento!' },
    { author: 'Rafael', text: 'Muito atencioso, e honesto.' },
    { author: 'Richard', text: 'Muito bom, nota 10.' },
  ],

  // Google Maps → Sobre
  amenities: [
    { icon: 'card', text: 'Cartão de crédito e débito' },
    { icon: 'nfc', text: 'Pagamento por aproximação' },
    { icon: 'wheel', text: 'Entrada e estacionamento acessíveis' },
    { icon: 'wc', text: 'Banheiro para clientes' },
  ],

  faq: [
    { q: 'Vocês atendem qualquer marca de carro?', a: 'Sim. A JRA é uma mecânica multimarcas e atende carros de diversas marcas.' },
    { q: 'Preciso agendar?', a: 'É recomendado marcar hora. Chame no WhatsApp {whatsapp} e combinamos o melhor dia para você.' },
    { q: 'Qual o horário de funcionamento?', a: '{horarios}' },
    { q: 'Onde fica a oficina?', a: 'Na {endereco}.' },
    { q: 'Quais formas de pagamento vocês aceitam?', a: 'Cartão de crédito, cartão de débito e pagamento por aproximação (celular ou relógio).' },
    { q: 'Como peço um orçamento?', a: 'Preencha o formulário de orçamento aqui no site ou mande uma mensagem no WhatsApp {whatsapp} contando o modelo do carro e o que está acontecendo.' },
  ],
};
