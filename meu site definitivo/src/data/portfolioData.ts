import { Project, Technology, LearningItem, BuildingItem, GoalItem, ContactInfo } from '../types';

export const personalDetails = {
  name: "Jhon Vitor Cardoso dos Santos",
  shortName: "Jhon Vitor",
  role: "Estudante de ADS & Desenvolvedor Iniciante",
  subRole: "Desenvolvedor Web & Vibe Coder",
  location: "Brasil",
  availability: "Disponível para Oportunidades na Área de TI",
  heroDescription: "Tenho 19 anos, sou iniciante na área de TI e estudante de Análise e Desenvolvimento de Sistemas (ADS). Como Vibe Coder, utilizo a Inteligência Artificial para acelerar meu aprendizado, criar projetos web modernos e resolver problemas.",
  aboutText: [
    "Tenho 19 anos e sou iniciante na área de Tecnologia da Informação. Atualmente cursando Análise e Desenvolvimento de Sistemas (ADS), me identifico como Vibe Coder: combino inteligência artificial e lógica para aprender e criar soluções com agilidade.",
    "Estou desenvolvendo minha base em HTML5, CSS3 e JavaScript, enquanto me aprofundo em React. Destaco como minhas principais qualidades a proatividade, a facilidade para aprendizado rápido, a adaptabilidade a novas ferramentas e uma forte dedicação para resolver problemas com entusiasmo.",
    "Meu objetivo principal é conseguir meu primeiro trabalho na área de TI, onde possa aplicar meus conhecimentos, evoluir diariamente e agregar valor à equipe e aos clientes."
  ],
  highlights: [
    "19 Anos",
    "Iniciante na Área de TI",
    "Estudante de ADS",
    "Aprendizado Rápido & Curioso",
    "Proativo & Dedicado",
    "HTML, CSS & JavaScript",
    "Prática com IA Generativa (Vibe Coding)"
  ]
};

export const defaultContactInfo: ContactInfo = {
  github: "https://github.com/jhonvitorcardoso",
  linkedin: "https://linkedin.com/in/jhonvitorcardoso",
  email: "jv.vibecoder9@gmail.com",
  whatsapp: "https://wa.me/5545999849718",
  whatsappFormatted: "+55 (45) 99984-9718",
  location: "Brasil",
  status: "Em Busca de Oportunidade na Área de TI"
};

export const technologiesData: Technology[] = [
  {
    id: "html",
    name: "HTML5",
    category: "frontend",
    iconName: "Code",
    description: "Estruturação de páginas web, tags básicas e introdução a boas práticas de marcação semântica.",
    level: "Iniciante",
    color: "#E34F26"
  },
  {
    id: "css",
    name: "CSS3 / Tailwind",
    category: "frontend",
    iconName: "Palette",
    description: "Estilização visual, cores, espaçamentos, conceitos de Flexbox e utilitários do Tailwind CSS.",
    level: "Iniciante",
    color: "#1572B6"
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    iconName: "FileCode",
    description: "Fundamentos de lógica de programação, variáveis, funções, eventos e manipulação simples de elementos.",
    level: "Iniciante",
    color: "#F7DF1E"
  },
  {
    id: "react",
    name: "React",
    category: "frontend",
    iconName: "Atom",
    description: "Estudando componentes, introdução a props, useState e construção de pequenas interfaces interativas.",
    level: "Em Aprendizado",
    color: "#61DAFB"
  },
  {
    id: "git",
    name: "Git",
    category: "tools",
    iconName: "GitBranch",
    description: "Comandos fundamentais de controle de versão (init, add, commit, push) para salvar alterações de código.",
    level: "Iniciante",
    color: "#F05032"
  },
  {
    id: "github",
    name: "GitHub",
    category: "tools",
    iconName: "Github",
    description: "Criação de repositórios, publicação de projetos online e organização do perfil de desenvolvedor.",
    level: "Iniciante",
    color: "#FFFFFF"
  },
  {
    id: "ia",
    name: "IA Generativa",
    category: "ai",
    iconName: "Sparkles",
    description: "Ferramenta central de Vibe Coding: engenharia de prompts, auxílio no aprendizado de código e criação rápida.",
    level: "Em Aprendizado",
    color: "#3B82F6"
  }
];

export const initialProjectsData: Project[] = [];

