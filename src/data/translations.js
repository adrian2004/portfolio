const translations = {
  'pt-br': {
    nav: {
      home: 'Início',
      about: 'Sobre',
      skills: 'Skills',
      services: 'Serviços',
      portfolio: 'Portfólio',
      contact: 'Contato',
      aria: 'Navegação principal',
      lang_aria: 'Alternar idioma entre português e inglês',
      menu_open: 'Abrir menu',
      menu_close: 'Fechar menu',
      skip: 'Pular para o conteúdo',
    },
    hero: {
      greeting: 'Olá, eu sou',
      name: 'Adrian Jaquier',
      title: 'Infraestrutura',
      titleHighlight: '& Cibersegurança',
      description:
        'Protegendo infraestruturas críticas, fortalecendo sistemas e entregando ambientes resilientes com excelência técnica.',
      cta_about: 'Saiba mais',
      cta_contact: 'Entre em contato',
      scroll: 'Role para baixo',
      available: 'Disponível para projetos',
      location: 'Brasil · Remoto',
    },
    about: {
      section_label: 'SOBRE MIM',
      headline: 'Protegendo infraestruturas com excelência técnica',
      p1: 'Sou analista de infraestrutura e cibersegurança com experiência sólida em ambientes corporativos de alta disponibilidade. Minha atuação abrange desde a administração de servidores e redes até a implementação de estratégias avançadas de segurança.',
      p2: 'Atuo com monitoramento contínuo, resposta a incidentes, hardening de sistemas e containerização com Docker e Kubernetes, sempre priorizando a resiliência e a segurança da informação.',
      cta: 'Ver meus serviços',
      stats: {
        years: { value: '8+', label: 'Anos de experiência' },
        projects: { value: '50+', label: 'Projetos entregues' },
        incidents: { value: '200+', label: 'Incidentes resolvidos' },
        uptime: { value: '99.9%', label: 'Uptime garantido' },
      },
    },
    skills: {
      section_label: 'MINHAS SKILLS',
      headline: 'Tecnologias e competências',
      counter: 'competências',
      categories: {
        infra: 'Infraestrutura',
        cloud: 'Cloud',
        security: 'Cibersegurança',
        containers: 'Containers & Orquestração',
      },
    },
    services: {
      section_label: 'SERVIÇOS',
      headline: 'O que posso fazer por você',
      items: [
        {
          id: 'hardening',
          title: 'Hardening & Segurança',
          description:
            'Fortalecimento de sistemas operacionais, servidores e serviços reduzindo a superfície de ataque.',
        },
        {
          id: 'servers',
          title: 'Gestão de Servidores',
          description:
            'Administração de servidores Linux e Windows Server em ambientes de alta disponibilidade.',
        },
        {
          id: 'cloud',
          title: 'Cloud Oracle (OCI)',
          description:
            'Implantação e gestão de recursos na Oracle Cloud Infrastructure com foco em segurança e custo.',
        },
        {
          id: 'siem',
          title: 'SIEM & SOC',
          description:
            'Monitoramento contínuo de eventos de segurança, correlação de logs e resposta a incidentes.',
        },
        {
          id: 'monitoring',
          title: 'Monitoramento',
          description:
            'Implementação de stacks de monitoramento com Zabbix e Grafana para visibilidade total do ambiente.',
        },
        {
          id: 'containers',
          title: 'Containerização',
          description:
            'Orquestração de containers com Docker e Kubernetes para ambientes escaláveis e resilientes.',
        },
        {
          id: 'postgres',
          title: 'Banco de Dados PostgreSQL',
          description:
            'Hardening, tuning e administração de PostgreSQL — desempenho, disponibilidade e segurança dos dados.',
        },
      ],
    },
    portfolio: {
      section_label: 'PORTFÓLIO',
      headline: 'Projetos realizados',
      counter: 'projetos',
      projects: [
        {
          id: 'audit',
          title: 'Consultoria em Auditoria de Compliance',
          description:
            'Consultoria em auditoria de compliance de segurança da informação para a Amazon, com avaliação de controles e adequação de processos.',
          tags: ['Auditoria', 'Compliance', 'Segurança da Informação'],
        },
        {
          id: 'monitoring',
          title: 'Ambiente de Monitoramento com Zabbix e Grafana',
          description:
            'Implantação da stack de monitoramento com painéis e alertas, cobrindo mais de 60 ativos.',
          tags: ['Zabbix', 'Grafana', 'Monitoramento'],
        },
        {
          id: 'siem',
          title: 'Implantação de SIEM com Wazuh',
          description:
            'SIEM Wazuh implantado com coleta e correlação de eventos em mais de 60 ativos monitorados.',
          tags: ['Wazuh', 'SIEM', 'SOC'],
        },
        {
          id: 'postgres',
          title: 'Hardening e Tuning de PostgreSQL',
          description:
            'Fortalecimento e ajuste fino de bancos PostgreSQL, com ganho de desempenho e redução da superfície de ataque.',
          tags: ['PostgreSQL', 'Hardening', 'Performance'],
        },
        {
          id: 'containers',
          title: 'Ambiente Conteinerizado com Docker',
          description:
            'Construção de ambiente conteinerizado com Docker, orquestrado e monitorado com Kubernetes.',
          tags: ['Docker', 'Kubernetes', 'Containers'],
        },
        {
          id: 'hardening',
          title: 'Hardening de Servidores Linux',
          description:
            'Fortalecimento de servidores Linux seguindo benchmarks de mercado, reduzindo a superfície de ataque.',
          tags: ['Linux', 'Hardening', 'CIS'],
        },
        {
          id: 'cloudcost',
          title: 'Ambiente Cloud com Custo e Performance sob Controle',
          description:
            'Configuração de ambiente cloud voltada à regulação de custo e ao desempenho dos recursos.',
          tags: ['Cloud', 'FinOps', 'Performance'],
        },
      ],
    },
    contact: {
      section_label: 'CONTATO',
      headline: 'Vamos trabalhar juntos?',
      description:
        'Estou disponível para projetos de consultoria e parcerias. Entre em contato e vamos conversar.',
      mail_subject: 'Contato via portfólio',
      info: {
        email_label: 'Email',
        phone_label: 'Telefone',
        location_label: 'Localização',
        // email e telefone vêm de data/profile.js (não dependem de idioma)
        location: 'Brasil',
      },
      form: {
        name: 'Seu nome',
        email: 'Seu email',
        message: 'Sua mensagem',
        submit: 'Enviar mensagem',
        success: 'Mensagem enviada com sucesso!',
        success_hint: 'Seu cliente de email deve ter aberto com a mensagem pronta.',
        disclaimer: 'O envio abre seu cliente de email com a mensagem preenchida.',
      },
    },
    footer: {
      tagline:
        'Infraestrutura resiliente e segurança da informação para ambientes corporativos críticos.',
      rights: 'Todos os direitos reservados.',
      nav_title: 'Navegação',
      contact_title: 'Contato',
      social_title: 'Redes sociais',
      back_to_top: 'Voltar ao topo',
    },
  },

  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      services: 'Services',
      portfolio: 'Portfolio',
      contact: 'Contact',
      aria: 'Main navigation',
      lang_aria: 'Switch language between Portuguese and English',
      menu_open: 'Open menu',
      menu_close: 'Close menu',
      skip: 'Skip to content',
    },
    hero: {
      greeting: "Hello, I'm",
      name: 'Adrian Jaquier',
      title: 'Infrastructure',
      titleHighlight: '& Cybersecurity',
      description:
        'Protecting critical infrastructures, strengthening systems, and delivering resilient environments with technical excellence.',
      cta_about: 'Learn more',
      cta_contact: 'Get in touch',
      scroll: 'Scroll down',
      available: 'Available for hire',
      location: 'Brazil · Remote',
    },
    about: {
      section_label: 'ABOUT ME',
      headline: 'Protecting infrastructure with technical excellence',
      p1: "I'm an infrastructure and cybersecurity analyst with solid experience in high-availability corporate environments. My work spans from server and network administration to the implementation of advanced security strategies.",
      p2: 'I work with continuous monitoring, incident response, system hardening, and containerization with Docker and Kubernetes, always prioritizing resilience and information security.',
      cta: 'View my services',
      stats: {
        years: { value: '8+', label: 'Years of experience' },
        projects: { value: '50+', label: 'Projects delivered' },
        incidents: { value: '200+', label: 'Incidents resolved' },
        uptime: { value: '99.9%', label: 'Guaranteed uptime' },
      },
    },
    skills: {
      section_label: 'MY SKILLS',
      headline: 'Technologies & competencies',
      counter: 'competencies',
      categories: {
        infra: 'Infrastructure',
        cloud: 'Cloud',
        security: 'Cybersecurity',
        containers: 'Containers & Orchestration',
      },
    },
    services: {
      section_label: 'SERVICES',
      headline: 'What I can do for you',
      items: [
        {
          id: 'hardening',
          title: 'Hardening & Security',
          description:
            'Strengthening operating systems, servers, and services by reducing the attack surface.',
        },
        {
          id: 'servers',
          title: 'Server Management',
          description:
            'Administration of Linux and Windows Server environments with high availability.',
        },
        {
          id: 'cloud',
          title: 'Oracle Cloud (OCI)',
          description:
            'Deployment and management of Oracle Cloud Infrastructure resources with a focus on security and cost.',
        },
        {
          id: 'siem',
          title: 'SIEM & SOC',
          description:
            'Continuous monitoring of security events, log correlation, and incident response.',
        },
        {
          id: 'monitoring',
          title: 'Monitoring',
          description:
            'Implementation of monitoring stacks with Zabbix and Grafana for full environment visibility.',
        },
        {
          id: 'containers',
          title: 'Containerization',
          description:
            'Container orchestration with Docker and Kubernetes for scalable and resilient environments.',
        },
        {
          id: 'postgres',
          title: 'PostgreSQL Databases',
          description:
            'PostgreSQL hardening, tuning and administration — performance, availability and data security.',
        },
      ],
    },
    portfolio: {
      section_label: 'PORTFOLIO',
      headline: 'Featured projects',
      counter: 'projects',
      projects: [
        {
          id: 'audit',
          title: 'Compliance Audit Consulting',
          description:
            'Information security compliance audit consulting for Amazon, covering control assessment and process adequacy.',
          tags: ['Audit', 'Compliance', 'Information Security'],
        },
        {
          id: 'monitoring',
          title: 'Monitoring Environment with Zabbix and Grafana',
          description:
            'Monitoring stack deployment with dashboards and alerts, covering more than 60 assets.',
          tags: ['Zabbix', 'Grafana', 'Monitoring'],
        },
        {
          id: 'siem',
          title: 'SIEM Deployment with Wazuh',
          description:
            'Wazuh SIEM deployed with event collection and correlation across more than 60 monitored assets.',
          tags: ['Wazuh', 'SIEM', 'SOC'],
        },
        {
          id: 'postgres',
          title: 'PostgreSQL Hardening and Tuning',
          description:
            'Hardening and fine-tuning of PostgreSQL databases, improving performance and reducing the attack surface.',
          tags: ['PostgreSQL', 'Hardening', 'Performance'],
        },
        {
          id: 'containers',
          title: 'Containerized Environment with Docker',
          description:
            'Containerized environment built with Docker, orchestrated and monitored with Kubernetes.',
          tags: ['Docker', 'Kubernetes', 'Containers'],
        },
        {
          id: 'hardening',
          title: 'Linux Server Hardening',
          description:
            'Linux server hardening following industry benchmarks, reducing the attack surface.',
          tags: ['Linux', 'Hardening', 'CIS'],
        },
        {
          id: 'cloudcost',
          title: 'Cloud Environment with Cost and Performance Under Control',
          description:
            'Cloud environment configured for cost regulation and resource performance.',
          tags: ['Cloud', 'FinOps', 'Performance'],
        },
      ],
    },
    contact: {
      section_label: 'CONTACT',
      headline: "Let's work together?",
      description:
        'Available for consulting projects and partnerships. Get in touch and let\'s talk.',
      mail_subject: 'Contact via portfolio',
      info: {
        email_label: 'Email',
        phone_label: 'Phone',
        location_label: 'Location',
        // email and phone live in data/profile.js (language-independent)
        location: 'Brazil',
      },
      form: {
        name: 'Your name',
        email: 'Your email',
        message: 'Your message',
        submit: 'Send message',
        success: 'Message sent successfully!',
        success_hint: 'Your email client should have opened with the message ready.',
        disclaimer: 'Submitting opens your email client with the message pre-filled.',
      },
    },
    footer: {
      tagline:
        'Resilient infrastructure and information security for critical corporate environments.',
      rights: 'All rights reserved.',
      nav_title: 'Navigation',
      contact_title: 'Contact',
      social_title: 'Social networks',
      back_to_top: 'Back to top',
    },
  },
};

export default translations;
