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
      soft_title: 'Como eu trabalho',
      soft: {
        listening: {
          title: 'Escuta ativa',
          desc: 'Entendo o problema inteiro antes de propor solução — inclusive o que não foi dito no chamado.',
        },
        communication: {
          title: 'Comunicação clara',
          desc: 'Traduzo o técnico para quem decide, sem jargão e sem esconder o risco real.',
        },
        teamwork: {
          title: 'Integração com o time',
          desc: 'Entro no fluxo de trabalho que já existe e assumo minha parte sem criar atrito.',
        },
        product: {
          title: 'Visão de produto',
          desc: 'Atuo junto do negócio priorizando entrega: infraestrutura existe para o produto rodar.',
        },
      },
    },
    services: {
      section_label: 'SERVIÇOS',
      headline: 'O que posso fazer por você',
      rotator: [
        'Hardening',
        'Servidores',
        'Cloud',
        'SIEM/SOC',
        'Monitoramento',
        'Containers',
        'PostgreSQL',
        'Compliance',
      ],
    },
    portfolio: {
      section_label: 'PORTFÓLIO',
      headline: 'Projetos realizados',
      counter: 'projetos',
      modal: {
        open: 'Ver detalhes',
        close: 'Fechar',
        prev: 'Anterior',
        next: 'Próximo',
        cta: 'Falar sobre esse projeto',
        cta_message:
          'Olá! Vi o projeto "{project}" no seu portfólio e gostaria de saber mais sobre ele.',
        labels: {
          context: 'Contexto',
          actions: 'O que eu fiz',
          result: 'Resultado',
        },
      },
      projects: [
        {
          id: 'audit',
          title: 'Consultoria em Auditoria de Compliance',
          description:
            'Consultoria em auditoria de compliance de segurança da informação para a Amazon, com avaliação de controles e adequação de processos.',
          tags: ['Auditoria', 'Compliance', 'Segurança da Informação'],
          detail: {
            context:
              'A operação precisava demonstrar aderência aos controles de segurança da informação exigidos em auditoria formal.',
            actions:
              'Avaliei os controles já existentes, mapeei as lacunas em relação ao que era exigido e adequei os processos junto das áreas responsáveis.',
            result:
              'Controles documentados e processos ajustados, com as lacunas de conformidade tratadas antes da auditoria.',
          },
        },
        {
          id: 'monitoring',
          title: 'Ambiente de Monitoramento com Zabbix e Grafana',
          description:
            'Implantação da stack de monitoramento com painéis e alertas, cobrindo mais de 60 ativos.',
          tags: ['Zabbix', 'Grafana', 'Monitoramento'],
          detail: {
            context:
              'O parque não tinha visibilidade central: falha só aparecia quando o usuário abria chamado.',
            actions:
              'Implantei a stack Zabbix + Grafana, instrumentei mais de 60 ativos e montei os painéis e os gatilhos de alerta por severidade.',
            result:
              'Indisponibilidade passou a ser detectada pelo alerta, não pelo chamado, com histórico para investigar a causa.',
          },
        },
        {
          id: 'siem',
          title: 'Implantação de SIEM com Wazuh',
          description:
            'SIEM Wazuh implantado com coleta e correlação de eventos em mais de 60 ativos monitorados.',
          tags: ['Wazuh', 'SIEM', 'SOC'],
          detail: {
            context:
              'Os eventos de segurança ficavam espalhados pelos logs de cada máquina, sem correlação entre eles.',
            actions:
              'Implantei o Wazuh com coleta centralizada nos mais de 60 ativos monitorados e regras de correlação para os eventos que importam.',
            result:
              'Eventos concentrados em um ponto só, com trilha para responder a incidente sem varrer host por host.',
          },
        },
        {
          id: 'postgres',
          title: 'Hardening e Tuning de PostgreSQL',
          description:
            'Fortalecimento e ajuste fino de bancos PostgreSQL, com ganho de desempenho e redução da superfície de ataque.',
          tags: ['PostgreSQL', 'Hardening', 'Performance'],
          detail: {
            context:
              'Bancos rodando em configuração padrão: consultas lentas no horário de pico e permissões mais abertas do que precisavam ser.',
            actions:
              'Ajustei os parâmetros de memória e de escrita ao perfil de carga, revisei índices e fechei acessos e permissões desnecessárias.',
            result:
              'Ganho de desempenho nas consultas e superfície de ataque menor, sem trocar hardware.',
          },
        },
        {
          id: 'replication',
          title: 'Replicação Física de PostgreSQL com Failover',
          description:
            'Implementação de replicação física em streaming com standby, failover e redundância dos dados, mantendo o banco disponível na falha do nó primário.',
          tags: ['PostgreSQL', 'Replicação', 'Alta Disponibilidade'],
          detail: {
            context:
              'O banco era ponto único de falha: parou o nó primário, parou a operação inteira.',
            actions:
              'Configurei replicação física em streaming com nó standby, ensaiei o failover e validei a redundância dos dados.',
            result:
              'O standby assume quando o primário cai, mantendo o banco disponível e os dados replicados.',
          },
        },
        {
          id: 'containers',
          title: 'Ambiente Conteinerizado com Docker',
          description:
            'Construção de ambiente conteinerizado com Docker, orquestrado e monitorado com Kubernetes.',
          tags: ['Docker', 'Kubernetes', 'Containers'],
          detail: {
            context:
              'Aplicações presas ao servidor onde subiram, com ambiente diferente entre desenvolvimento e produção.',
            actions:
              'Empacotei os serviços em containers Docker e subi a orquestração com Kubernetes, com monitoramento do cluster.',
            result:
              'Mesmo ambiente em qualquer nó, deploy repetível e serviço que volta sozinho quando um container cai.',
          },
        },
        {
          id: 'hardening',
          title: 'Hardening de Servidores Linux',
          description:
            'Fortalecimento de servidores Linux seguindo benchmarks de mercado, reduzindo a superfície de ataque.',
          tags: ['Linux', 'Hardening', 'CIS'],
          detail: {
            context:
              'Servidores Linux em instalação padrão, com serviços e permissões que ninguém tinha revisado desde o provisionamento.',
            actions:
              'Apliquei os benchmarks CIS: desativei serviço sem uso, endureci o SSH, revisei permissões de arquivo e política de senha.',
            result:
              'Superfície de ataque reduzida e configuração dos servidores alinhada a um padrão verificável.',
          },
        },
        {
          id: 'cloudcost',
          title: 'Ambiente Cloud com Custo e Performance sob Controle',
          description:
            'Configuração de ambiente cloud voltada à regulação de custo e ao desempenho dos recursos.',
          tags: ['Cloud', 'FinOps', 'Performance'],
          detail: {
            context:
              'Fatura da nuvem crescendo sem que o consumo real justificasse, com recursos dimensionados no chute.',
            actions:
              'Revisei o dimensionamento dos recursos, ajustei o que estava ocioso e organizei o acompanhamento de custo por recurso.',
            result: 'Custo previsível e sob acompanhamento, com o desempenho preservado.',
          },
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
      soft_title: 'How I work',
      soft: {
        listening: {
          title: 'Active listening',
          desc: 'I understand the whole problem before proposing a fix — including what the ticket left unsaid.',
        },
        communication: {
          title: 'Clear communication',
          desc: 'I translate the technical side for decision-makers, without jargon and without hiding the real risk.',
        },
        teamwork: {
          title: 'Fitting into the team',
          desc: 'I step into the workflow that already exists and own my part without creating friction.',
        },
        product: {
          title: 'Product mindset',
          desc: 'I work alongside the business and prioritize delivery: infrastructure exists so the product can run.',
        },
      },
    },
    services: {
      section_label: 'SERVICES',
      headline: 'What I can do for you',
      rotator: [
        'Hardening',
        'Servers',
        'Cloud',
        'SIEM/SOC',
        'Monitoring',
        'Containers',
        'PostgreSQL',
        'Compliance',
      ],
    },
    portfolio: {
      section_label: 'PORTFOLIO',
      headline: 'Featured projects',
      counter: 'projects',
      modal: {
        open: 'View details',
        close: 'Close',
        prev: 'Previous',
        next: 'Next',
        cta: 'Talk about this project',
        cta_message:
          'Hi! I saw the "{project}" project in your portfolio and would like to know more about it.',
        labels: {
          context: 'Context',
          actions: 'What I did',
          result: 'Outcome',
        },
      },
      projects: [
        {
          id: 'audit',
          title: 'Compliance Audit Consulting',
          description:
            'Information security compliance audit consulting for Amazon, covering control assessment and process adequacy.',
          tags: ['Audit', 'Compliance', 'Information Security'],
          detail: {
            context:
              'The operation had to demonstrate adherence to the information security controls required in a formal audit.',
            actions:
              'I assessed the existing controls, mapped the gaps against what was required, and adjusted the processes together with the responsible teams.',
            result:
              'Controls documented and processes adjusted, with the compliance gaps addressed ahead of the audit.',
          },
        },
        {
          id: 'monitoring',
          title: 'Monitoring Environment with Zabbix and Grafana',
          description:
            'Monitoring stack deployment with dashboards and alerts, covering more than 60 assets.',
          tags: ['Zabbix', 'Grafana', 'Monitoring'],
          detail: {
            context:
              'The estate had no central visibility: a failure only surfaced once a user opened a ticket.',
            actions:
              'I deployed the Zabbix + Grafana stack, instrumented more than 60 assets, and built the dashboards and severity-based alert triggers.',
            result:
              'Downtime is now caught by the alert instead of the ticket, with history to investigate the cause.',
          },
        },
        {
          id: 'siem',
          title: 'SIEM Deployment with Wazuh',
          description:
            'Wazuh SIEM deployed with event collection and correlation across more than 60 monitored assets.',
          tags: ['Wazuh', 'SIEM', 'SOC'],
          detail: {
            context:
              'Security events were scattered across the logs of each machine, with no correlation between them.',
            actions:
              'I deployed Wazuh with centralized collection across the 60+ monitored assets and correlation rules for the events that matter.',
            result:
              'Events concentrated in a single place, with a trail to respond to an incident without sweeping host by host.',
          },
        },
        {
          id: 'postgres',
          title: 'PostgreSQL Hardening and Tuning',
          description:
            'Hardening and fine-tuning of PostgreSQL databases, improving performance and reducing the attack surface.',
          tags: ['PostgreSQL', 'Hardening', 'Performance'],
          detail: {
            context:
              'Databases running on default settings: slow queries at peak hours and permissions broader than they needed to be.',
            actions:
              'I tuned memory and write parameters to the workload profile, reviewed indexes, and closed unnecessary access and permissions.',
            result:
              'Faster queries and a smaller attack surface, with no hardware change.',
          },
        },
        {
          id: 'replication',
          title: 'PostgreSQL Physical Replication with Failover',
          description:
            'Physical streaming replication with a standby node, failover and data redundancy, keeping the database available when the primary fails.',
          tags: ['PostgreSQL', 'Replication', 'High Availability'],
          detail: {
            context:
              'The database was a single point of failure: if the primary node stopped, the whole operation stopped with it.',
            actions:
              'I set up physical streaming replication with a standby node, rehearsed the failover, and validated data redundancy.',
            result:
              'The standby takes over when the primary goes down, keeping the database available and the data replicated.',
          },
        },
        {
          id: 'containers',
          title: 'Containerized Environment with Docker',
          description:
            'Containerized environment built with Docker, orchestrated and monitored with Kubernetes.',
          tags: ['Docker', 'Kubernetes', 'Containers'],
          detail: {
            context:
              'Applications tied to the server they were first deployed on, with different environments in development and production.',
            actions:
              'I packaged the services into Docker containers and brought up orchestration with Kubernetes, including cluster monitoring.',
            result:
              'The same environment on any node, repeatable deploys, and services that come back on their own when a container dies.',
          },
        },
        {
          id: 'hardening',
          title: 'Linux Server Hardening',
          description:
            'Linux server hardening following industry benchmarks, reducing the attack surface.',
          tags: ['Linux', 'Hardening', 'CIS'],
          detail: {
            context:
              'Linux servers on default installs, with services and permissions nobody had reviewed since provisioning.',
            actions:
              'I applied the CIS benchmarks: disabled unused services, hardened SSH, and reviewed file permissions and password policy.',
            result:
              'A reduced attack surface and server configuration aligned to a verifiable standard.',
          },
        },
        {
          id: 'cloudcost',
          title: 'Cloud Environment with Cost and Performance Under Control',
          description:
            'Cloud environment configured for cost regulation and resource performance.',
          tags: ['Cloud', 'FinOps', 'Performance'],
          detail: {
            context:
              'A cloud bill growing faster than actual usage justified, with resources sized by guesswork.',
            actions:
              'I reviewed resource sizing, right-sized what sat idle, and set up cost tracking per resource.',
            result: 'Predictable, tracked cost with performance preserved.',
          },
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