export const learningItemsData: LearningItem[] = [
  {
    id: "learn-1",
    name: "HTML5 Semântico",
    status: "completed",
    statusLabel: "Concluído",
    description: "Estruturação limpa, boas práticas de acessibilidade e tags semânticas.",
    category: "Fundamentos Web"
  },
  {
    id: "learn-2",
    name: "CSS3 Avançado & Layouts",
    status: "completed",
    statusLabel: "Concluído",
    description: "Flexbox, CSS Grid, Responsividade e Tailwind CSS.",
    category: "Estilização"
  },
  {
    id: "learn-3",
    name: "JavaScript Moderno (ES6+)",
    status: "completed",
    statusLabel: "Concluído",
    description: "Lógica, manipulação do DOM, funções assíncronas e APIs.",
    category: "Linguagens"
  },
  {
    id: "learn-4",
    name: "React & Hooks",
    status: "in-progress",
    statusLabel: "Em Progresso",
    description: "Componentização, useState, useEffect, Context API e boas práticas.",
    category: "Frameworks"
  },
  {
    id: "learn-5",
    name: "TypeScript",
    status: "in-progress",
    statusLabel: "Em Progresso",
    description: "Tipagem estática, interfaces e maior segurança no desenvolvimento.",
    category: "Linguagens"
  },
  {
    id: "learn-6",
    name: "Next.js & SSR",
    status: "next",
    statusLabel: "Próximo Passo",
    description: "Renderização do lado do servidor e rotas dinâmicas.",
    category: "Frameworks"
  },
  {
    id: "learn-7",
    name: "Node.js & Express",
    status: "in-progress",
    statusLabel: "Em Progresso",
    description: "Criação de APIs RESTful e integração com o frontend.",
    category: "Backend"
  },
  {
    id: "learn-8",
    name: "Banco de Dados (SQL & NoSQL)",
    status: "in-progress",
    statusLabel: "Em Progresso",
    description: "PostgreSQL, MySQL, modelagem de dados e conceitos NoSQL.",
    category: "Banco de Dados"
  }
];

export const currentlyBuildingData: BuildingItem[] = [
  {
    id: "build-1",
    title: "Site para Barbearia",
    description: "Sistema web com tabela visual de serviços, galeria interativa de estilos e formulário de agendamento direto via WhatsApp.",
    techs: ["React", "Tailwind CSS", "JavaScript"],
    progress: 85,
    statusTag: "Fase Final"
  },
  {
    id: "build-2",
    title: "Landing Page para Empresas",
    description: "Modelo de landing page comercial focado em alta velocidade de carregamento, SEO e taxas de conversão elevadas.",
    techs: ["HTML5", "CSS3", "JavaScript", "Tailwind"],
    progress: 70,
    statusTag: "Em Desenvolvimento"
  },
  {
    id: "build-3",
    title: "Estudos Avançados de React",
    description: "Criação de aplicações práticas para consolidar conceitos de estado complexo, navegação e consumo de APIs REST.",
    techs: ["React", "React Router", "Context API"],
    progress: 60,
    statusTag: "Estudo Diário"
  },
  {
    id: "build-4",
    title: "Estudos de IA Generativa",
    description: "Exploração de chamadas a APIs de modelos de linguagem para adicionar recursos inteligentes em interfaces web.",
    techs: ["JavaScript", "IA Generativa", "Prompts"],
    progress: 50,
    statusTag: "Pesquisa & Prática"
  },
  {
    id: "build-5",
    title: "Novos Desafios & Algoritmos",
    description: "Resolução contínua de exercícios de lógica de programação para aprimorar a capacidade de resolução de problemas.",
    techs: ["Lógica", "JavaScript", "Estruturas de Dados"],
    progress: 75,
    statusTag: "Contínuo"
  }
];

export const goalsData: GoalItem[] = [
  {
    id: "goal-1",
    title: "Trabalho na Área de TI",
    description: "Conseguir minha primeira oportunidade no mercado de trabalho em Tecnologia da Informação para contribuir com proatividade e evoluir na prática.",
    completed: false,
    targetYear: "Meta Principal"
  },
  {
    id: "goal-2",
    title: "Criar Sites Profissionais para Clientes",
    description: "Desenvolver landing pages e websites modernos, rápidos e responsivos para pequenas empresas e empreendedores.",
    completed: false,
    targetYear: "Em andamento"
  },
  {
    id: "goal-3",
    title: "Aprender Novas Tecnologias Continuamente",
    description: "Aprofundar os conhecimentos em React, TypeScript, Node.js e dominar o uso de Inteligência Artificial no desenvolvimento.",
    completed: false,
    targetYear: "Constante"
  },
  {
    id: "goal-4",
    title: "Construir uma Carreira Sólida em Tecnologia",
    description: "Tornar-se um profissional qualificado, apto a resolver problemas complexos com boas práticas e inovação.",
    completed: false,
    targetYear: "Longo Prazo"
  }
];
