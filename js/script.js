(function () {
  "use strict";

  const translations = {
    LI: {
      skip:"Skip to content",language_label:"Language",nav_home:"Home",nav_about:"About Us",nav_services:"Services",nav_portfolio:"Portfolio",nav_games:"Games",nav_apps:"Applications",nav_team:"Team",nav_pricing:"Pricing",nav_testimonials:"Testimonials",nav_faq:"FAQ",nav_request:"Service Request",nav_portal:"Client Portal",nav_admin:"Admin Dashboard",nav_contact:"Contact",sign_in:"Sign in",sign_out:"Sign out",create_account:"Create account",
      hero_eyebrow:"INNOVATION WITHOUT BORDERS",hero_title_a:"Your next big idea",hero_title_b:"starts here",hero_copy:"We turn ambitious ideas into secure, beautifully engineered digital experiences — built for people and businesses ready to move forward.",request_service:"Request Service",explore_services:"Explore Services",watch_video:"Watch our story",hero_trust:"Trusted by teams around the world",hero_bottom:"MADE FOR WHAT'S NEXT",
      stat_projects:"Projects delivered",stat_apps:"Applications built",stat_games:"Games created",stat_clients:"Happy clients",film_kicker:"A WORLD OF POSSIBILITY",film_title:"Technology should take you further.",film_copy:"Meet the people and ideas behind Empire Tech. We bring cybersecurity, software, games and mobile experiences together to help you build what comes next.",discover_us:"Discover Empire Tech",talk_team:"Talk to our team",film_note:"A short introduction to the Empire Tech vision",
      about_kicker:"WHO WE ARE",about_title:"We build with purpose.||We deliver with care.",about_intro:"A technology partner for every stage of your digital journey — from the first sketch to what's next.",mission_title:"Your ambition, amplified.",mission_copy:"To help businesses and individuals achieve digital success through innovative, accessible and secure technology. Every project starts with listening — and ends with something meaningful.",vision_title:"A better-connected world.",vision_copy:"To become a global leader in software development, gaming and cybersecurity — creating technology that makes opportunity more open to everyone.",start_conversation:"Start a conversation",value_innovation:"Innovation",value_excellence:"Excellence",value_security:"Security",value_teamwork:"Teamwork",value_customer:"Customer first",
      services_kicker:"WHAT WE DO",services_title:"One team.||Every digital advantage.",services_intro:"Specialist thinking across the technologies that move your business forward.",service_cyber:"Cybersecurity",service_game:"Game Development",service_web:"Web Development",service_mobile:"Mobile Development",service_cyber_copy:"Stay ahead of threats with security that earns trust and keeps your business resilient.",service_game_copy:"Create worlds players love with original games and thoughtful interactive experiences.",service_web_copy:"Beautiful, high-performing websites and platforms built around your users.",service_mobile_copy:"Put your service in people's hands with intuitive mobile and web applications.",cyber_1:"Security audits & penetration testing",cyber_2:"Network monitoring & threat analysis",cyber_3:"Data protection & incident response",game_1:"Mobile & PC games",game_2:"Educational experiences",game_3:"Custom gaming solutions",web_1:"Corporate & e-commerce websites",web_2:"Management systems & portals",web_3:"Accessible, responsive experiences",mobile_1:"Android & iOS applications",mobile_2:"Cross-platform solutions",mobile_3:"Progressive web applications",learn_more:"Explore service",
      portfolio_kicker:"SELECTED WORK",portfolio_title:"Built for a||world in motion.",portfolio_intro:"A glimpse at the ideas we've made real. Every project begins with a challenge and ends with a better way forward.",filter_all:"All work",filter_web:"Websites",filter_apps:"Apps",filter_games:"Games",filter_cyber:"Cybersecurity",search_projects:"Search projects",no_projects:"No projects match your search.",games_kicker:"PLAY YOUR NEXT CHAPTER",games_title:"Worlds worth||getting lost in.",games_intro:"Original concepts designed for curious minds and bold players.",apps_kicker:"MADE FOR YOUR EVERYDAY",apps_title:"Apps that make||life work better.",apps_intro:"Purpose-built digital tools, from your first tap to your next big decision.",
      stack_kicker:"BUILT ON TRUSTED TECHNOLOGY",stack_title:"The right tools for the right job.",stack_copy:"We choose proven, modern technologies to deliver secure, maintainable and future-ready products.",discuss_stack:"Discuss your project",team_kicker:"THE PEOPLE BEHIND THE POSSIBILITIES",team_title:"Good people.||Great work.",team_intro:"A curious, collaborative team bringing craft and care to every challenge.",president:"President",vice_president:"Vice-President",web_app_lead:"Web & App Development Lead",
      partners_kicker:"A CONNECTED ECOSYSTEM",partners_title:"Technology we trust.",partners_note:"Technology ecosystem — not a claim of formal partnership or certification.",pricing_kicker:"CLEAR VALUE, BUILT AROUND YOU",pricing_title:"The right place||to begin.",pricing_intro:"Every engagement is tailored. Choose a starting point and we'll shape the details together.",monthly:"Monthly",annual:"Annual",save_badge:"Save 15%",starter:"Starter",business:"Business",enterprise:"Enterprise",starter_copy:"For a focused first step.",business_copy:"For teams ready to scale.",enterprise_copy:"For complex, ambitious needs.",per_month:"/ project*",custom:"Let's talk",price_starter_1:"One focused deliverable",price_starter_2:"Discovery & project plan",price_starter_3:"Dedicated project contact",price_business_1:"Multi-feature solution",price_business_2:"Security & quality review",price_business_3:"Priority team support",price_enterprise_1:"Tailored scope & roadmap",price_enterprise_2:"Advanced security planning",price_enterprise_3:"Ongoing partnership options",get_started:"Get started",popular:"MOST POPULAR",contact_sales:"Contact our team",pricing_note:"*Illustrative starting points only. Final pricing depends on scope, timeline and requirements.",
      calculator_kicker:"A HELPFUL FIRST ESTIMATE",calculator_title:"Let's make a||rough plan.",calculator_copy:"Choose a service and project size for a non-binding estimate. We'll confirm the details together.",calc_service:"What are you building?",calc_web:"Website or web application",calc_mobile:"Mobile application",calc_game:"Game development",calc_cyber:"Cybersecurity engagement",calc_size:"Project scope",scope_small:"Focused",scope_medium:"Standard",scope_large:"Advanced",estimate_label:"Indicative range",estimate_note:"Final quote follows a discovery call.",request_quote:"Request a tailored quote",timeline_kicker:"A CLEAR PATH FORWARD",timeline_title:"From first hello||to launch day.",step_discover:"Discover",step_discover_copy:"We listen, ask the right questions and agree what success looks like.",step_design:"Design",step_design_copy:"We shape the experience, scope and roadmap around your goals.",step_build:"Build",step_build_copy:"We create, test and refine with clear communication throughout.",step_launch:"Launch",step_launch_copy:"We help you go live and plan the next meaningful improvement.",
      compare_kicker:"CHOOSE YOUR APPROACH",compare_title:"Build with||confidence.",compare_copy:"A quick guide to the kind of support that might fit your needs.",compare_feature:"What matters",compare_scope:"Project scope",compare_focused:"Focused",compare_multi:"Multi-feature",compare_custom:"Custom",compare_security:"Security review",compare_support:"Ongoing support",compare_optional:"Optional",compare_priority:"Priority",compare_dedicated:"Dedicated",compare_best:"Best suited to",compare_individual:"Individuals",compare_smb:"Growing teams",compare_org:"Large organisations",testimonials_kicker:"KIND WORDS, REAL IMPACT",testimonials_title:"Good work speaks||for itself.",
      faq_kicker:"GOOD QUESTIONS",faq_title:"A few things||you might wonder.",faq_intro:"Still have questions? We’re happy to help you find the right next step.",ask_question:"Ask us anything",request_kicker:"TELL US WHAT YOU HAVE IN MIND",request_title:"Let's build||something great.",request_intro:"Share a few details and our team will be in touch to understand your goals and explore the right solution.",request_promise_title:"A real conversation, not a sales script.",request_promise_copy:"We’ll review your brief and respond with thoughtful next steps.",request_form_title:"Project brief",required_note:"* Required fields",full_name:"Full name *",full_name_plain:"Full name",email:"Email address",phone:"Phone",company:"Company",name_placeholder:"Your name",company_placeholder:"Company name",service_required:"Service required *",select_service:"Choose a service",other_service:"Something else",budget:"Estimated budget",budget_flexible:"Not sure yet",budget_1:"Under $1,000",project_description:"Project description *",project_placeholder:"What would you like to achieve?",requirements:"Requirements",requirements_placeholder:"Any essential features or constraints?",deadline:"Target deadline",account_required:"Sign in or create an account to securely save and track your request.",consent_text:"I agree to be contacted about this project. *",submit_request:"Send project request",
      portal_kicker:"YOUR EMPIRE TECH SPACE",welcome:"Welcome",portal_intro:"Your projects, requests and next steps — all in one place.",your_requests:"YOUR REQUESTS",request_activity:"Project activity",task_manager:"PERSONAL TASKS",my_tasks:"My tasks",task_title:"What needs doing?",task_detail:"Add a note (optional)",add_task:"Add task +",search_tasks:"Search tasks",filter_all_tasks:"All tasks",filter_open:"In progress",filter_done:"Completed",profile:"PROFILE",account_details:"Account details",save_profile:"Save profile",notifications:"UPDATES",notifications_title:"Notifications",notifications_copy:"Your project updates will appear here when available.",admin_kicker:"ADMINISTRATION",admin_title:"Admin dashboard",admin_intro:"Administrative data is available only through server-enforced roles and row-level security.",admin_safety_title:"Admin access requires secure database policies",admin_safety_copy:"The supplied database policies allow users to access their own records only. For everyone's privacy, this site does not expose cross-user requests, user totals or revenue to a browser. Configure trusted admin claims and matching Supabase RLS policies before enabling organization-wide administration.",
      contact_kicker:"LET'S TALK ABOUT WHAT'S NEXT",contact_title:"Your next chapter||starts with hello.",contact_copy:"Whether you have a detailed brief or just the beginning of an idea, we're ready to listen.",email_us:"EMAIL US",start_project:"START A PROJECT",tell_us_idea:"Tell us your idea",global_mindset:"A global mindset",global_copy:"Working with people and teams wherever they are.",newsletter_kicker:"OCCASIONAL NOTES, USEFUL IDEAS",newsletter_title:"Stay curious.",newsletter_copy:"Get thoughtful updates on technology, security and building well.",newsletter_email:"Your email address",subscribe:"Subscribe",footer_tagline:"Your Vision. One World.||Infinite Possibilities.",footer_explore:"Explore",footer_services:"Services",footer_connect:"Connect",rights:"All rights reserved.",privacy:"Privacy",cookie_settings:"Cookie settings",footer_note:"Designed for possibility.",chat_title:"Empire Tech chat",chat_greeting:"Hello! How can we help you today?",chat_project:"I have a project in mind",chat_services:"Tell me about your services",chat_note:"This demo chat does not send messages. Use our project form and we'll get back to you.",cookie_title:"Your privacy matters",cookie_copy:"This site uses essential session storage for sign-in. Language and theme preferences are saved on this device.",cookie_ok:"Got it",
      auth_signin_title:"Welcome back",auth_signin_copy:"Sign in to access your client portal and project updates.",password:"Password",forgot_password:"Forgot password?",auth_security:"Your account is protected with Supabase Authentication.",validation_required:"Please complete this field.",validation_email:"Enter a valid email address.",validation_password:"Use a password with at least 8 characters.",validation_consent:"Please agree before sending your request.",auth_error:"We couldn't complete that action. Please try again.",auth_check_email:"Check your email to confirm your account, then sign in.",auth_reset_sent:"If an account exists for that email, a password reset link is on its way.",signed_in:"You are signed in.",signed_out:"You are signed out.",profile_saved:"Profile saved.",request_sent:"Your project request was sent.",task_added:"Task added.",task_updated:"Task updated.",task_deleted:"Task deleted.",newsletter_unavailable:"Newsletter sign-up is not enabled yet. Please email hello@empiretech.dev.",supabase_unconfigured:"Supabase is not configured. Add your project URL and anon key in config.js to enable accounts, requests and tasks.",need_signin:"Please sign in or create an account to continue.",task_empty:"No tasks yet. Add your first task above.",requests_empty:"No project requests yet.",notification_empty:"No new notifications.",edit:"Edit",delete:"Delete",edit_request:"Edit brief",edit_request_prompt:"Update your project description:",edit_task_prompt:"Update task title:",delete_confirm:"Delete this task?",status_pending:"Pending",status_in_progress:"In progress",status_completed:"Completed",status_cancelled:"Cancelled",task_search_empty:"No tasks match your search.",film_unavailable:"The Empire Tech introduction video is being prepared.",request_status_prefix:"Status:",request_date_prefix:"Submitted"
    },
    LP: {
      skip:"Saltar para o conteúdo",language_label:"Idioma",nav_home:"Início",nav_about:"Sobre nós",nav_services:"Serviços",nav_portfolio:"Portfólio",nav_games:"Jogos",nav_apps:"Aplicações",nav_team:"Equipa",nav_pricing:"Preços",nav_testimonials:"Testemunhos",nav_faq:"Perguntas frequentes",nav_request:"Pedido de serviço",nav_portal:"Portal do cliente",nav_admin:"Painel de administração",nav_contact:"Contacto",sign_in:"Iniciar sessão",sign_out:"Terminar sessão",create_account:"Criar conta",
      hero_eyebrow:"INOVAÇÃO SEM FRONTEIRAS",hero_title_a:"A sua próxima grande ideia",hero_title_b:"começa aqui",hero_copy:"Transformamos ideias ambiciosas em experiências digitais seguras e cuidadosamente desenvolvidas — para pessoas e empresas prontas para avançar.",request_service:"Pedir um serviço",explore_services:"Explorar serviços",watch_video:"Conheça a nossa história",hero_trust:"A confiança de equipas em todo o mundo",hero_bottom:"FEITO PARA O FUTURO",
      stat_projects:"Projetos entregues",stat_apps:"Aplicações criadas",stat_games:"Jogos desenvolvidos",stat_clients:"Clientes satisfeitos",film_kicker:"UM MUNDO DE POSSIBILIDADES",film_title:"A tecnologia deve levar-nos mais longe.",film_copy:"Conheça as pessoas e ideias por trás da Empire Tech. Unimos cibersegurança, software, jogos e experiências móveis para ajudar a construir o que vem a seguir.",discover_us:"Conheça a Empire Tech",talk_team:"Fale com a nossa equipa",film_note:"Uma breve introdução à visão da Empire Tech",
      about_kicker:"QUEM SOMOS",about_title:"Criamos com propósito.||Entregamos com cuidado.",about_intro:"Um parceiro tecnológico em todas as etapas da sua jornada digital — do primeiro esboço ao próximo passo.",mission_title:"Damos força à sua ambição.",mission_copy:"Ajudar empresas e pessoas a alcançar o sucesso digital através de tecnologia inovadora, acessível e segura. Cada projeto começa por ouvir — e termina com algo significativo.",vision_title:"Um mundo mais conectado.",vision_copy:"Tornar-nos líderes globais em desenvolvimento de software, jogos e cibersegurança — criando tecnologia que abre oportunidades para todos.",start_conversation:"Comece uma conversa",value_innovation:"Inovação",value_excellence:"Excelência",value_security:"Segurança",value_teamwork:"Trabalho em equipa",value_customer:"Cliente em primeiro lugar",
      services_kicker:"O QUE FAZEMOS",services_title:"Uma equipa.||Todas as vantagens digitais.",services_intro:"Conhecimento especializado nas tecnologias que impulsionam o seu negócio.",service_cyber:"Cibersegurança",service_game:"Desenvolvimento de jogos",service_web:"Desenvolvimento web",service_mobile:"Desenvolvimento móvel",service_cyber_copy:"Antecipe ameaças com segurança que inspira confiança e protege o seu negócio.",service_game_copy:"Crie mundos que os jogadores adoram com jogos originais e experiências interativas.",service_web_copy:"Sites e plataformas atraentes, rápidos e pensados para os seus utilizadores.",service_mobile_copy:"Leve o seu serviço às pessoas com aplicações móveis e web intuitivas.",cyber_1:"Auditorias de segurança e testes de intrusão",cyber_2:"Monitorização de redes e análise de ameaças",cyber_3:"Proteção de dados e resposta a incidentes",game_1:"Jogos para telemóvel e PC",game_2:"Experiências educativas",game_3:"Soluções de jogo personalizadas",web_1:"Sites empresariais e lojas online",web_2:"Sistemas de gestão e portais",web_3:"Experiências acessíveis e adaptáveis",mobile_1:"Aplicações Android e iOS",mobile_2:"Soluções multiplataforma",mobile_3:"Aplicações web progressivas",learn_more:"Explorar serviço",
      portfolio_kicker:"TRABALHOS EM DESTAQUE",portfolio_title:"Criado para um||mundo em movimento.",portfolio_intro:"Uma amostra das ideias que tornámos realidade. Cada projeto começa com um desafio e termina com uma forma melhor de avançar.",filter_all:"Todos",filter_web:"Sites",filter_apps:"Aplicações",filter_games:"Jogos",filter_cyber:"Cibersegurança",search_projects:"Pesquisar projetos",no_projects:"Não há projetos que correspondam à pesquisa.",games_kicker:"JOGUE O PRÓXIMO CAPÍTULO",games_title:"Mundos onde vale||a pena perder-se.",games_intro:"Ideias originais para mentes curiosas e jogadores ousados.",apps_kicker:"FEITO PARA O SEU DIA A DIA",apps_title:"Aplicações para||uma vida melhor.",apps_intro:"Ferramentas digitais úteis, do primeiro toque à próxima grande decisão.",
      stack_kicker:"TECNOLOGIA DE CONFIANÇA",stack_title:"As ferramentas certas para cada desafio.",stack_copy:"Escolhemos tecnologias modernas e comprovadas para criar produtos seguros, sustentáveis e preparados para o futuro.",discuss_stack:"Fale sobre o seu projeto",team_kicker:"AS PESSOAS POR TRÁS DAS POSSIBILIDADES",team_title:"Boas pessoas.||Ótimo trabalho.",team_intro:"Uma equipa curiosa e colaborativa, com dedicação e cuidado em cada desafio.",president:"Presidente",vice_president:"Vice-presidente",web_app_lead:"Responsável de desenvolvimento web e aplicações",
      partners_kicker:"UM ECOSSISTEMA CONECTADO",partners_title:"Tecnologia em que confiamos.",partners_note:"Ecossistema tecnológico — não representa uma parceria ou certificação oficial.",pricing_kicker:"VALOR CLARO, À SUA MEDIDA",pricing_title:"O ponto certo||para começar.",pricing_intro:"Cada colaboração é personalizada. Escolha um ponto de partida e definimos os detalhes em conjunto.",monthly:"Mensal",annual:"Anual",save_badge:"Poupe 15%",starter:"Inicial",business:"Negócio",enterprise:"Empresarial",starter_copy:"Para um primeiro passo focado.",business_copy:"Para equipas prontas para crescer.",enterprise_copy:"Para necessidades complexas e ambiciosas.",per_month:"/ projeto*",custom:"Vamos conversar",price_starter_1:"Uma entrega focada",price_starter_2:"Descoberta e plano de projeto",price_starter_3:"Contacto de projeto dedicado",price_business_1:"Solução com várias funcionalidades",price_business_2:"Revisão de segurança e qualidade",price_business_3:"Suporte prioritário da equipa",price_enterprise_1:"Âmbito e roteiro personalizados",price_enterprise_2:"Planeamento avançado de segurança",price_enterprise_3:"Opções de parceria contínua",get_started:"Começar",popular:"MAIS POPULAR",contact_sales:"Contactar a equipa",pricing_note:"*Valores iniciais meramente indicativos. O preço final depende do âmbito, prazo e requisitos.",
      calculator_kicker:"UMA PRIMEIRA ESTIMATIVA ÚTIL",calculator_title:"Vamos fazer||um plano inicial.",calculator_copy:"Escolha um serviço e dimensão para obter uma estimativa sem compromisso. Confirmaremos os detalhes em conjunto.",calc_service:"O que pretende criar?",calc_web:"Site ou aplicação web",calc_mobile:"Aplicação móvel",calc_game:"Desenvolvimento de jogos",calc_cyber:"Projeto de cibersegurança",calc_size:"Dimensão do projeto",scope_small:"Focado",scope_medium:"Padrão",scope_large:"Avançado",estimate_label:"Intervalo indicativo",estimate_note:"A proposta final será feita após uma conversa inicial.",request_quote:"Pedir uma proposta personalizada",timeline_kicker:"UM CAMINHO CLARO",timeline_title:"Da primeira conversa||ao lançamento.",step_discover:"Descobrir",step_discover_copy:"Ouvimos, fazemos as perguntas certas e definimos o sucesso.",step_design:"Desenhar",step_design_copy:"Definimos a experiência, o âmbito e o plano com base nos seus objetivos.",step_build:"Criar",step_build_copy:"Criamos, testamos e aperfeiçoamos com comunicação clara.",step_launch:"Lançar",step_launch_copy:"Ajudamos no lançamento e planeamos a próxima melhoria.",
      compare_kicker:"ESCOLHA A SUA ABORDAGEM",compare_title:"Construa com||confiança.",compare_copy:"Um guia rápido para encontrar o tipo de apoio mais adequado.",compare_feature:"O que importa",compare_scope:"Âmbito do projeto",compare_focused:"Focado",compare_multi:"Várias funcionalidades",compare_custom:"Personalizado",compare_security:"Revisão de segurança",compare_support:"Apoio contínuo",compare_optional:"Opcional",compare_priority:"Prioritário",compare_dedicated:"Dedicado",compare_best:"Mais indicado para",compare_individual:"Pessoas",compare_smb:"Equipas em crescimento",compare_org:"Grandes organizações",testimonials_kicker:"PALAVRAS QUE FAZEM A DIFERENÇA",testimonials_title:"O bom trabalho||fala por si.",
      faq_kicker:"BOAS PERGUNTAS",faq_title:"Algumas dúvidas||que possa ter.",faq_intro:"Ainda tem dúvidas? Ajudamos a encontrar o próximo passo certo.",ask_question:"Pergunte-nos",request_kicker:"CONTE-NOS A SUA IDEIA",request_title:"Vamos criar||algo incrível.",request_intro:"Partilhe alguns detalhes. A nossa equipa entrará em contacto para compreender os seus objetivos e explorar a solução certa.",request_promise_title:"Uma conversa real, sem discurso de vendas.",request_promise_copy:"Analisaremos o seu pedido e responderemos com próximos passos úteis.",request_form_title:"Resumo do projeto",required_note:"* Campos obrigatórios",full_name:"Nome completo *",full_name_plain:"Nome completo",email:"Endereço de e-mail",phone:"Telefone",company:"Empresa",name_placeholder:"O seu nome",company_placeholder:"Nome da empresa",service_required:"Serviço necessário *",select_service:"Escolha um serviço",other_service:"Outro",budget:"Orçamento estimado",budget_flexible:"Ainda não sei",budget_1:"Menos de $1.000",project_description:"Descrição do projeto *",project_placeholder:"O que pretende alcançar?",requirements:"Requisitos",requirements_placeholder:"Funcionalidades ou limitações essenciais?",deadline:"Prazo pretendido",account_required:"Inicie sessão ou crie uma conta para guardar e acompanhar o seu pedido.",consent_text:"Concordo em ser contactado sobre este projeto. *",submit_request:"Enviar pedido de projeto",
      portal_kicker:"O SEU ESPAÇO EMPIRE TECH",welcome:"Bem-vindo",portal_intro:"Os seus projetos, pedidos e próximos passos — num só lugar.",your_requests:"OS SEUS PEDIDOS",request_activity:"Atividade do projeto",task_manager:"TAREFAS PESSOAIS",my_tasks:"As minhas tarefas",task_title:"O que precisa de ser feito?",task_detail:"Adicionar nota (opcional)",add_task:"Adicionar tarefa +",search_tasks:"Pesquisar tarefas",filter_all_tasks:"Todas",filter_open:"Em curso",filter_done:"Concluídas",profile:"PERFIL",account_details:"Dados da conta",save_profile:"Guardar perfil",notifications:"ATUALIZAÇÕES",notifications_title:"Notificações",notifications_copy:"As atualizações dos seus projetos aparecerão aqui.",admin_kicker:"ADMINISTRAÇÃO",admin_title:"Painel de administração",admin_intro:"Os dados administrativos só estão disponíveis através de funções no servidor e políticas de segurança ao nível das linhas.",admin_safety_title:"O acesso de administrador requer políticas seguras na base de dados",admin_safety_copy:"As políticas fornecidas permitem que cada utilizador aceda apenas aos seus próprios registos. Para proteger a privacidade, este site não expõe pedidos de outros utilizadores, totais de utilizadores ou receitas no navegador. Configure permissões administrativas fiáveis e políticas RLS correspondentes antes de ativar a administração global.",
      contact_kicker:"VAMOS FALAR DO PRÓXIMO PASSO",contact_title:"O próximo capítulo||começa com um olá.",contact_copy:"Quer tenha um pedido detalhado ou apenas uma ideia inicial, estamos prontos para ouvir.",email_us:"ENVIE-NOS UM E-MAIL",start_project:"INICIAR UM PROJETO",tell_us_idea:"Conte-nos a sua ideia",global_mindset:"Uma perspetiva global",global_copy:"Trabalhamos com pessoas e equipas onde quer que estejam.",newsletter_kicker:"IDEIAS ÚTEIS, DE VEZ EM QUANDO",newsletter_title:"Continue curioso.",newsletter_copy:"Receba novidades úteis sobre tecnologia, segurança e boas práticas.",newsletter_email:"O seu endereço de e-mail",subscribe:"Subscrever",footer_tagline:"A sua visão. Um mundo.||Possibilidades infinitas.",footer_explore:"Explorar",footer_services:"Serviços",footer_connect:"Contacto",rights:"Todos os direitos reservados.",privacy:"Privacidade",cookie_settings:"Definições de cookies",footer_note:"Criado para possibilitar.",chat_title:"Chat Empire Tech",chat_greeting:"Olá! Como podemos ajudar?",chat_project:"Tenho uma ideia de projeto",chat_services:"Quero saber mais sobre os serviços",chat_note:"Este chat de demonstração não envia mensagens. Use o formulário do projeto e responderemos.",cookie_title:"A sua privacidade importa",cookie_copy:"Este site usa armazenamento de sessão essencial para iniciar sessão. As preferências de idioma e tema são guardadas neste dispositivo.",cookie_ok:"Entendi",
      auth_signin_title:"Bem-vindo de volta",auth_signin_copy:"Inicie sessão para aceder ao portal e às atualizações do projeto.",password:"Palavra-passe",forgot_password:"Esqueceu-se da palavra-passe?",auth_security:"A sua conta está protegida pela autenticação Supabase.",validation_required:"Preencha este campo.",validation_email:"Introduza um endereço de e-mail válido.",validation_password:"A palavra-passe deve ter pelo menos 8 caracteres.",validation_consent:"Aceite para enviar o pedido.",auth_error:"Não foi possível concluir. Tente novamente.",auth_check_email:"Confirme a conta através do e-mail recebido e depois inicie sessão.",auth_reset_sent:"Se existir uma conta para este e-mail, receberá uma ligação para redefinir a palavra-passe.",signed_in:"Sessão iniciada.",signed_out:"Sessão terminada.",profile_saved:"Perfil guardado.",request_sent:"O pedido de projeto foi enviado.",task_added:"Tarefa adicionada.",task_updated:"Tarefa atualizada.",task_deleted:"Tarefa eliminada.",newsletter_unavailable:"As subscrições ainda não estão disponíveis. Escreva para hello@empiretech.dev.",supabase_unconfigured:"O Supabase não está configurado. Adicione o URL do projeto e a chave anon em config.js para ativar contas, pedidos e tarefas.",need_signin:"Inicie sessão ou crie uma conta para continuar.",task_empty:"Ainda não há tarefas. Adicione a primeira acima.",requests_empty:"Ainda não há pedidos de projeto.",notification_empty:"Não há notificações novas.",edit:"Editar",delete:"Eliminar",edit_request:"Editar pedido",edit_request_prompt:"Atualize a descrição do projeto:",edit_task_prompt:"Atualize o título da tarefa:",delete_confirm:"Eliminar esta tarefa?",status_pending:"Pendente",status_in_progress:"Em curso",status_completed:"Concluído",status_cancelled:"Cancelado",task_search_empty:"A pesquisa não encontrou tarefas.",film_unavailable:"O vídeo de apresentação da Empire Tech está a ser preparado.",request_status_prefix:"Estado:",request_date_prefix:"Enviado"
    },
    LF: {
      skip:"Aller au contenu",language_label:"Langue",nav_home:"Accueil",nav_about:"À propos",nav_services:"Services",nav_portfolio:"Portfolio",nav_games:"Jeux",nav_apps:"Applications",nav_team:"Équipe",nav_pricing:"Tarifs",nav_testimonials:"Témoignages",nav_faq:"FAQ",nav_request:"Demande de service",nav_portal:"Espace client",nav_admin:"Tableau de bord admin",nav_contact:"Contact",sign_in:"Connexion",sign_out:"Déconnexion",create_account:"Créer un compte",
      hero_eyebrow:"L'INNOVATION SANS FRONTIÈRES",hero_title_a:"Votre prochaine grande idée",hero_title_b:"commence ici",hero_copy:"Nous transformons les idées ambitieuses en expériences numériques sécurisées et soigneusement conçues, pour les personnes et les entreprises prêtes à avancer.",request_service:"Demander un service",explore_services:"Découvrir nos services",watch_video:"Découvrez notre histoire",hero_trust:"La confiance d'équipes du monde entier",hero_bottom:"PENSÉ POUR DEMAIN",
      stat_projects:"Projets livrés",stat_apps:"Applications créées",stat_games:"Jeux développés",stat_clients:"Clients satisfaits",film_kicker:"UN MONDE DE POSSIBILITÉS",film_title:"La technologie doit vous emmener plus loin.",film_copy:"Découvrez les personnes et les idées derrière Empire Tech. Nous réunissons cybersécurité, logiciels, jeux et expériences mobiles pour construire la suite avec vous.",discover_us:"Découvrir Empire Tech",talk_team:"Parler à notre équipe",film_note:"Une brève introduction à la vision d'Empire Tech",
      about_kicker:"QUI SOMMES-NOUS",about_title:"Nous créons avec sens.||Nous livrons avec soin.",about_intro:"Un partenaire technologique à chaque étape de votre parcours numérique, du premier croquis à la suite.",mission_title:"Amplifier votre ambition.",mission_copy:"Aider les entreprises et les particuliers à réussir grâce à des technologies innovantes, accessibles et sûres. Chaque projet commence par l'écoute et se termine par quelque chose d'utile.",vision_title:"Un monde mieux connecté.",vision_copy:"Devenir un leader mondial du développement logiciel, du jeu vidéo et de la cybersécurité, en créant des technologies qui ouvrent les possibilités à tous.",start_conversation:"Commençons à échanger",value_innovation:"Innovation",value_excellence:"Excellence",value_security:"Sécurité",value_teamwork:"Esprit d'équipe",value_customer:"Le client d'abord",
      services_kicker:"NOS SERVICES",services_title:"Une équipe.||Tous les atouts numériques.",services_intro:"Une expertise pointue dans les technologies qui font avancer votre activité.",service_cyber:"Cybersécurité",service_game:"Développement de jeux",service_web:"Développement web",service_mobile:"Développement mobile",service_cyber_copy:"Anticipez les menaces avec une sécurité qui inspire confiance et renforce votre activité.",service_game_copy:"Créez des univers appréciés des joueurs grâce à des jeux originaux et des expériences interactives.",service_web_copy:"Des sites et plateformes élégants et performants, pensés pour vos utilisateurs.",service_mobile_copy:"Mettez votre service à portée de main grâce à des applications intuitives.",cyber_1:"Audits de sécurité et tests d'intrusion",cyber_2:"Surveillance réseau et analyse des menaces",cyber_3:"Protection des données et réponse aux incidents",game_1:"Jeux mobiles et PC",game_2:"Expériences éducatives",game_3:"Solutions de jeu sur mesure",web_1:"Sites d'entreprise et e-commerce",web_2:"Systèmes de gestion et portails",web_3:"Expériences accessibles et adaptatives",mobile_1:"Applications Android et iOS",mobile_2:"Solutions multiplateformes",mobile_3:"Applications web progressives",learn_more:"Découvrir le service",
      portfolio_kicker:"PROJETS CHOISIS",portfolio_title:"Pensé pour un||monde en mouvement.",portfolio_intro:"Un aperçu des idées concrétisées. Chaque projet part d'un défi et ouvre une meilleure voie.",filter_all:"Tout",filter_web:"Sites web",filter_apps:"Applications",filter_games:"Jeux",filter_cyber:"Cybersécurité",search_projects:"Rechercher des projets",no_projects:"Aucun projet ne correspond à votre recherche.",games_kicker:"JOUEZ LA SUITE",games_title:"Des univers où||l'on aime se perdre.",games_intro:"Des concepts originaux pour les esprits curieux et les joueurs audacieux.",apps_kicker:"AU CŒUR DU QUOTIDIEN",apps_title:"Des applications||pour mieux avancer.",apps_intro:"Des outils numériques conçus pour vous, du premier geste à la prochaine grande décision.",
      stack_kicker:"UNE TECHNOLOGIE FIABLE",stack_title:"Les bons outils pour le bon projet.",stack_copy:"Nous choisissons des technologies modernes et éprouvées pour des produits sûrs, maintenables et prêts pour l'avenir.",discuss_stack:"Parlons de votre projet",team_kicker:"LES PERSONNES DERRIÈRE LES POSSIBILITÉS",team_title:"De belles personnes.||Un excellent travail.",team_intro:"Une équipe curieuse et collaborative qui apporte savoir-faire et attention à chaque défi.",president:"Président",vice_president:"Vice-président",web_app_lead:"Responsable web et applications",
      partners_kicker:"UN ÉCOSYSTÈME CONNECTÉ",partners_title:"Des technologies de confiance.",partners_note:"Écosystème technologique — sans prétention de partenariat ou de certification officielle.",pricing_kicker:"UNE VALEUR CLAIRE ET ADAPTÉE",pricing_title:"Le bon point||de départ.",pricing_intro:"Chaque mission est personnalisée. Choisissez un point de départ, nous définirons la suite ensemble.",monthly:"Mensuel",annual:"Annuel",save_badge:"-15 %",starter:"Essentiel",business:"Entreprise",enterprise:"Grand compte",starter_copy:"Pour une première étape ciblée.",business_copy:"Pour les équipes prêtes à grandir.",enterprise_copy:"Pour des besoins complexes et ambitieux.",per_month:"/ projet*",custom:"Parlons-en",price_starter_1:"Un livrable ciblé",price_starter_2:"Découverte et plan de projet",price_starter_3:"Un interlocuteur dédié",price_business_1:"Solution mult fonctionnelle",price_business_2:"Revue qualité et sécurité",price_business_3:"Assistance prioritaire",price_enterprise_1:"Périmètre et feuille de route adaptés",price_enterprise_2:"Planification avancée de la sécurité",price_enterprise_3:"Options de partenariat continu",get_started:"Se lancer",popular:"LE PLUS POPULAIRE",contact_sales:"Contacter notre équipe",pricing_note:"*Tarifs de départ indicatifs. Le prix final dépend du périmètre, du délai et des exigences.",
      calculator_kicker:"UNE PREMIÈRE ESTIMATION UTILE",calculator_title:"Ébauchons||un premier plan.",calculator_copy:"Choisissez un service et une taille de projet pour une estimation sans engagement. Nous confirmerons les détails ensemble.",calc_service:"Que souhaitez-vous créer ?",calc_web:"Site ou application web",calc_mobile:"Application mobile",calc_game:"Développement de jeux",calc_cyber:"Mission de cybersécurité",calc_size:"Envergure du projet",scope_small:"Ciblée",scope_medium:"Standard",scope_large:"Avancée",estimate_label:"Fourchette indicative",estimate_note:"Le devis final suivra un échange de découverte.",request_quote:"Demander un devis personnalisé",timeline_kicker:"UNE ROUTE CLAIRE",timeline_title:"Du premier échange||au lancement.",step_discover:"Découvrir",step_discover_copy:"Nous écoutons, posons les bonnes questions et définissons la réussite.",step_design:"Concevoir",step_design_copy:"Nous façonnons l'expérience et la feuille de route selon vos objectifs.",step_build:"Développer",step_build_copy:"Nous créons, testons et affinons avec une communication claire.",step_launch:"Lancer",step_launch_copy:"Nous vous accompagnons au lancement et préparons la suite.",
      compare_kicker:"CHOISISSEZ VOTRE APPROCHE",compare_title:"Construisez en||toute confiance.",compare_copy:"Un guide rapide pour trouver le type d'accompagnement adapté.",compare_feature:"Vos priorités",compare_scope:"Périmètre",compare_focused:"Ciblé",compare_multi:"Multifonction",compare_custom:"Sur mesure",compare_security:"Revue de sécurité",compare_support:"Accompagnement",compare_optional:"En option",compare_priority:"Prioritaire",compare_dedicated:"Dédié",compare_best:"Idéal pour",compare_individual:"Particuliers",compare_smb:"Équipes en croissance",compare_org:"Grandes organisations",testimonials_kicker:"DES MOTS QUI COMPTENT",testimonials_title:"Le travail bien fait||parle de lui-même.",
      faq_kicker:"BONNES QUESTIONS",faq_title:"Quelques questions||que vous vous posez.",faq_intro:"D'autres questions ? Nous sommes là pour vous aider à choisir la suite.",ask_question:"Posez-nous vos questions",request_kicker:"PARLEZ-NOUS DE VOTRE PROJET",request_title:"Créons||quelque chose de fort.",request_intro:"Partagez quelques détails. Notre équipe vous contactera pour comprendre vos objectifs et trouver la bonne solution.",request_promise_title:"Un vrai échange, sans discours commercial.",request_promise_copy:"Nous étudierons votre demande et vous proposerons les prochaines étapes.",request_form_title:"Brief projet",required_note:"* Champs obligatoires",full_name:"Nom complet *",full_name_plain:"Nom complet",email:"Adresse e-mail",phone:"Téléphone",company:"Entreprise",name_placeholder:"Votre nom",company_placeholder:"Nom de l'entreprise",service_required:"Service souhaité *",select_service:"Choisir un service",other_service:"Autre",budget:"Budget estimé",budget_flexible:"À définir",budget_1:"Moins de 1 000 $",project_description:"Description du projet *",project_placeholder:"Quel est votre objectif ?",requirements:"Exigences",requirements_placeholder:"Fonctionnalités ou contraintes essentielles ?",deadline:"Échéance souhaitée",account_required:"Connectez-vous ou créez un compte pour enregistrer et suivre votre demande.",consent_text:"J'accepte d'être contacté au sujet de ce projet. *",submit_request:"Envoyer la demande",
      portal_kicker:"VOTRE ESPACE EMPIRE TECH",welcome:"Bienvenue",portal_intro:"Vos projets, demandes et prochaines étapes, au même endroit.",your_requests:"VOS DEMANDES",request_activity:"Activité du projet",task_manager:"TÂCHES PERSONNELLES",my_tasks:"Mes tâches",task_title:"Que faut-il faire ?",task_detail:"Ajouter une note (facultatif)",add_task:"Ajouter une tâche +",search_tasks:"Rechercher des tâches",filter_all_tasks:"Toutes",filter_open:"En cours",filter_done:"Terminées",profile:"PROFIL",account_details:"Détails du compte",save_profile:"Enregistrer le profil",notifications:"ACTUALITÉS",notifications_title:"Notifications",notifications_copy:"Les nouvelles de vos projets apparaîtront ici.",admin_kicker:"ADMINISTRATION",admin_title:"Tableau de bord admin",admin_intro:"Les données administratives exigent des rôles et des règles de sécurité gérés par le serveur.",admin_safety_title:"L'accès administrateur exige des règles de base de données sécurisées",admin_safety_copy:"Les règles fournies autorisent chaque utilisateur à consulter uniquement ses propres données. Pour protéger la confidentialité, ce site n'expose pas dans le navigateur les demandes des autres utilisateurs, le nombre total de comptes ou le chiffre d'affaires. Configurez des droits administrateur fiables et les règles RLS correspondantes avant d'activer l'administration globale.",
      contact_kicker:"PARLONS DE LA SUITE",contact_title:"Votre prochain chapitre||commence par un bonjour.",contact_copy:"Vous avez un brief détaillé ou seulement une idée ? Nous sommes prêts à vous écouter.",email_us:"ÉCRIVEZ-NOUS",start_project:"DÉMARRER UN PROJET",tell_us_idea:"Parlez-nous de votre idée",global_mindset:"Une vision mondiale",global_copy:"Nous travaillons avec des personnes et des équipes partout dans le monde.",newsletter_kicker:"DES IDÉES UTILES, DE TEMPS EN TEMPS",newsletter_title:"Restez curieux.",newsletter_copy:"Recevez des nouvelles réfléchies sur la technologie, la sécurité et la qualité.",newsletter_email:"Votre adresse e-mail",subscribe:"S'abonner",footer_tagline:"Votre vision. Un monde.||Des possibilités infinies.",footer_explore:"Découvrir",footer_services:"Services",footer_connect:"Contact",rights:"Tous droits réservés.",privacy:"Confidentialité",cookie_settings:"Paramètres des cookies",footer_note:"Conçu pour ouvrir le champ des possibles.",chat_title:"Chat Empire Tech",chat_greeting:"Bonjour ! Comment pouvons-nous vous aider ?",chat_project:"J'ai un projet en tête",chat_services:"Parlez-moi de vos services",chat_note:"Ce chat de démonstration n'envoie pas de message. Utilisez notre formulaire de projet.",cookie_title:"Votre vie privée compte",cookie_copy:"Ce site utilise le stockage de session nécessaire à la connexion. La langue et le thème sont enregistrés sur cet appareil.",cookie_ok:"Compris",
      auth_signin_title:"Ravi de vous revoir",auth_signin_copy:"Connectez-vous pour accéder à votre espace client et aux nouvelles du projet.",password:"Mot de passe",forgot_password:"Mot de passe oublié ?",auth_security:"Votre compte est protégé par l'authentification Supabase.",validation_required:"Veuillez remplir ce champ.",validation_email:"Saisissez une adresse e-mail valide.",validation_password:"Le mot de passe doit comporter au moins 8 caractères.",validation_consent:"Veuillez donner votre accord avant l'envoi.",auth_error:"Cette action a échoué. Veuillez réessayer.",auth_check_email:"Confirmez votre compte avec l'e-mail reçu, puis connectez-vous.",auth_reset_sent:"Si un compte existe avec cette adresse, un lien de réinitialisation est en route.",signed_in:"Vous êtes connecté.",signed_out:"Vous êtes déconnecté.",profile_saved:"Profil enregistré.",request_sent:"Votre demande de projet a été envoyée.",task_added:"Tâche ajoutée.",task_updated:"Tâche mise à jour.",task_deleted:"Tâche supprimée.",newsletter_unavailable:"L'inscription à la newsletter n'est pas activée. Écrivez à hello@empiretech.dev.",supabase_unconfigured:"Supabase n'est pas configuré. Ajoutez l'URL du projet et la clé anon dans config.js pour activer les comptes, demandes et tâches.",need_signin:"Connectez-vous ou créez un compte pour continuer.",task_empty:"Aucune tâche. Ajoutez la première ci-dessus.",requests_empty:"Aucune demande de projet.",notification_empty:"Aucune nouvelle notification.",edit:"Modifier",delete:"Supprimer",edit_request:"Modifier le brief",edit_request_prompt:"Modifiez la description du projet :",edit_task_prompt:"Modifiez le titre de la tâche :",delete_confirm:"Supprimer cette tâche ?",status_pending:"En attente",status_in_progress:"En cours",status_completed:"Terminée",status_cancelled:"Annulée",task_search_empty:"Aucune tâche ne correspond à votre recherche.",film_unavailable:"La vidéo de présentation d'Empire Tech est en préparation.",request_status_prefix:"Statut :",request_date_prefix:"Envoyée"
    }
  };

  Object.assign(translations.LI, {
    newsletter_saved:"Thanks for subscribing. Your email has been saved.",
    newsletter_duplicate:"This email is already subscribed.",
    validation_phone:"Enter a valid phone number.",
    admin_intro:"Administrative data is protected by trusted server roles and Supabase row-level security.",
    admin_safety_title:"Admin access is verified securely",
    admin_safety_copy:"Admin access uses trusted Supabase app metadata and matching row-level security policies. Set the role claim only from a trusted server using the Supabase Admin API; never expose a service-role key in this website.",
    admin_total_requests:"Total requests",admin_total_users:"Total users",admin_total_projects:"Projects",admin_revenue:"Revenue",admin_revenue_note:"Not tracked in the current database.",admin_recent:"LATEST ACTIVITY",admin_manage_requests:"Request management",admin_client:"Client",admin_service:"Service",admin_status:"Status",admin_load_error:"Could not load administrative data."
  });
  Object.assign(translations.LP, {
    newsletter_saved:"Obrigado por subscrever. O seu e-mail foi guardado.",
    newsletter_duplicate:"Este e-mail já está subscrito.",
    validation_phone:"Introduza um número de telefone válido.",
    admin_intro:"Os dados administrativos estão protegidos por funções confiáveis no servidor e pela segurança ao nível das linhas do Supabase.",
    admin_safety_title:"O acesso de administrador é verificado com segurança",
    admin_safety_copy:"O acesso usa metadados confiáveis do Supabase e políticas RLS correspondentes. Defina a função apenas num servidor confiável através da API de administração Supabase; nunca exponha uma chave service-role neste site.",
    admin_total_requests:"Total de pedidos",admin_total_users:"Total de utilizadores",admin_total_projects:"Projetos",admin_revenue:"Receita",admin_revenue_note:"Não registada na base de dados atual.",admin_recent:"ATIVIDADE RECENTE",admin_manage_requests:"Gestão de pedidos",admin_client:"Cliente",admin_service:"Serviço",admin_status:"Estado",admin_load_error:"Não foi possível carregar os dados administrativos."
  });
  Object.assign(translations.LF, {
    newsletter_saved:"Merci pour votre inscription. Votre e-mail a été enregistré.",
    newsletter_duplicate:"Cette adresse e-mail est déjà inscrite.",
    validation_phone:"Saisissez un numéro de téléphone valide.",
    admin_intro:"Les données administratives sont protégées par des rôles serveur fiables et la sécurité au niveau des lignes Supabase.",
    admin_safety_title:"L'accès administrateur est vérifié de manière sécurisée",
    admin_safety_copy:"L'accès utilise les métadonnées Supabase fiables et les règles RLS correspondantes. Attribuez le rôle uniquement depuis un serveur de confiance via l'API d'administration Supabase ; n'exposez jamais une clé service-role sur ce site.",
    admin_total_requests:"Demandes totales",admin_total_users:"Utilisateurs",admin_total_projects:"Projets",admin_revenue:"Revenus",admin_revenue_note:"Non suivis dans la base actuelle.",admin_recent:"ACTIVITÉ RÉCENTE",admin_manage_requests:"Gestion des demandes",admin_client:"Client",admin_service:"Service",admin_status:"Statut",admin_load_error:"Impossible de charger les données administratives."
  });

  const projects = [
    { name:"Empire Shop", key:"empire_shop", category:"web", image:"photo-1556742049-0cfed4f6a45d", tags:["E-commerce","Web","UX"] },
    { name:"Smart School", key:"smart_school", category:"apps", image:"photo-1509062522246-3755977927d7", tags:["Education","Mobile","Cloud"] },
    { name:"Empire Battle", key:"empire_battle", category:"games", image:"photo-1542751371-adc38448a05e", tags:["Strategy","Unity","PC"] },
    { name:"SecureNet", key:"securenet", category:"cyber", image:"photo-1550751827-4bd374c3f58b", tags:["Security","Monitoring","Data"] },
    { name:"Cyber Defender", key:"cyber_defender", category:"games", image:"photo-1511512578047-dfb367046420", tags:["Action","Mobile","Unity"] },
    { name:"TaskFlow", key:"taskflow", category:"apps", image:"photo-1484480974693-6ca0a78fb36b", tags:["Productivity","Web","Mobile"] },
    { name:"Space Empire", key:"space_empire", category:"games", image:"photo-1451187580459-43490279c0fa", tags:["Adventure","PC","3D"] },
    { name:"Corporate Web", key:"corporate_web", category:"web", image:"photo-1460925895917-afdab827c52f", tags:["Web","Responsive","SEO"] },
    { name:"Network Shield", key:"network_shield", category:"cyber", image:"photo-1558494949-ef010cbdcc31", tags:["Audit","Network","Risk"] }
  ];

  const content = {
    LI: {
      projects: {
        empire_shop:"A streamlined online storefront designed to make browsing and checkout feel effortless.",
        smart_school:"A connected learning platform that brings school, families and students together.",
        empire_battle:"A tactical strategy experience where every decision changes the course of the empire.",
        securenet:"A security monitoring concept bringing visibility and threat awareness into one place.",
        cyber_defender:"A fast-paced mobile game where quick thinking protects a digital world.",
        taskflow:"A clear, collaborative task space designed to help teams stay focused.",
        space_empire:"Explore distant systems, build alliances and shape a new space-faring empire.",
        corporate_web:"A polished digital presence designed to communicate clearly and convert confidently.",
        network_shield:"A proactive security review concept focused on safer, more resilient networks."
      },
      games:{EmpireBattle:"A tactical strategy adventure across a changing empire.",CyberDefender:"Protect a connected world in this quick-thinking mobile adventure.",SpaceEmpire:"Explore the unknown and build a civilisation among the stars.",EduQuest:"Learning becomes an adventure in this playful educational world."},
      apps:{EmpireShop:"A simple, secure shopping experience built around the customer.",SmartSchool:"A connected hub for school communities, learning and updates.",SecureNet:"Clearer security insights for teams looking after their digital space.",TaskFlow:"A calm, focused way to plan work and keep teams moving."}
    },
    LP: {
      projects:{empire_shop:"Uma loja online simples, concebida para tornar a pesquisa e a compra mais fáceis.",smart_school:"Uma plataforma de aprendizagem que aproxima escolas, famílias e alunos.",empire_battle:"Uma experiência de estratégia tática em que cada decisão muda o império.",securenet:"Um conceito de monitorização que reúne visibilidade e alertas de segurança.",cyber_defender:"Um jogo móvel rápido em que raciocínio ágil protege o mundo digital.",taskflow:"Um espaço de tarefas colaborativo para manter as equipas focadas.",space_empire:"Explore sistemas distantes, forme alianças e crie um império espacial.",corporate_web:"Uma presença digital elegante, criada para comunicar e converter.",network_shield:"Um conceito de análise de segurança para redes mais resilientes."},
      games:{EmpireBattle:"Uma aventura de estratégia tática através de um império em mudança.",CyberDefender:"Proteja um mundo conectado nesta aventura móvel.",SpaceEmpire:"Explore o desconhecido e crie uma civilização entre as estrelas.",EduQuest:"Aprender torna-se uma aventura neste mundo educativo."},
      apps:{EmpireShop:"Uma experiência de compras simples e segura, centrada no cliente.",SmartSchool:"Um espaço conectado para escolas, aprendizagem e novidades.",SecureNet:"Mais clareza para as equipas que protegem o seu espaço digital.",TaskFlow:"Uma forma simples e focada de planear o trabalho em equipa."}
    },
    LF: {
      projects:{empire_shop:"Une boutique en ligne fluide qui simplifie la découverte et le paiement.",smart_school:"Une plateforme d'apprentissage qui rapproche école, familles et élèves.",empire_battle:"Une stratégie tactique où chaque décision façonne l'empire.",securenet:"Un concept de surveillance qui rassemble visibilité et alertes de sécurité.",cyber_defender:"Un jeu mobile dynamique où la réflexion protège un monde numérique.",taskflow:"Un espace de tâches collaboratif pour aider les équipes à rester concentrées.",space_empire:"Explorez des systèmes lointains et bâtissez un empire spatial.",corporate_web:"Une présence numérique soignée, conçue pour convaincre et communiquer.",network_shield:"Un concept d'audit proactif pour des réseaux plus résilients."},
      games:{EmpireBattle:"Une aventure stratégique à travers un empire en mutation.",CyberDefender:"Protégez un monde connecté dans cette aventure mobile.",SpaceEmpire:"Explorez l'inconnu et bâtissez une civilisation parmi les étoiles.",EduQuest:"L'apprentissage devient une aventure dans cet univers éducatif."},
      apps:{EmpireShop:"Une expérience d'achat simple et sûre, pensée pour le client.",SmartSchool:"Un espace connecté pour les écoles, les familles et les élèves.",SecureNet:"Une vision plus claire pour protéger votre environnement numérique.",TaskFlow:"Une façon simple et sereine d'organiser le travail en équipe."}
    }
  };

  const departments = [
    { key:"cyber_dept", head:"Diego", members:["Rui","Ana","William","Chime"] },
    { key:"game_dept", head:"Filipe", members:["Edy","Paulo","Adilson"] },
    { key:"web_dept", head:"Admirson Pires", members:["Cristiano","Yannick","Kelvin","David Lucas"] }
  ];

  const faqs = {
    LI:[
      ["faq_q1","faq_a1","How do we get started?","Tell us about your goals using the project form. We’ll arrange a conversation, clarify the scope and suggest practical next steps."],
      ["faq_q2","faq_a2","Who do you work with?","We work with individuals, small and medium businesses, and larger organisations looking for a thoughtful technology partner."],
      ["faq_q3","faq_a3","Can you work with our existing team?","Yes. We can deliver a defined project or collaborate with your in-house team, depending on your needs."],
      ["faq_q4","faq_a4","How do you approach cybersecurity?","We start by understanding your environment and risks, then agree a scoped, responsible assessment and clear recommendations."],
      ["faq_q5","faq_a5","How much will my project cost?","It depends on the scope, timeline and requirements. The calculator gives only an initial guide; we provide a tailored quote after discovery."],
      ["faq_q6","faq_a6","Can I track a request online?","Yes. Create an account and sign in to the client portal to view your own requests and manage personal tasks."]
    ],
    LP:[
      ["faq_q1","faq_a1","Como começamos?","Conte-nos os seus objetivos no formulário de projeto. Marcamos uma conversa, esclarecemos o âmbito e sugerimos os próximos passos."],
      ["faq_q2","faq_a2","Com quem trabalham?","Trabalhamos com pessoas, pequenas e médias empresas e organizações maiores que procuram um parceiro tecnológico."],
      ["faq_q3","faq_a3","Podem trabalhar com a nossa equipa?","Sim. Podemos entregar um projeto definido ou colaborar com a sua equipa interna, conforme as necessidades."],
      ["faq_q4","faq_a4","Como abordam a cibersegurança?","Começamos por compreender o ambiente e os riscos, depois acordamos uma avaliação responsável e recomendações claras."],
      ["faq_q5","faq_a5","Quanto custa o meu projeto?","Depende do âmbito, prazo e requisitos. A calculadora é apenas indicativa; apresentamos uma proposta após a descoberta."],
      ["faq_q6","faq_a6","Posso acompanhar um pedido online?","Sim. Crie uma conta e inicie sessão no portal para ver os seus pedidos e gerir tarefas pessoais."]
    ],
    LF:[
      ["faq_q1","faq_a1","Comment démarrer ?","Présentez vos objectifs via le formulaire projet. Nous échangeons, précisons le périmètre et proposons des étapes concrètes."],
      ["faq_q2","faq_a2","Avec qui travaillez-vous ?","Nous accompagnons les particuliers, les petites et moyennes entreprises et les grandes organisations."],
      ["faq_q3","faq_a3","Pouvez-vous travailler avec notre équipe ?","Oui. Nous pouvons livrer un projet défini ou collaborer avec votre équipe interne selon vos besoins."],
      ["faq_q4","faq_a4","Quelle est votre approche de la cybersécurité ?","Nous comprenons d'abord votre environnement et vos risques, puis définissons une évaluation responsable et des recommandations claires."],
      ["faq_q5","faq_a5","Quel sera le coût de mon projet ?","Il dépend du périmètre, du calendrier et des exigences. Le calculateur est indicatif ; le devis suit un échange préalable."],
      ["faq_q6","faq_a6","Puis-je suivre une demande en ligne ?","Oui. Créez un compte et connectez-vous à l'espace client pour consulter vos demandes et gérer vos tâches."]
    ]
  };

  const testimonials = {
    LI:[
      ["John Smith","Tech Solutions","“The team took time to understand what we needed and turned a complex brief into a clear, thoughtful product.”"],
      ["Sarah Wilson","Business Corp","“Professional, responsive and genuinely invested in the outcome. We always knew what was happening next.”"],
      ["Marcus Silva","Independent founder","“From the first conversation to delivery, the process felt collaborative. The result gave us a much stronger digital foundation.”"]
    ],
    LP:[
      ["John Smith","Tech Solutions","“A equipa dedicou tempo a compreender as nossas necessidades e transformou um pedido complexo num produto claro e bem pensado.”"],
      ["Sarah Wilson","Business Corp","“Profissional, disponível e verdadeiramente empenhada no resultado. Sabíamos sempre qual seria o próximo passo.”"],
      ["Marcus Silva","Empreendedor independente","“Da primeira conversa à entrega, o processo foi colaborativo. O resultado deu-nos uma base digital muito mais sólida.”"]
    ],
    LF:[
      ["John Smith","Tech Solutions","« L'équipe a pris le temps de comprendre nos besoins et a transformé un brief complexe en un produit clair et réfléchi. »"],
      ["Sarah Wilson","Business Corp","« Professionnelle, réactive et réellement investie dans le résultat. Nous savions toujours quelle était la prochaine étape. »"],
      ["Marcus Silva","Entrepreneur indépendant","« Du premier échange à la livraison, la collaboration a été fluide. Le résultat nous a offert une base numérique bien plus solide. »"]
    ]
  };

  let language = "LI";
  let currentUser = null;
  let profile = null;
  let tasks = [];
  let serviceRequests = [];
  let adminDashboardData = null;
  let testimonialIndex = 0;
  let publishedTestimonials = [];
  let authMode = "signin";
  let activeFilter = "all";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const t = (key) => (translations[language] && translations[language][key]) || translations.LI[key] || key;
  const localized = (collection, key) => (content[language] && content[language][collection] && content[language][collection][key]) || content.LI[collection][key] || "";
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[char]));

  function applyTranslation() {
    document.documentElement.lang = language === "LP" ? "pt" : language === "LF" ? "fr" : "en";
    $$("[data-i18n]").forEach((element) => {
      const value = t(element.dataset.i18n);
      const parts = value.split("||");
      const textNodes = [];
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) textNodes.push(node);
      if (textNodes.length > 1 && parts.length > 1) {
        textNodes.forEach((textNode, index) => {
          textNode.nodeValue = parts[Math.min(index, parts.length - 1)];
        });
      } else if (textNodes.length) {
        textNodes[0].nodeValue = value;
      } else {
        element.textContent = value;
      }
    });
    $$("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
    $$("[data-i18n-title]").forEach((element) => { element.title = t(element.dataset.i18nTitle); });
    //$("#language-select").value = language;
    renderProjects();
    renderGames();
    renderApps();
    //renderDepartments();
    renderFaqs();
    renderTestimonial();
    renderRequests();
    renderTasks();
    renderNotifications();
    renderAdminRequests();
    updateEstimate();
    if ($("#auth-dialog").open) setAuthMode(authMode);
  }~

  function savePreference(key, value) {
    try { window.localStorage.setItem(key, value); } catch (error) { console.warn("Unable to save display preference.", error); }
  }

  function loadPreference(key, fallback) {
    try { return window.localStorage.getItem(key) || fallback; } catch (error) { console.warn("Unable to read display preference.", error); return fallback; }
  }

  function toast(message, type = "info") {
    const region = $("#toast-region");
    const item = document.createElement("div");
    item.className = "toast " + type;
    item.setAttribute("role", "status");
    item.textContent = message;
    region.appendChild(item);
    window.setTimeout(() => item.remove(), 4800);
  }

  function setStatus(element, message, isError = false) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle("error", isError);
  }

  function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(document.documentElement.lang || "en", { dateStyle: "medium" }).format(date);
  }

  function initThemeAndLanguage() {
    const savedLanguage = loadPreference("empire-language", "LI");
    language = translations[savedLanguage] ? savedLanguage : "LI";
    const savedTheme = loadPreference("empire-theme", "dark");
    document.body.classList.toggle("dark-mode", savedTheme === "dark");
    $("#theme-toggle").querySelector(".theme-symbol").textContent = savedTheme === "dark" ? "☼" : "☾";
    applyTranslation();
    $("#language-select").addEventListener("change", (event) => {
      language = translations[event.target.value] ? event.target.value : "LI";
      savePreference("empire-language", language);
      applyTranslation();
    });
    $("#theme-toggle").addEventListener("click", () => {
      const dark = !document.body.classList.contains("dark-mode");
      document.body.classList.toggle("dark-mode", dark);
      $("#theme-toggle").querySelector(".theme-symbol").textContent = dark ? "☼" : "☾";
      savePreference("empire-theme", dark ? "dark" : "light");
    });
  }

  function renderProjects() {
    const grid = $("#portfolio-grid");
    const search = ($("#portfolio-search").value || "").trim().toLowerCase();
    const filtered = projects.filter((project) => {
      const matchesFilter = activeFilter === "all" || project.category === activeFilter;
      const searchable = (project.name + " " + localized("projects", project.key) + " " + project.tags.join(" ")).toLowerCase();
      return matchesFilter && searchable.includes(search);
    });
    grid.innerHTML = filtered.map((project) => `
      <article class="portfolio-card">
        <div class="portfolio-image"><img loading="lazy" src="https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=900&q=78" alt="${escapeHTML(project.name)} project image"><span class="portfolio-category">${escapeHTML(t("filter_" + project.category))}</span></div>
        <div class="portfolio-card-body"><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(localized("projects", project.key))}</p><div class="tag-list">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div></div>
      </article>`).join("");
    $("#portfolio-empty").hidden = filtered.length !== 0;
  }

  function renderGames() {
    const games = [
      ["Empire Battle","EmpireBattle","photo-1542751371-adc38448a05e",["Strategy","Unity"]],
      ["Cyber Defender","CyberDefender","photo-1511512578047-dfb367046420",["Action","Mobile"]],
      ["Space Empire","SpaceEmpire","photo-1451187580459-43490279c0fa",["Adventure","PC"]],
      ["EduQuest","EduQuest","photo-1509062522246-3755977927d7",["Learning","Interactive"]]
    ];
    $("#games-grid").innerHTML = games.map(([name,key,image,tags]) => `
      <article class="game-card"><img loading="lazy" src="https://images.unsplash.com/${image}?auto=format&fit=crop&w=700&q=80" alt="${escapeHTML(name)} game art"><div class="game-card-content"><h3>${escapeHTML(name)}</h3><p>${escapeHTML(localized("games",key))}</p><div class="tag-list">${tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div></div></article>`).join("");
  }

  function renderApps() {
    const apps = [
      ["Empire Shop","EmpireShop","E","apps_kicker"],["Smart School","SmartSchool","S","apps_kicker"],["SecureNet","SecureNet","◈","apps_kicker"],["TaskFlow","TaskFlow","✓","apps_kicker"]
    ];
    const types = {
      LI:["E-commerce","Education","Cybersecurity","Productivity"],
      LP:["Comércio eletrónico","Educação","Cibersegurança","Produtividade"],
      LF:["E-commerce","Éducation","Cybersécurité","Productivité"]
    }[language];
    $("#apps-grid").innerHTML = apps.map(([name,key,mark],index) => `<article class="app-card"><div class="app-logo">${mark}</div><h3>${escapeHTML(name)}</h3><p>${escapeHTML(localized("apps",key))}</p><span class="app-type">${escapeHTML(types[index])}</span></article>`).join("");
  }

  /*function renderDepartments() {
    const grid = $("#departments-grid");

    if (!grid) return;

    const labels = {
        LI:["Cybersecurity Department","Game Creation Department","Web & App Development"],
        LP:["Departamento de Cibersegurança","Departamento de Criação de Jogos","Desenvolvimento Web e Aplicações"],
        LF:["Département cybersécurité","Département création de jeux","Développement web et applications"]
    }[language];

    grid.innerHTML = departments.map((department,index) => `
        <article class="department-card">
            <span>${escapeHTML(labels[index])}</span>
            <h3>${escapeHTML(department.head)}</h3>
            <p>${language === "LP" ? "Responsável de departamento" : language === "LF" ? "Responsable du département" : "Department lead"}</p>
            <div class="department-members">
                ${department.members.map(member => `<span>${escapeHTML(member)}</span>`).join("")}
            </div>
        </article>
    `).join("");
  }
    */

  function renderFaqs() {
    const list = faqs[language] || faqs.LI;
    $("#faq-list").innerHTML = list.map(([qKey,aKey,question,answer],index) => `<article class="faq-item"><button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${index}"><span>${escapeHTML(question)}</span><span>+</span></button><div class="faq-answer" id="faq-answer-${index}">${escapeHTML(answer)}</div></article>`).join("");
    $$(".faq-question", $("#faq-list")).forEach((button) => button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      button.nextElementSibling.classList.toggle("open", !open);
    }));
  }

  function renderTestimonial() {
    const list = publishedTestimonials;
    if (!list.length) {
      $("#testimonial-card").innerHTML = `<p class="empty-state">${escapeHTML(language === "LP" ? "Ainda não existem testemunhos publicados." : language === "LF" ? "Aucun témoignage publié pour le moment." : "No published testimonials yet.")}</p>`;
      $("#testimonial-dots").innerHTML = "";
      return;
    }
    const item = list[testimonialIndex % list.length];
    const name = item.client_name || "Empire Tech client";
    const company = item.company_name || "Client testimonial";
    const quote = item.review || "";
    const rating = Math.min(5, Math.max(0, Number(item.rating) || 5));
    $("#testimonial-card").innerHTML = `<div><div class="testimonial-rating" aria-label="${rating} out of 5 stars">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</div></div><div><blockquote class="testimonial-quote">${escapeHTML(quote)}</blockquote><div class="testimonial-author">${escapeHTML(name)}</div><div class="testimonial-company">${escapeHTML(company)}</div></div>`;
    $("#testimonial-dots").innerHTML = list.map((_,index) => `<button class="${index === testimonialIndex ? "active" : ""}" aria-label="${language === "LP" ? "Testemunho " : language === "LF" ? "Témoignage " : "Testimonial "}${index + 1}"></button>`).join("");
    $$("#testimonial-dots button").forEach((button,index) => button.addEventListener("click", () => { testimonialIndex = index; renderTestimonial(); }));
  }

  function updateEstimate() {
    if (!$("#calc-service")) return;
    const base = { web:1200, mobile:2500, game:3000, cyber:900 }[$("#calc-service").value] || 1200;
    const multiplier = { small:.75, medium:1.5, large:3 }[$("#calc-size").value] || 1;
    const low = Math.round(base * multiplier / 100) * 100;
    const high = Math.round(low * 2.4 / 100) * 100;
    const currency = new Intl.NumberFormat(document.documentElement.lang, { style:"currency", currency:"USD", maximumFractionDigits:0 });
    $("#estimate-value").textContent = `${currency.format(low)} – ${currency.format(high)}`;
  }

  function initInteractions() {
    $("#current-year").textContent = new Date().getFullYear();
    $("#portfolio-search").addEventListener("input", renderProjects);
    $$(".filter-button").forEach((button) => button.addEventListener("click", () => {
      $$(".filter-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      renderProjects();
    }));
    $("#calc-service").addEventListener("change", updateEstimate);
    $("#calc-size").addEventListener("change", updateEstimate);
    $("#billing-toggle").addEventListener("click", (event) => {
      const button = event.currentTarget;
      const annual = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(annual));
      $$(".price strong[data-monthly]").forEach((price) => {
        const value = Number(price.dataset[annual ? "annual" : "monthly"]);
        price.textContent = new Intl.NumberFormat(document.documentElement.lang).format(value);
      });
    });
    $("#testimonial-prev").addEventListener("click", () => { const length = publishedTestimonials.length || testimonials[language].length; testimonialIndex = (testimonialIndex + length - 1) % length; renderTestimonial(); });
    $("#testimonial-next").addEventListener("click", () => { const length = publishedTestimonials.length || testimonials[language].length; testimonialIndex = (testimonialIndex + 1) % length; renderTestimonial(); });
    $("#menu-toggle").addEventListener("click", () => {
      const open = $("#main-nav").classList.toggle("open");
      $("#menu-toggle").setAttribute("aria-expanded", String(open));
    });
    $$("#main-nav a, #main-nav button").forEach((item) => item.addEventListener("click", () => {
      $("#main-nav").classList.remove("open");
      $("#menu-toggle").setAttribute("aria-expanded", "false");
    }));
    $("#chat-launcher").addEventListener("click", () => { $("#chat-widget").hidden = !$("#chat-widget").hidden; });
    $("#chat-close").addEventListener("click", () => { $("#chat-widget").hidden = true; });
    $("#cookie-accept").addEventListener("click", () => { $("#cookie-banner").hidden = true; });
    $("#cookie-settings").addEventListener("click", (event) => { event.preventDefault(); $("#cookie-banner").hidden = false; });
    $("#privacy-link").addEventListener("click", (event) => { event.preventDefault(); toast(t("cookie_copy")); });
    $("#newsletter-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      if (!window.EmpireSupabase?.configured) {
        setStatus($("#newsletter-status"), t("supabase_unconfigured"), true);
        return;
      }
      const button = form.querySelector("button");
      button.disabled = true;
      setStatus($("#newsletter-status"), "");
      try {
        const result = await window.EmpireSupabase.subscribeNewsletter($("#newsletter-email").value);
        setStatus($("#newsletter-status"), t(result.alreadySubscribed ? "newsletter_duplicate" : "newsletter_saved"));
        if (!result.alreadySubscribed) form.reset();
      } catch (error) {
        console.error("Newsletter subscription failed.", error);
        setStatus($("#newsletter-status"), error.message || t("auth_error"), true);
      } finally { button.disabled = false; }
    });
    $("#film-play")?.addEventListener("click", () => toast(t("film_unavailable")));
    $("#back-to-top").addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));
    window.addEventListener("scroll", () => $("#back-to-top").classList.toggle("visible", window.scrollY > 500), { passive:true });
    document.addEventListener("invalid", (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement || input instanceof HTMLTextAreaElement)) return;
      if (input.validity.valueMissing) input.setCustomValidity(t(input.name === "consent" ? "validation_consent" : "validation_required"));
      else if (input.validity.typeMismatch) input.setCustomValidity(t("validation_email"));
      else if (input.validity.patternMismatch) input.setCustomValidity(t("validation_phone"));
      else if (input.validity.tooShort) input.setCustomValidity(t("validation_password"));
    }, true);
    document.addEventListener("input", (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) event.target.setCustomValidity("");
    }, true);
    window.setTimeout(() => $("#page-loader").classList.add("is-hidden"), 350);
    window.setTimeout(() => { $("#cookie-banner").hidden = false; }, 900);
  }

  function openAuth(mode = "signin") {
    setAuthMode(mode);
    setStatus($("#auth-status"), "");
    if (!window.EmpireSupabase?.configured) {
      $("#supabase-notice").hidden = false;
      $("#supabase-notice").textContent = t("supabase_unconfigured");
      setStatus($("#auth-status"), t("supabase_unconfigured"), true);
      $("#auth-dialog").showModal();
      return;
    }
    $("#auth-dialog").showModal();
    $("#auth-email").focus();
  }

  function setAuthMode(mode) {
    authMode = mode;
    const signup = mode === "signup";
    $("#auth-title").textContent = t(signup ? "create_account" : mode === "reset" ? "forgot_password" : "auth_signin_title");
    $("#auth-intro").textContent = t(signup ? "auth_signin_copy" : mode === "reset" ? "forgot_password" : "auth_signin_copy");
    $("#auth-name-wrap").hidden = !signup;
    $("#auth-name").required = signup;
    $("#auth-password-wrap").hidden = mode === "reset";
    $("#auth-password").required = mode !== "reset";
    $("#auth-password").autocomplete = signup ? "new-password" : "current-password";
    $("#forgot-password").hidden = signup || mode === "reset";
    $("#auth-submit").textContent = t(signup ? "create_account" : mode === "reset" ? "forgot_password" : "sign_in");
    $$(".auth-tab").forEach((button) => button.classList.toggle("active", button.dataset.authMode === mode));
  }

  function applyLoggedOut() {
    currentUser = null;
    profile = null;
    tasks = [];
    serviceRequests = [];
    adminDashboardData = null;
    $("#portal")?.classList.remove("is-visible");
    if ($("#admin-link")) $("#admin-link").hidden = true;
    if ($("#admin-dashboard")) $("#admin-dashboard").hidden = true;
    if ($("#admin-safety")) $("#admin-safety").hidden = false;
    if ($("#admin-request-total")) $("#admin-request-total").textContent = "—";
    if ($("#admin-user-total")) $("#admin-user-total").textContent = "—";
    if ($("#admin-project-total")) $("#admin-project-total").textContent = "—";
    $("#admin-request-rows")?.replaceChildren();
    setStatus($("#admin-status"), "");
    if ($("#sign-out-button")) $("#sign-out-button").hidden = true;
    if ($("#auth-button")) $("#auth-button").textContent = t("sign_in");
    if ($("#task-list")) $("#task-list").innerHTML = `<p class="empty-panel">${escapeHTML(t("need_signin"))}</p>`;
    if ($("#client-requests")) $("#client-requests").innerHTML = `<p class="empty-panel">${escapeHTML(t("need_signin"))}</p>`;
    $("#profile-form")?.reset();
    if ($("#portal-user-name")) $("#portal-user-name").textContent = "";
    renderNotifications();
  }

  async function loadPortal() {
    if (!currentUser) return;
    $("#portal").classList.add("is-visible");
    const displayName = (profile && profile.full_name) || currentUser.user_metadata?.full_name || currentUser.email || "";
    $("#portal-user-name").textContent = displayName ? `, ${displayName.split(" ")[0]}` : "";
    $("#profile-avatar").textContent = ((profile && profile.full_name) || currentUser.email || "E").trim().charAt(0).toUpperCase();
    $("#profile-form").elements.full_name.value = (profile && profile.full_name) || currentUser.user_metadata?.full_name || "";
    $("#profile-form").elements.email.value = currentUser.email || "";
    const requestForm = $("#request-form");
    if (!requestForm.elements.full_name.value) requestForm.elements.full_name.value = (profile && profile.full_name) || currentUser.user_metadata?.full_name || "";
    if (!requestForm.elements.email.value) requestForm.elements.email.value = currentUser.email || "";
    const [requestResult, taskResult, notificationResult] = await Promise.all([
      window.EmpireSupabase.getRequests(currentUser.id),
      window.EmpireSupabase.listTasks(currentUser.id),
      window.EmpireSupabase.listNotifications(currentUser.id)
    ]);
    serviceRequests = requestResult;
    tasks = taskResult;
    renderRequests();
    renderTasks();
    renderNotifications(notificationResult);
    if (window.EmpireSupabase.isAdmin(currentUser)) await loadAdminDashboard();
    $("#supabase-notice").hidden = true;
    $("#portal").scrollIntoView({ behavior:"smooth", block:"start" });
  }

  function renderRequests() {
    if (!$("#client-requests")) return;
    $("#request-count").textContent = serviceRequests.length;
    if (!currentUser) return;
    if (serviceRequests.length === 0) {
      $("#client-requests").innerHTML = `<p class="empty-panel">${escapeHTML(t("requests_empty"))}</p>`;
      return;
    }
    const statusLabels = { pending:"status_pending",in_progress:"status_in_progress",completed:"status_completed",cancelled:"status_cancelled" };
    $("#client-requests").innerHTML = serviceRequests.map((request) => `
      <article class="request-entry" data-request-id="${escapeHTML(request.id)}">
        <div><h4>${escapeHTML(request.service_type)}</h4><p>${escapeHTML(request.project_description)}</p><time>${escapeHTML(t("request_date_prefix"))}: ${escapeHTML(formatDate(request.created_at))}</time></div>
        <span class="status-pill ${escapeHTML(request.status)}">${escapeHTML(t(statusLabels[request.status] || "status_pending"))}</span>
        <button class="task-action request-edit" type="button" data-request-id="${escapeHTML(request.id)}" aria-label="${escapeHTML(t("edit_request"))}">${escapeHTML(t("edit"))}</button>
      </article>`).join("");
    $$(".request-edit", $("#client-requests")).forEach((button) => button.addEventListener("click", async () => {
      const request = serviceRequests.find((item) => String(item.id) === button.dataset.requestId);
      if (!request) return;
      const description = window.prompt(t("edit_request_prompt"), request.project_description);
      if (description === null || !description.trim()) return;
      button.disabled = true;
      try {
        await window.EmpireSupabase.updateRequest(currentUser.id, request.id, { project_description:description.trim() });
        serviceRequests = await window.EmpireSupabase.getRequests(currentUser.id);
        renderRequests();
        toast(t("request_sent"), "success");
      } catch (error) { console.error("Could not update request.", error); toast(error.message || t("auth_error"), "error"); button.disabled = false; }
    }));
  }

  function renderTasks() {
    if (!$("#task-list")) return;
    $("#task-count").textContent = tasks.length;
    if (!currentUser) return;
    const query = ($("#task-search").value || "").trim().toLowerCase();
    const filter = $("#task-filter").value;
    const visible = tasks.filter((task) => {
      const matchesFilter = filter === "all" || (filter === "done" ? task.is_completed : !task.is_completed);
      return matchesFilter && `${task.title} ${task.description || ""}`.toLowerCase().includes(query);
    });
    if (!visible.length) {
      $("#task-list").innerHTML = `<p class="empty-panel">${escapeHTML(tasks.length ? t("task_search_empty") : t("task_empty"))}</p>`;
      return;
    }
    $("#task-list").innerHTML = visible.map((task) => `<article class="task-item ${task.is_completed ? "is-done" : ""}" data-task-id="${escapeHTML(task.id)}">
      <input class="task-check" type="checkbox" ${task.is_completed ? "checked" : ""} aria-label="${escapeHTML(t(task.is_completed ? "status_completed" : "status_in_progress"))}">
      <div class="task-copy"><b>${escapeHTML(task.title)}</b>${task.description ? `<small>${escapeHTML(task.description)}</small>` : ""}</div>
      <div class="task-actions"><button type="button" class="task-edit">${escapeHTML(t("edit"))}</button><button type="button" class="task-delete">${escapeHTML(t("delete"))}</button></div>
    </article>`).join("");
    $$(".task-item", $("#task-list")).forEach((row) => {
      const task = tasks.find((item) => String(item.id) === row.dataset.taskId);
      $(".task-check", row).addEventListener("change", async (event) => {
        try {
          await window.EmpireSupabase.updateTask(currentUser.id, task.id, { is_completed:event.target.checked });
          tasks = await window.EmpireSupabase.listTasks(currentUser.id);
          renderTasks();
        } catch (error) { console.error("Could not update task completion.", error); toast(error.message || t("auth_error"), "error"); renderTasks(); }
      });
      $(".task-edit", row).addEventListener("click", async () => {
        const title = window.prompt(t("edit_task_prompt"), task.title);
        if (title === null || !title.trim()) return;
        try {
          await window.EmpireSupabase.updateTask(currentUser.id, task.id, { title:title.trim() });
          tasks = await window.EmpireSupabase.listTasks(currentUser.id);
          renderTasks();
          toast(t("task_updated"), "success");
        } catch (error) { console.error("Could not update task.", error); toast(error.message || t("auth_error"), "error"); }
      });
      $(".task-delete", row).addEventListener("click", async () => {
        if (!window.confirm(t("delete_confirm"))) return;
        try {
          await window.EmpireSupabase.deleteTask(currentUser.id, task.id);
          tasks = await window.EmpireSupabase.listTasks(currentUser.id);
          renderTasks();
          toast(t("task_deleted"), "success");
        } catch (error) { console.error("Could not delete task.", error); toast(error.message || t("auth_error"), "error"); }
      });
    });
  }

  function renderNotifications(items = []) {
    if (!$("#notifications-list")) return;
    $("#notifications-list").innerHTML = items.length ? items.map((item) => `<article class="notification-item"><b>${escapeHTML(item.title)}</b><p>${escapeHTML(item.message)}</p></article>`).join("") : `<p class="empty-panel">${escapeHTML(t("notification_empty"))}</p>`;
  }

  function renderAdminRequests() {
    if (!$("#admin-request-rows")) return;
    const list = adminDashboardData?.recentRequests || [];
    if (!list.length) {
      $("#admin-request-rows").innerHTML = `<tr><td colspan="4">${escapeHTML(t("requests_empty"))}</td></tr>`;
      return;
    }
    const statusLabels = { pending:"status_pending",in_progress:"status_in_progress",completed:"status_completed",cancelled:"status_cancelled" };
    $("#admin-request-rows").innerHTML = list.map((request) => `<tr>
      <td><b>${escapeHTML(request.full_name)}</b><small>${escapeHTML(request.email)}</small></td>
      <td>${escapeHTML(request.service_type)}</td>
      <td><label class="sr-only" for="admin-status-${escapeHTML(request.id)}">${escapeHTML(t("admin_status"))}</label>
        <select class="admin-status-select" id="admin-status-${escapeHTML(request.id)}" data-request-id="${escapeHTML(request.id)}">
          ${["pending","in_progress","completed","cancelled"].map((status) => `<option value="${status}" ${status === request.status ? "selected" : ""}>${escapeHTML(t(statusLabels[status]))}</option>`).join("")}
        </select></td>
      <td>${escapeHTML(formatDate(request.created_at))}</td>
    </tr>`).join("");
    $$(".admin-status-select", $("#admin-request-rows")).forEach((select) => select.addEventListener("change", async () => {
      select.disabled = true;
      try {
        await window.EmpireSupabase.updateAdminRequestStatus(select.dataset.requestId, select.value);
        adminDashboardData = await window.EmpireSupabase.getAdminDashboard();
        renderAdminDashboard();
        toast(t("task_updated"), "success");
      } catch (error) {
        console.error("Could not update request status.", error);
        setStatus($("#admin-status"), error.message || t("auth_error"), true);
        try {
          adminDashboardData = await window.EmpireSupabase.getAdminDashboard();
          renderAdminDashboard();
        } catch (reloadError) {
          console.error("Could not refresh administrative requests.", reloadError);
          select.disabled = false;
        }
      }
    }));
  }

  function renderAdminDashboard() {
    if (!adminDashboardData) return;
    $("#admin-request-total").textContent = new Intl.NumberFormat(document.documentElement.lang).format(adminDashboardData.requests);
    $("#admin-user-total").textContent = new Intl.NumberFormat(document.documentElement.lang).format(adminDashboardData.users);
    $("#admin-project-total").textContent = new Intl.NumberFormat(document.documentElement.lang).format(adminDashboardData.projects);
    renderAdminRequests();
  }

  async function loadAdminDashboard() {
    if (!currentUser || !window.EmpireSupabase.isAdmin(currentUser)) return;
    try {
      adminDashboardData = await window.EmpireSupabase.getAdminDashboard();
      renderAdminDashboard();
      setStatus($("#admin-status"), "");
    } catch (error) {
      console.error("Could not load administrative dashboard.", error);
      setStatus($("#admin-status"), error.message || t("admin_load_error"), true);
    }
  }

  function initAuth() {
    $("#auth-button").addEventListener("click", () => currentUser ? window.location.assign(window.EmpireAuth?.destinationFor(currentUser) || "portal.html") : openAuth("signin"));
    $("#portal-link").addEventListener("click", (event) => { if (!currentUser) { event.preventDefault(); openAuth("signin"); } });
    $("#footer-portal").addEventListener("click", (event) => { if (!currentUser) { event.preventDefault(); openAuth("signin"); } else window.location.assign("portal.html"); });
    $("#auth-close").addEventListener("click", () => $("#auth-dialog").close());
    $("#auth-dialog").addEventListener("click", (event) => {
      const rect = $("#auth-dialog").getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) $("#auth-dialog").close();
    });
    $$(".auth-tab").forEach((button) => button.addEventListener("click", () => setAuthMode(button.dataset.authMode)));
    $("#forgot-password").addEventListener("click", () => setAuthMode("reset"));
    $("#auth-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const submit = $("#auth-submit");
      submit.disabled = true;
      setStatus($("#auth-status"), "");
      try {
        if (authMode === "reset") {
          await window.EmpireSupabase.resetPassword($("#auth-email").value.trim());
          setStatus($("#auth-status"), t("auth_reset_sent"));
        } else if (authMode === "signup") {
          const result = await window.EmpireSupabase.signUp({
            email:$("#auth-email").value.trim(),
            password:$("#auth-password").value,
            fullName:$("#auth-name").value.trim()
          });
          if (!result.session) {
            setStatus($("#auth-status"), t("auth_check_email"));
          } else {
            $("#auth-dialog").close();
            window.location.assign(window.EmpireAuth?.destinationFor(result.user) || "portal.html");
            toast(t("signed_in"), "success");
          }
        } else {
          const result = await window.EmpireSupabase.signIn({ email:$("#auth-email").value.trim(), password:$("#auth-password").value });
          $("#auth-dialog").close();
          window.location.assign(window.EmpireAuth?.destinationFor(result.user) || "portal.html");
          toast(t("signed_in"), "success");
        }
      } catch (error) {
        console.error("Authentication failed.", error);
        setStatus($("#auth-status"), error.message || t("auth_error"), true);
      } finally { submit.disabled = false; }
    });
    $("#sign-out-button")?.addEventListener("click", async () => {
      try {
        await window.EmpireSupabase.signOut();
        applyLoggedOut();
        toast(t("signed_out"), "success");
      } catch (error) { console.error("Sign out failed.", error); toast(error.message || t("auth_error"), "error"); }
    });
    $("#profile-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!currentUser || !event.currentTarget.reportValidity()) return;
      try {
        profile = await window.EmpireSupabase.saveProfile(currentUser, event.currentTarget.elements.full_name.value.trim());
        $("#portal-user-name").textContent = profile.full_name ? `, ${profile.full_name.split(" ")[0]}` : "";
        $("#profile-avatar").textContent = (profile.full_name || "E").charAt(0).toUpperCase();
        setStatus($("#profile-status"), t("profile_saved"));
        toast(t("profile_saved"), "success");
      } catch (error) { console.error("Profile update failed.", error); setStatus($("#profile-status"), error.message || t("auth_error"), true); }
    });
    $("#request-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      if (!currentUser) {
        setStatus($("#request-status"), t("need_signin"), true);
        openAuth("signin");
        return;
      }
      const values = Object.fromEntries(new FormData(form).entries());
      const budgetRaw = values.budget;
      const payload = {
        full_name:values.full_name.trim(),
        email:values.email.trim(),
        phone:values.phone.trim() || null,
        company:values.company.trim() || null,
        service_type:values.service_type,
        budget:budgetRaw ? Number(budgetRaw) : null,
        project_description:values.project_description.trim(),
        requirements:values.requirements.trim() || null,
        deadline:values.deadline || null
      };
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      try {
        await window.EmpireSupabase.createRequest(currentUser.id, payload);
        form.reset();
        setStatus($("#request-status"), t("request_sent"));
        serviceRequests = await window.EmpireSupabase.getRequests(currentUser.id);
        renderRequests();
        if ($("#portal")) $("#portal").classList.add("is-visible");
        else window.location.assign("portal.html");
        toast(t("request_sent"), "success");
      } catch (error) { console.error("Could not submit project request.", error); setStatus($("#request-status"), error.message || t("auth_error"), true); }
      finally { submit.disabled = false; }
    });
    $("#task-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!currentUser) { openAuth("signin"); return; }
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const values = Object.fromEntries(new FormData(form).entries());
      const button = form.querySelector("button");
      button.disabled = true;
      try {
        await window.EmpireSupabase.createTask(currentUser.id, { title:values.title.trim(), description:values.description.trim() || null });
        form.reset();
        tasks = await window.EmpireSupabase.listTasks(currentUser.id);
        renderTasks();
        toast(t("task_added"), "success");
      } catch (error) { console.error("Could not create task.", error); toast(error.message || t("auth_error"), "error"); }
      finally { button.disabled = false; }
    });
    $("#task-search")?.addEventListener("input", renderTasks);
    $("#task-filter")?.addEventListener("change", renderTasks);
  }

  async function establishSession(user) {
    currentUser = user;
    const admin = window.EmpireSupabase.isAdmin(user);
    if ($("#auth-button")) $("#auth-button").textContent = t("nav_portal");
    if ($("#admin-link")) $("#admin-link").hidden = !admin;
    if (!$(`#portal`)) return;
    $("#portal").classList.add("is-visible");
    if ($("#sign-out-button")) $("#sign-out-button").hidden = false;
    if ($("#admin-safety")) $("#admin-safety").hidden = admin;
    if ($("#admin-dashboard")) $("#admin-dashboard").hidden = !admin;
    if ($("#portal-user-name")) $("#portal-user-name").textContent = user.user_metadata?.full_name ? `, ${user.user_metadata.full_name.split(" ")[0]}` : `, ${user.email || ""}`;

    try {
      profile = await window.EmpireSupabase.getProfile(user);
    } catch (error) {
      console.error("Could not load user profile.", error);
      profile = { full_name: user.user_metadata?.full_name || "", email: user.email || "" };
    }

    try {
      await loadPortal();
    } catch (error) {
      console.error("Could not load client portal data.", error);
      setStatus($("#portal-status"), error.message || t("auth_error"), true);
    }
  }

  async function bootstrapSupabase() {
    if (!window.EmpireSupabase || !window.EmpireSupabase.configured) {
      $("#supabase-notice").hidden = false;
      $("#supabase-notice").textContent = t("supabase_unconfigured");
      applyLoggedOut();
      return;
    }
    try {
      try {
        publishedTestimonials = await window.EmpireSupabase.listPublishedTestimonials();
        testimonialIndex = 0;
        renderTestimonial();
      } catch (error) {
        console.warn("Could not load published testimonials.", error);
      }
      const user = await window.EmpireSupabase.currentUser();
      if (user) await establishSession(user);
      window.EmpireSupabase.subscribeAuth(async (event, session) => {
        if (event === "SIGNED_OUT" || !session) {
          applyLoggedOut();
          $("#auth-button").textContent = t("sign_in");
        } else if (session.user && (!currentUser || session.user.id !== currentUser.id)) {
          try { await establishSession(session.user); }
          catch (error) { console.error("Could not load client portal.", error); toast(error.message || t("auth_error"), "error"); }
        }
      });
    } catch (error) {
      console.error("Could not initialize Supabase session.", error);
      $("#supabase-notice").hidden = false;
      $("#supabase-notice").textContent = error.message || t("auth_error");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndLanguage();
    initInteractions();
    initAuth();
    if ($("#request-deadline")) $("#request-deadline").min = new Date().toISOString().slice(0, 10);
    applyLoggedOut();
    bootstrapSupabase();
  });
})();
