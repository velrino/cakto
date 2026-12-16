export const copy = {
  pt: {
    nav: ["Como funciona", "Integrações", "Dúvidas"],
    docs: "Documentação",
    connect: "Conectar agora",
    cta: "Conectar minha IA",
    description:
      "Conecte sua IA à Cakto para acompanhar vendas e gerenciar produtos em uma conversa.",
    examples: [
      [
        "Acompanhe suas vendas",
        "Quanto vendi hoje? Separe o total por produto e forma de pagamento.",
      ],
      [
        "Crie produtos",
        "Prepare um novo produto para o meu curso de fotografia por R$ 197.",
      ],
      [
        "Analise assinaturas",
        "Quantas assinaturas estão ativas? Liste os planos com mais clientes.",
      ],
    ],
    example: "Exemplo de pedido",
    copy: "Copiar",
    copied: "Copiado",
    fail: "Selecione e copie o texto manualmente.",
    choose: "Escolha sua IA",
    setup: "Como conectar",
    close: "Fechar",
    skip: "Mostrar tudo",
    back: "Trocar IA",
    remote: "Endereço do servidor",
    command: "Comando para o terminal",
    steps: {
      chatgpt:
        "No ChatGPT, ative o Modo de desenvolvedor em Configurações → Apps e conectores → Configurações avançadas. Volte a Apps e conectores, clique em Criar, use o nome Cakto, cole o endereço abaixo e escolha OAuth.",
      claude:
        "No Claude, abra Configurações → Conectores e adicione um conector personalizado. Use o nome Cakto e cole o endereço abaixo.",
      cursor:
        "Nas configurações do Cursor, abra Tools & MCP. Adicione o servidor remoto ao arquivo de configuração MCP. Se já houver servidores, acrescente apenas a entrada cakto.",
      codex: "Com o Codex CLI instalado, execute o comando abaixo no terminal.",
      vscode:
        "Na paleta de comandos do VS Code, execute MCP: Add Server. Escolha HTTP, cole o endereço abaixo e use o nome cakto.",
    },
    auth: "Ao conectar, confira as permissões e autorize no site da Cakto. Depois, pergunte à sua IA “Quanto vendi hoje?”.",
    faq: "Perguntas frequentes",
    questions: [
      [
        "O que é o Cakto MCP?",
        "É um servidor remoto que usa o Model Context Protocol para conectar sua IA à documentação e à API da Cakto. Você pode consultar dados e solicitar ações em linguagem natural.",
      ],
      [
        "Preciso instalar alguma coisa?",
        "O servidor é hospedado pela Cakto. Você precisa de um aplicativo com suporte a MCP remoto. Alguns aplicativos exigem um plano específico ou acesso ao modo de desenvolvedor.",
      ],
      [
        "Minha IA pode alterar dados da conta?",
        "Depende das permissões concedidas. A ferramenta de execução da Cakto permite pré-visualizar alterações antes de confirmá-las. Revise o pedido e conceda apenas os acessos necessários.",
      ],
      [
        "Preciso enviar minha senha à IA?",
        "Não. Faça a autenticação diretamente na página oficial da Cakto. Nunca compartilhe senhas, códigos ou chaves de API no chat.",
      ],
    ],
    menu: "Menu",
    file: "Configuração MCP",
  },
  en: {
    nav: ["How it works", "Integrations", "FAQ"],
    docs: "Documentation",
    connect: "Connect now",
    cta: "Connect my AI",
    description:
      "Connect your AI to Cakto to track sales and manage products in a conversation.",
    examples: [
      [
        "Track sales",
        "How much did I sell today? Break it down by product and payment method.",
      ],
      [
        "Create products",
        "Prepare a new product for my photography course priced at R$197.",
      ],
      [
        "Analyze subscriptions",
        "How many subscriptions are active? List the plans with the most subscribers.",
      ],
    ],
    example: "Sample prompt",
    copy: "Copy",
    copied: "Copied",
    fail: "Select and copy the text manually.",
    choose: "Choose your AI",
    setup: "How to connect",
    close: "Close",
    skip: "Show all",
    back: "Change AI",
    remote: "Server URL",
    command: "Terminal command",
    steps: {
      chatgpt:
        "In ChatGPT, enable Developer mode in Settings → Apps and connectors → Advanced settings. Return to Apps and connectors, click Create, name the app Cakto, paste the URL below and select OAuth.",
      claude:
        "In Claude, open Settings → Connectors and add a custom connector. Name it Cakto and paste the URL below.",
      cursor:
        "In Cursor settings, open Tools & MCP. Add the remote server to your MCP configuration file. If you already have servers, merge only the cakto entry.",
      codex:
        "With the Codex CLI installed, run the command below in your terminal.",
      vscode:
        "In the VS Code command palette, run MCP: Add Server. Choose HTTP, paste the URL below and name the server cakto.",
    },
    auth: "When connecting, review permissions and authorize access on the Cakto website. Then ask your AI “How much did I sell today?”",
    faq: "Frequently asked questions",
    questions: [
      [
        "What is Cakto MCP?",
        "A remote server that uses the Model Context Protocol to connect your AI to Cakto’s documentation and API. Ask questions and request actions in plain language.",
      ],
      [
        "Do I need to install anything?",
        "Cakto hosts the server. You need an app that supports remote MCP servers. Some apps require a specific plan or access to developer mode.",
      ],
      [
        "Can my AI change my account data?",
        "That depends on the permissions you grant. Cakto’s execution tool supports previewing changes before confirmation. Review requests and grant only the access you need.",
      ],
      [
        "Should I send my password to the AI?",
        "No. Sign in directly on the official Cakto website. Never share passwords, verification codes or API keys in chat.",
      ],
    ],
    menu: "Menu",
    file: "MCP configuration",
  },
};
