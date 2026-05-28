// Technical and English Roadmap Data
const techRoadmap = [
  {
    id: "month-1",
    phase: "Fase I: Fundamentos del Entorno de Ejecución",
    num: 1,
    title: "Redes y Linux Básico",
    objective: "Comprender la transferencia de datos en redes TCP/IP y familiarizarse con la terminal Linux.",
    proyecto: "Mini‑lab de conectividad con máquinas virtuales locales y un script Bash de diagnóstico.",
    recursos: [
      { name: "Computer Networking Fundamentals - freeCodeCamp", url: "https://www.youtube.com/watch?v=IPvYjXCsS1U" },
      { name: "Linux Full Course for Beginners - Simplilearn", url: "https://www.youtube.com/watch?v=dvA9gh5dCwU" }
    ],
    tasks: [
      "Comprender el modelo de tres vías de TCP y la diferencia fundamental entre TCP/UDP.",
      "Estudiar el funcionamiento de DNS (resolución recursiva y autoritativa) y cabeceras HTTP/S.",
      "Calcular direccionamientos de subredes lógicas utilizando notación CIDR.",
      "Instalar y operar de manera diaria una distribución Linux local (VM o WSL).",
      "Escribir un script en Bash que valide la conectividad a un conjunto de hosts y puertos y deje logs."
    ]
  },
  {
    id: "month-2",
    phase: "Fase I: Fundamentos del Entorno de Ejecución",
    num: 2,
    title: "Redes Aplicadas y Linux Administración",
    objective: "Dominar la administración de sistemas operativos basados en Linux, permisos y configuraciones.",
    proyecto: "Configuración de un servidor virtual hardening local con SSH key-based auth y logs rotativos.",
    recursos: [
      { name: "Linux System Administration Course - StationX", url: "https://www.stationx.net/courses/linux-system-administrator-course/" },
      { name: "LinuxTeck Guides & Tutorials", url: "https://www.linuxteck.com/" }
    ],
    tasks: [
      "Dominar la jerarquía del sistema de archivos y el modelo de permisos POSIX (chmod, chown, SUID/SGID).",
      "Administrar usuarios, grupos de sistema y control de procesos (SIGTERM, SIGKILL).",
      "Controlar y orquestar servicios en segundo plano a través de systemd (systemctl).",
      "Configurar fail2ban, ufw/firewalld y analizar logs en tiempo real mediante journalctl y tail.",
      "Implementar un esquema de acceso seguro con llaves criptográficas SSH inhabilitando password auth."
    ]
  },
  {
    id: "month-3",
    phase: "Fase I: Fundamentos del Entorno de Ejecución",
    num: 3,
    title: "Docker, Fundamentos Web y AWS Básico",
    objective: "Comprender la virtualización ligera con Docker y familiarizarse con los servicios núcleo de AWS.",
    proyecto: "Orquestación local de una app web multicapa (API + DB) aislada y con volúmenes de datos.",
    recursos: [
      { name: "Docker 101 Tutorial & Official Docs", url: "https://www.docker.com/101-tutorial/" },
      { name: "AWS Cloud Practitioner Digital Training", url: "https://aws.amazon.com/training/learn-about/cloud-practitioner/" }
    ],
    tasks: [
      "Comprender namespaces y cgroups de Linux como cimiento del aislamiento en contenedores.",
      "Diseñar Dockerfiles optimizados reduciendo capas (multi-stage builds) y administrando volúmenes.",
      "Orquestar la comunicación interna de múltiples contenedores utilizando Docker Compose.",
      "Comprender los conceptos fundamentales de AWS: cómputo (EC2), almacenamiento (S3) e identidad (IAM).",
      "Desplegar una base de datos relacional y conectarla de forma segura mediante redes lógicas locales."
    ]
  },
  {
    id: "month-4",
    phase: "Fase I: Fundamentos del Entorno de Ejecución",
    num: 4,
    title: "Proyecto 1: Arquitectura 3-Tier Manual",
    objective: "Implementar manualmente una arquitectura web segura de 3 niveles en AWS desde la consola.",
    proyecto: "Proyecto 1 (Edición Manual): VPC, Subnets, EC2, RDS, ALB y Security Groups.",
    recursos: [
      { name: "Getting started with AWS (Dev.to)", url: "https://dev.to/mulera/getting-started-with-aws-a-practical-guide-from-a-certified-cloud-practitioner-3dba" },
      { name: "AWS Architecture Center Examples", url: "https://aws.amazon.com/architecture/" }
    ],
    tasks: [
      "Diseñar una VPC manual con subredes públicas y privadas distribuidas en al menos dos AZs.",
      "Configurar NAT Gateways y tablas de rutas para canalizar de forma segura el tráfico privado.",
      "Desplegar un balanceador de carga de aplicación (ALB) y auto-scaling groups en subredes privadas.",
      "Instanciar una base de datos AWS RDS en subredes aisladas denegando conexiones públicas.",
      "Configurar Security Groups con el principio de mínimo privilegio (bloqueo total por defecto)."
    ]
  },
  {
    id: "month-5",
    phase: "Fase II: Infraestructura como Código y Nube Pública",
    num: 5,
    title: "Terraform y Aprovisionamiento Declarativo",
    objective: "Dominar Terraform para automatizar la infraestructura creada manualmente en el Mes 4.",
    proyecto: "Proyecto 1 (Versión IaC): Código modularizado de Terraform con backend S3 y DynamoDB.",
    recursos: [
      { name: "HashiCorp Terraform Tutorials (Get Started)", url: "https://developer.hashicorp.com/terraform/tutorials" },
      { name: "Terraform Language Documentation", url: "https://developer.hashicorp.com/terraform/language" }
    ],
    tasks: [
      "Dominar la sintaxis de HCL (HashiCorp Configuration Language), variables y outputs.",
      "Comprender el ciclo de vida de Terraform (init, plan, apply, destroy, state).",
      "Configurar un backend remoto de estado en Amazon S3 implementando bloqueo de estado con DynamoDB.",
      "Modularizar la infraestructura (módulos reutilizables para VPC, EC2, RDS y balanceadores).",
      "Replicar íntegramente la arquitectura 3-tier mediante código reproducible sin usar la interfaz de consola."
    ]
  },
  {
    id: "month-6",
    phase: "Fase II: Infraestructura como Código y Nube Pública",
    num: 6,
    title: "Pipelines CI/CD y Hardening de Seguridad",
    objective: "Construir pipelines automatizados de despliegue e integrar auditorías y seguridad estricta.",
    proyecto: "Pipeline de GitHub Actions con análisis de seguridad SAST y subida de imágenes a Amazon ECR.",
    recursos: [
      { name: "GitHub Actions Workflow Documentation", url: "https://docs.github.com/es/actions" },
      { name: "AWS Provable Security Guidelines", url: "https://aws.amazon.com/security/provable-security/" }
    ],
    tasks: [
      "Construir workflows avanzados en GitHub Actions utilizando variables de entorno y secrets cifrados.",
      "Integrar análisis de código estático (SAST) y escanear imágenes de Docker en busca de vulnerabilidades.",
      "Automatizar la compilación y subida de contenedores a Amazon Elastic Container Registry (ECR).",
      "Auditar y endurecer políticas IAM de AWS aplicando el rol de mínimo privilegio (least privilege).",
      "Crear flujos automatizados que notifiquen el resultado del despliegue en un canal técnico."
    ]
  },
  {
    id: "month-7",
    phase: "Fase II: Infraestructura como Código y Nube Pública",
    num: 7,
    title: "Kubernetes Fundamentals (K8s)",
    objective: "Comprender la arquitectura y administración de contenedores a escala con Kubernetes.",
    proyecto: "Clúster local (Minikube/K3s) operando aplicaciones con balanceo y configuraciones externas.",
    recursos: [
      { name: "Kubernetes Basics (Official Interactive Tutorial)", url: "https://kubernetes.io/docs/tutorials/" },
      { name: "Kubernetes Crash Course - TechWorld with Nana", url: "https://www.youtube.com/watch?v=X48VuDVv0do" }
    ],
    tasks: [
      "Comprender la diferencia de arquitectura entre el plano de control (Control Plane) y nodos de ejecución.",
      "Desplegar un clúster local de Kubernetes utilizando Minikube, K3s o Kind.",
      "Escribir manifiestos YAML para administrar recursos básicos: Pods, Deployments y Services.",
      "Configurar almacenamiento persistente, mapeo de puertos e Ingress local.",
      "Administrar credenciales y variables dinámicas desacopladas vía ConfigMaps y Secrets."
    ]
  },
  {
    id: "month-8",
    phase: "Fase II: Infraestructura como Código y Nube Pública",
    num: 8,
    title: "Proyecto 2: Plataforma GitOps en EKS",
    objective: "Desplegar una plataforma contenedorizada en AWS EKS implementando prácticas reales de GitOps.",
    proyecto: "Proyecto 2: Microservicios en Amazon EKS con ArgoCD e Ingress Controller con terminación TLS.",
    recursos: [
      { name: "AWS Amazon EKS Official Workshops", url: "https://www.eksworkshop.com/" },
      { name: "ArgoCD Getting Started Guide", url: "https://argo-cd.readthedocs.io/" }
    ],
    tasks: [
      "Desplegar un clúster administrado de Kubernetes en AWS utilizando Amazon EKS.",
      "Configurar Nginx Ingress Controller para exponer aplicaciones al exterior de forma balanceada.",
      "Integrar ArgoCD dentro de EKS y conectarlo con el repositorio Git de infraestructura.",
      "Automatizar despliegues bajo el patrón de reconciliación GitOps (eliminar actualizaciones manuales).",
      "Habilitar HTTPS mediante terminación TLS con certificados automatizados (cert-manager)."
    ]
  },
  {
    id: "month-9",
    phase: "Fase III: Orquestación de Contenedores y Pipelines de CI/CD",
    num: 9,
    title: "Terraform Avanzado e Integración de Código",
    objective: "Perfeccionar la reutilización y el control de calidad en código de infraestructura.",
    proyecto: "Estructuración de entornos multi-stage (staging/prod) con workspaces y tests estáticos.",
    recursos: [
      { name: "Terraform Modules and Best Practices (HashiCorp)", url: "https://developer.hashicorp.com/terraform/language/modules" },
      { name: "Terraform Style and Quality Guide", url: "https://developer.hashicorp.com/terraform/language/style" }
    ],
    tasks: [
      "Diseñar y estructurar Terraform Workspaces para aislar lógicamente los recursos de QA, Staging y Prod.",
      "Aprender a versionar módulos de Terraform de forma remota en repositorios de Git etiquetados.",
      "Integrar validación de código con linters estáticos como tflint y escáneres como tfsec.",
      "Implementar pipelines de infraestructura que ejecuten terraform plan antes de solicitar aprobación.",
      "Resolver de forma avanzada colisiones de estado remoto y drifts de infraestructura (state imports)."
    ]
  },
  {
    id: "month-10",
    phase: "Fase III: Orquestación de Contenedores and Pipelines de CI/CD",
    num: 10,
    title: "Observabilidad Básica, Métricas y Logs",
    objective: "Implementar telemetría en infraestructuras y aplicaciones para monitorear salud y rendimiento.",
    proyecto: "Dashboard unificado de Grafana/CloudWatch que visualiza CPU, RAM y latencia de APIs.",
    recursos: [
      { name: "AWS CloudWatch User Guide", url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html" },
      { name: "Grafana Dashboards & Visualizations Tutorial", url: "https://grafana.com/tutorials/" }
    ],
    tasks: [
      "Instalar y configurar el agente unificado de CloudWatch en instancias EC2 para métricas y logs.",
      "Crear un dashboard visual que analice consumos de recursos y tiempos de respuesta de servidores.",
      "Configurar alarmas y métricas personalizadas para notificar anomalías de red en tiempo real.",
      "Estudiar los pilares de la observabilidad moderna (métricas, logs distribuidos y trazas).",
      "Configurar agregadores de logs para realizar búsquedas rápidas (CloudWatch Log Insights o Loki)."
    ]
  },
  {
    id: "month-11",
    phase: "Fase III: Orquestación de Contenedores and Pipelines de CI/CD",
    num: 11,
    title: "Proyecto 3: Entorno Costo-Optimizado y FinOps",
    objective: "Diseñar infraestructuras costo-eficientes integradas con políticas de ciberseguridad nacional.",
    proyecto: "Proyecto 3: Auditoría serverless adaptada a la Ley 21.663 de Chile, con alertas automatizadas.",
    recursos: [
      { name: "FinOps Foundation State of FinOps Report", url: "https://www.finops.org/state-of-finops/" },
      { name: "AWS Cost Management & Budgets Tools", url: "https://aws.amazon.com/aws-cost-management/" }
    ],
    tasks: [
      "Configurar auto-escalado basado en CPU/Network y alertas presupuestarias dinámicas con AWS Budgets.",
      "Establecer una taxonomía estricta de etiquetado (tagging) para auditar costos por ambiente y proyecto.",
      "Escribir rutinas serverless con AWS Lambda/Python activadas por reglas de EventBridge (CloudTrail).",
      "Automatizar la alerta de incidentes de seguridad críticos (ej. puertos expuestos) en menos de 5 minutos.",
      "Integrar respuestas reactivas que reporten incidentes en cumplimiento con la Ley de Ciberseguridad 21.663."
    ]
  },
  {
    id: "month-12",
    phase: "Fase III: Orquestación de Contenedores and Pipelines de CI/CD",
    num: 12,
    title: "Preparación de Certificaciones y Portafolio",
    objective: "Obtener credenciales globales de alta demanda y estructurar su salida al mercado laboral internacional.",
    proyecto: "Portafolio digital documentado con 3 proyectos, currículum optimizado y perfil de LinkedIn.",
    recursos: [
      { name: "AWS Certified Solutions Architect Associate (SAA)", url: "https://aws.amazon.com/certification/certified-solutions-architect-associate/" },
      { name: "HashiCorp Certified: Terraform Associate Tutorial", url: "https://developer.hashicorp.com/terraform/tutorials/certification" }
    ],
    tasks: [
      "Resolver exámenes de simulación para validar conocimientos teóricos del blueprint oficial de AWS SAA.",
      "Pulir los READMEs en inglés y español de los 3 proyectos obligatorios alojados en GitHub.",
      "Grabar breves demostraciones (screencasts) depurando errores para validar autenticidad de código.",
      "Escribir la bitácora de decisiones arquitectónicas en GitHub (Decision Logs).",
      "Optimizar el perfil de LinkedIn y estructurar el currículum técnico aplicando la metodología STAR."
    ]
  }
];

const englishRoadmap = [
  {
    id: "eng-1",
    num: "1‑2",
    objective: "Transicionar de 'escuchar y entender poco' a asimilar contenido técnico lento en inglés.",
    practica: "Listening diario + Shadowing básico de pronunciación.",
    recursos: [
      { name: "Podcast: English for Engineers", url: "https://open.spotify.com/show/2pc2jnLWtfCVG8blfXpHZi" },
      { name: "ELSA Speak (Entrenamiento Fonético)", url: "https://elsaspeak.com/" }
    ],
    checks: [
      "Escuchar podcasts técnicos sin transcripción asistida de 3 a 4 veces por semana.",
      "Mantener un registro de palabras desconocidas en el Vocabulary Tracker (15+ palabras nuevas).",
      "Realizar 10-15 minutos diarios de Shadowing enfocado en ritmo y entonación de oraciones.",
      "Rendir el diagnóstico inicial en SmallTalk2Me para registrar la línea base del estándar CEFR."
    ]
  },
  {
    id: "eng-2",
    num: "3‑4",
    objective: "Explicar temas y arquitecturas sencillas sin bloqueos ni traducción mental previa.",
    practica: "Conversación técnica guiada + bitácora escrita de estudios.",
    recursos: [
      { name: "Tandem Language Exchange Portal", url: "https://www.tandem.net/" },
      { name: "HelloTalk Community Board", url: "https://www.hellotalk.com/" }
    ],
    checks: [
      "Mantener conversaciones técnicas informales con partners nativos de habla inglesa.",
      "Escribir una bitácora técnica de 5-10 líneas en inglés de lo aprendido en el día.",
      "Usar IA para revisar la naturalidad y gramática de los logs escritos.",
      "Lograr respuestas fluidas de arquitectura con pausas internas inferiores a 3 segundos."
    ]
  },
  {
    id: "eng-3",
    num: "5‑6",
    objective: "Soportar y superar entrevistas y filtros técnicos de nearshoring internacional.",
    practica: "Roleplays interactivos con Simulador por IA y simulacros SmallTalk2Me.",
    recursos: [
      { name: "FreeMockInterview Simulator", url: "https://www.freemockinterview.com/" },
      { name: "SmallTalk2Me Speech Evaluator", url: "https://smalltalk2me.com/" }
    ],
    checks: [
      "Ejecutar simulacros interactivos de entrevistas en inglés de 15 minutos en FreeMockInterview.",
      "Integrar el modo de voz de ChatGPT actuando como reclutador técnico estricto de AWS.",
      "Obtener la acreditación y validación del nivel C1 mediante la prueba oficial SmallTalk2Me.",
      "Añadir la credencial digital de habla y vocabulario de nivel C1 al CV y LinkedIn público."
    ]
  },
  {
    id: "eng-4",
    num: "7‑9",
    objective: "Afianzar la comunicación fluida en dinámicas de equipo ágiles (standups, incidentes).",
    practica: "Simulaciones orales de reuniones de ingeniería y post-mortem summaries.",
    recursos: [
      { name: "English for developers (Dev.to)", url: "https://dev.to/speak_techenglish_9e32fa/10-english-resources-that-are-actually-built-for-developers-2026-4d2g" }
    ],
    checks: [
      "Practicar monólogos diarios de standup (5 minutos) en inglés explaining qué hiciste ayer y qué harás hoy.",
      "Simular la redacción oral de resúmenes de incidentes ('post-mortem') ante caídas ficticias de servicios.",
      "Adoptar frases nativas habituales en dinámicas de desarrollo de software ágil (Agile English).",
      "Registrar y clasificar 20+ tecnicismos y expresiones de coordinación técnica semanal."
    ]
  },
  {
    id: "eng-5",
    num: "10‑12",
    objective: "Preparar y dominar de forma integral procesos de selección internacionales de alta remuneración.",
    practica: "Simulaciones mock completas y respuestas conductuales con el método STAR.",
    recursos: [
      { name: "STAR Interview Prep Guides", url: "https://www.careercup.com/" }
    ],
    checks: [
      "Realizar un mock completo semanal: 30 min de preguntas técnicas y 15 min de preguntas conductuales.",
      "Perfeccionar las respuestas del portafolio structured en base a la metodología STAR en inglés.",
      "Simular escenarios hostiles en procesos de entrevistas para entrenar la respuesta ágil bajo presión.",
      "Garantizar el dominio de explicaciones orales fluidas y terminología sobre AWS, Kubernetes y FinOps."
    ]
  }
];

// App Engine State
let state = {
  techChecks: {},
  englishChecks: {},
  monthStatus: {},
  vocabulary: [
    { en: "Three-way handshake", es: "Apretón de manos de tres vías (sincronización de conexión TCP)", level: "entiendo" },
    { en: "Least Privilege", es: "Mínimo privilegio (principio de seguridad)", level: "activo" },
    { en: "Drift", es: "Desviación (diferencia entre la infraestructura real y el código de IaC)", level: "no-se" }
  ],
  projectsSTAR: {
    "project-1": { s: "", t: "", a: "", r: "", repo: "", notes: "" },
    "project-2": { s: "", t: "", a: "", r: "", repo: "", notes: "" },
    "project-3": { s: "", t: "", a: "", r: "", repo: "", notes: "" }
  },
  dailyHabits: {
    lunes: false,
    martes: false,
    miercoles: false,
    jueves: false,
    viernes: false,
    sabado: false,
    domingo: false
  },
  currentMonthIdx: 0,
  currentEngIdx: 0,
  resourceNotes: {}
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage();
  renderApp();
  setupEventListeners();
  updateProgressBars();
  
  // Slide to initial positions
  slideTechStepperTo(state.currentMonthIdx);
  slideEngStepperTo(state.currentEngIdx);
});

// Load state from LocalStorage
function loadFromLocalStorage() {
  const savedState = localStorage.getItem("cloud_roadmap_state");
  if (savedState) {
    try {
      state = { ...state, ...JSON.parse(savedState) };
      state.resourceNotes = state.resourceNotes || {};
    } catch (e) {
      console.error("Error al cargar localStorage state: ", e);
    }
  }
}

// Save state to LocalStorage
function saveToLocalStorage() {
  localStorage.setItem("cloud_roadmap_state", JSON.stringify(state));
}

// Render dynamic components
function renderApp() {
  renderTechnicalRoadmap();
  renderEnglishRoadmap();
  renderVocabulary();
  renderSTARProjectLogs();
  updatePromptTexts();
  updateDashboardOverview();
}

// Setup navigation and interface event listeners
function setupEventListeners() {
  // Sidebar tab navigation
  document.querySelectorAll(".menu-item button").forEach(button => {
    button.addEventListener("click", () => {
      const targetTab = button.getAttribute("data-tab");
      
      // Update sidebar active class
      document.querySelectorAll(".menu-item").forEach(item => item.classList.remove("active"));
      button.parentElement.classList.add("active");
      
      // Update visible tab pane
      document.querySelectorAll(".tab-pane").forEach(pane => pane.classList.remove("active"));
      document.getElementById(targetTab).classList.add("active");
      
      // If jumping to technical or english tabs, recalculate transitions to prevent layout bugs
      if (targetTab === "tech-tab") {
        slideTechStepperTo(state.currentMonthIdx);
      } else if (targetTab === "english-tab") {
        slideEngStepperTo(state.currentEngIdx);
      }
    });
  });

  // Technical phase navigation filtering (now maps to jumps on Stepper slider)
  document.querySelectorAll(".phase-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".phase-btn").forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      
      const phaseNum = button.getAttribute("data-phase");
      let targetIdx = 0;
      if (phaseNum === "1") targetIdx = 0; // Mes 1
      else if (phaseNum === "2") targetIdx = 4; // Mes 5
      else if (phaseNum === "3") targetIdx = 8; // Mes 9
      
      state.currentMonthIdx = targetIdx;
      saveToLocalStorage();
      slideTechStepperTo(targetIdx);
    });
  });

  // Timeline Stepper arrows listener (Technical)
  const prevBtn = document.getElementById("stepper-prev-btn");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (state.currentMonthIdx > 0) {
        state.currentMonthIdx--;
        saveToLocalStorage();
        slideTechStepperTo(state.currentMonthIdx);
      }
    });
  }

  const nextBtn = document.getElementById("stepper-next-btn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (state.currentMonthIdx < techRoadmap.length - 1) {
        state.currentMonthIdx++;
        saveToLocalStorage();
        slideTechStepperTo(state.currentMonthIdx);
      }
    });
  }

  // Stepper bubbles nodes clicks (Technical)
  document.querySelectorAll(".stepper-bubble-node[data-step]").forEach(node => {
    node.addEventListener("click", () => {
      const idx = parseInt(node.getAttribute("data-step"));
      state.currentMonthIdx = idx;
      saveToLocalStorage();
      slideTechStepperTo(idx);
    });
  });

  // Timeline Stepper arrows listener (English)
  const engPrevBtn = document.getElementById("eng-stepper-prev-btn");
  if (engPrevBtn) {
    engPrevBtn.addEventListener("click", () => {
      if (state.currentEngIdx > 0) {
        state.currentEngIdx--;
        saveToLocalStorage();
        slideEngStepperTo(state.currentEngIdx);
      }
    });
  }

  const engNextBtn = document.getElementById("eng-stepper-next-btn");
  if (engNextBtn) {
    engNextBtn.addEventListener("click", () => {
      if (state.currentEngIdx < englishRoadmap.length - 1) {
        state.currentEngIdx++;
        saveToLocalStorage();
        slideEngStepperTo(state.currentEngIdx);
      }
    });
  }

  // Stepper bubbles nodes clicks (English)
  document.querySelectorAll(".stepper-bubble-node[data-eng-step]").forEach(node => {
    node.addEventListener("click", () => {
      const idx = parseInt(node.getAttribute("data-eng-step"));
      state.currentEngIdx = idx;
      saveToLocalStorage();
      slideEngStepperTo(idx);
    });
  });

  // Dashboard jump "Siguiente Hito" link connection
  const jumpHitoBtn = document.getElementById("dash-next-milestone");
  if (jumpHitoBtn) {
    jumpHitoBtn.style.cursor = "pointer";
    jumpHitoBtn.addEventListener("click", () => {
      // Find first uncompleted technical month index
      let targetIdx = 0;
      for (let i = 0; i < techRoadmap.length; i++) {
        const status = state.monthStatus[techRoadmap[i].id] || "pending";
        if (status !== "completed") {
          targetIdx = i;
          break;
        }
      }
      
      // Update state and active tabs
      state.currentMonthIdx = targetIdx;
      saveToLocalStorage();
      
      // Click sidebar roadmap button
      const techTabBtn = document.querySelector('button[data-tab="tech-tab"]');
      if (techTabBtn) techTabBtn.click();
    });
  }

  // Prompt personalization variables
  const promptSocraticTopic = document.getElementById("prompt-socratic-topic");
  if (promptSocraticTopic) {
    promptSocraticTopic.addEventListener("change", updatePromptTexts);
  }

  const promptRecruiterRole = document.getElementById("prompt-recruiter-role");
  if (promptRecruiterRole) {
    promptRecruiterRole.addEventListener("change", updatePromptTexts);
  }

  // Socratic Prompt Copy button
  const copySocraticBtn = document.getElementById("copy-socratic-btn");
  if (copySocraticBtn) {
    copySocraticBtn.addEventListener("click", () => {
      const text = document.getElementById("prompt-socratic-text").textContent;
      navigator.clipboard.writeText(text).then(() => {
        const originalText = copySocraticBtn.innerHTML;
        copySocraticBtn.innerHTML = '<i class="fas fa-check"></i> ¡Copiado!';
        setTimeout(() => {
          copySocraticBtn.innerHTML = originalText;
        }, 2000);
      });
    });
  }

  // Recruiter Prompt Copy button
  const copyRecruiterBtn = document.getElementById("copy-recruiter-btn");
  if (copyRecruiterBtn) {
    copyRecruiterBtn.addEventListener("click", () => {
      const text = document.getElementById("prompt-recruiter-text").textContent;
      navigator.clipboard.writeText(text).then(() => {
        const originalText = copyRecruiterBtn.innerHTML;
        copyRecruiterBtn.innerHTML = '<i class="fas fa-check"></i> ¡Copiado!';
        setTimeout(() => {
          copyRecruiterBtn.innerHTML = originalText;
        }, 2000);
      });
    });
  }

  // Add vocabulary word listener
  const vocabForm = document.getElementById("vocab-add-form");
  if (vocabForm) {
    vocabForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const wordEn = document.getElementById("vocab-word-en").value.trim();
      const wordEs = document.getElementById("vocab-word-es").value.trim();
      const level = document.getElementById("vocab-level-select").value;
      
      if (wordEn && wordEs) {
        state.vocabulary.push({ en: wordEn, es: wordEs, level: level });
        saveToLocalStorage();
        renderVocabulary();
        updateDashboardOverview();
        updateProgressBars();
        vocabForm.reset();
      }
    });
  }

  // Vocabulary search filter
  const vocabSearch = document.getElementById("vocab-search");
  if (vocabSearch) {
    vocabSearch.addEventListener("input", renderVocabulary);
  }

  // Vocabulary badge filter selection
  document.querySelectorAll(".filter-badge-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-badge-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderVocabulary();
    });
  });

  // Project STAR log tab selection
  document.querySelectorAll(".project-log-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".project-log-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const projectId = btn.getAttribute("data-project");
      document.querySelectorAll(".project-pane").forEach(pane => pane.classList.remove("active"));
      document.getElementById(`pane-${projectId}`).classList.add("active");
    });
  });

  // Dashboard quick habit checkboxes listener
  document.querySelectorAll(".habit-checkbox").forEach(chk => {
    chk.addEventListener("change", () => {
      const day = chk.getAttribute("data-day");
      state.dailyHabits[day] = chk.checked;
      saveToLocalStorage();
      updateDashboardOverview();
      updateProgressBars();
    });
  });

  // Backup Import & Export handlers
  const exportBtn = document.getElementById("backup-export-btn");
  if (exportBtn) {
    exportBtn.addEventListener("click", exportUserData);
  }

  const importFile = document.getElementById("backup-import-file");
  if (importFile) {
    importFile.addEventListener("change", importUserData);
  }

  // Initialize Study Notes Drawer Event Listeners
  setupStudyDrawerListeners();
}

// Hardware accelerated Timeline Stepper translations (Technical)
function slideTechStepperTo(idx) {
  const track = document.getElementById("roadmap-months-timeline");
  if (!track) return;
  
  // Apply translation slide
  track.style.transform = `translate3d(-${idx * 8.3333}%, 0, 0)`;
  
  // Update linear stepper selector classes
  document.querySelectorAll(".stepper-bubble-node[data-step]").forEach(node => {
    const stepVal = parseInt(node.getAttribute("data-step"));
    node.classList.remove("active");
    if (stepVal === idx) {
      node.classList.add("active");
    }
  });

  // Update line progression fill
  const fill = document.getElementById("tech-stepper-fill");
  if (fill) {
    fill.style.width = `${(idx / 11) * 100}%`;
  }

  // Update control button disability
  const prevBtn = document.getElementById("stepper-prev-btn");
  if (prevBtn) prevBtn.disabled = idx === 0;

  const nextBtn = document.getElementById("stepper-next-btn");
  if (nextBtn) nextBtn.disabled = idx === techRoadmap.length - 1;

  // Update counter label
  const label = document.getElementById("stepper-current-label");
  if (label) label.innerText = idx + 1;
}

// Hardware accelerated Timeline Stepper translations (English)
function slideEngStepperTo(idx) {
  const track = document.getElementById("english-timeline-container");
  if (!track) return;
  
  // Apply translation slide
  track.style.transform = `translate3d(-${idx * 20}%, 0, 0)`;
  
  // Update linear stepper nodes
  document.querySelectorAll(".stepper-bubble-node[data-eng-step]").forEach(node => {
    const stepVal = parseInt(node.getAttribute("data-eng-step"));
    node.classList.remove("active");
    if (stepVal === idx) {
      node.classList.add("active");
    }
  });

  // Update line progression fill (English)
  const fill = document.getElementById("eng-stepper-fill");
  if (fill) {
    fill.style.width = `${(idx / 4) * 100}%`;
  }

  // Update English buttons
  const prevBtn = document.getElementById("eng-stepper-prev-btn");
  if (prevBtn) prevBtn.disabled = idx === 0;

  const nextBtn = document.getElementById("eng-stepper-next-btn");
  if (nextBtn) nextBtn.disabled = idx === englishRoadmap.length - 1;

  // Update English counter label
  const label = document.getElementById("eng-stepper-current-label");
  if (label) label.innerText = idx + 1;
}

// Calculate and update global UI progress bars
function updateProgressBars() {
  // 1. Tech Progress
  let totalTechTasks = 0;
  let completedTechTasks = 0;
  
  // Check completions of months and dynamically update stepper bubbles
  techRoadmap.forEach((m, mIndex) => {
    let totalMonthTasks = 0;
    let completedMonthTasks = 0;
    
    m.tasks.forEach((t, index) => {
      totalTechTasks++;
      totalMonthTasks++;
      if (state.techChecks[`${m.id}-task-${index}`]) {
        completedTechTasks++;
        completedMonthTasks++;
      }
    });

    // Check dynamic bubble gamification: mark node completed if 100% of month checks done
    const node = document.querySelector(`.stepper-bubble-node[data-step="${mIndex}"]`);
    if (node) {
      if (completedMonthTasks === totalMonthTasks && totalMonthTasks > 0) {
        node.classList.add("completed");
      } else {
        node.classList.remove("completed");
      }
    }
  });
  
  const techPercent = totalTechTasks > 0 ? Math.round((completedTechTasks / totalTechTasks) * 100) : 0;
  
  const techPercentElement = document.getElementById("dash-tech-percent");
  const techBarElement = document.getElementById("dash-tech-bar");
  const headerTechPercent = document.getElementById("header-tech-percent");
  
  if (techPercentElement) techPercentElement.innerText = `${techPercent}%`;
  if (techBarElement) techBarElement.style.width = `${techPercent}%`;
  if (headerTechPercent) headerTechPercent.innerText = `${techPercent}%`;

  // 2. English Progress
  let totalEngTasks = 0;
  let completedEngTasks = 0;
  
  englishRoadmap.forEach((m, mIndex) => {
    let totalMonthChecks = 0;
    let completedMonthChecks = 0;
    
    m.checks.forEach((c, index) => {
      totalEngTasks++;
      totalMonthChecks++;
      if (state.englishChecks[`${m.id}-check-${index}`]) {
        completedEngTasks++;
        completedMonthChecks++;
      }
    });

    const node = document.querySelector(`.stepper-bubble-node[data-eng-step="${mIndex}"]`);
    if (node) {
      if (completedMonthChecks === totalMonthChecks && totalMonthChecks > 0) {
        node.classList.add("completed");
      } else {
        node.classList.remove("completed");
      }
    }
  });
  
  const engPercent = totalEngTasks > 0 ? Math.round((completedEngTasks / totalEngTasks) * 100) : 0;
  
  const engPercentElement = document.getElementById("dash-eng-percent");
  const engBarElement = document.getElementById("dash-eng-bar");
  const headerEngPercent = document.getElementById("header-eng-percent");
  
  if (engPercentElement) engPercentElement.innerText = `${engPercent}%`;
  if (engBarElement) engBarElement.style.width = `${engPercent}%`;
  if (headerEngPercent) headerEngPercent.innerText = `${engPercent}%`;
}

// Update dashboard summary indicators
function updateDashboardOverview() {
  // Update habits count
  let checkedHabitsCount = 0;
  Object.keys(state.dailyHabits).forEach(day => {
    const chk = document.querySelector(`.habit-checkbox[data-day="${day}"]`);
    if (chk) {
      chk.checked = state.dailyHabits[day];
    }
    if (state.dailyHabits[day]) {
      checkedHabitsCount++;
    }
  });

  const habitsCount = document.getElementById("dash-habits-count");
  const habitsBar = document.getElementById("dash-habits-bar");
  if (habitsCount) habitsCount.innerText = `${checkedHabitsCount}/7`;
  if (habitsBar) habitsBar.style.width = `${Math.round((checkedHabitsCount / 7) * 100)}%`;

  // Render recent activity or dynamic data in dashboard cards
  const nextMilestone = document.getElementById("dash-next-milestone");
  if (nextMilestone) {
    let nextMonth = "Mes 1: Bases de Redes y Linux";
    for (let i = 0; i < techRoadmap.length; i++) {
      const m = techRoadmap[i];
      const status = state.monthStatus[m.id] || "pending";
      if (status !== "completed") {
        nextMonth = `Mes ${m.num}: ${m.title}`;
        break;
      }
    }
    nextMilestone.innerText = nextMonth;
  }

  // Update vocab dashboard badge
  const vocabCountBadge = document.getElementById("dash-vocab-count");
  if (vocabCountBadge) {
    vocabCountBadge.innerText = `${state.vocabulary.length} palabras`;
  }
}

// Render the 12-month technical roadmap slider
function renderTechnicalRoadmap() {
  const container = document.getElementById("roadmap-months-timeline");
  if (!container) return;
  
  container.innerHTML = "";
  
  techRoadmap.forEach((m, mIndex) => {
    const status = state.monthStatus[m.id] || "pending";
    
    const block = document.createElement("div");
    block.className = `month-block`;
    block.id = `block-${m.id}`;
    
    // Construct resource tags
    let resourcesHtml = "";
    m.recursos.forEach((r, rIndex) => {
      const resId = `${m.id}-res-${rIndex}`;
      const noteData = state.resourceNotes[resId];
      const hasNotesClass = noteData && (noteData.notes || noteData.image) ? "has-notes" : "";
      
      resourcesHtml += `
        <div class="resource-card">
          <div class="resource-details">
            <span class="resource-title">${r.name}</span>
            <span class="resource-type">Recurso Oficial</span>
          </div>
          <div class="resource-actions-row">
            <button class="resource-notes-btn ${hasNotesClass}" data-res-id="${resId}" data-res-title="${r.name}" data-res-meta="Mes ${m.num} - ${m.title}" title="Tomar apuntes de estudio">
              <i class="fas fa-book-open"></i>
            </button>
            <a href="${r.url}" target="_blank" class="resource-link-btn" title="Ir al recurso">
              <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </div>
      `;
    });
    
    // Construct task checklist tags
    let tasksHtml = "";
    m.tasks.forEach((t, tIndex) => {
      const isChecked = state.techChecks[`${m.id}-task-${tIndex}`] ? "checked" : "";
      const isInputChecked = state.techChecks[`${m.id}-task-${tIndex}`] ? "checked" : "";
      
      tasksHtml += `
        <label class="task-checkbox-label ${isChecked}" data-month="${m.id}" data-task-idx="${tIndex}">
          <input type="checkbox" class="task-checkbox tech-task-chk" data-month="${m.id}" data-task-idx="${tIndex}" ${isInputChecked}>
          <span class="task-text">${t}</span>
        </label>
      `;
    });
    
    block.innerHTML = `
      <div class="month-card">
        <div class="month-header">
          <div class="month-title-area">
            <span class="month-phase-badge">${m.phase}</span>
            <h2><span>Mes ${m.num}</span> ${m.title}</h2>
          </div>
          
          <div class="month-status-selector">
            <span class="month-status-label">Estado:</span>
            <select class="status-dropdown month-status-select" data-month="${m.id}">
              <option value="pending" ${status === 'pending' ? 'selected' : ''}>Pendiente</option>
              <option value="progress" ${status === 'progress' ? 'selected' : ''}>En Progreso</option>
              <option value="completed" ${status === 'completed' ? 'selected' : ''}>Completado</option>
            </select>
          </div>
        </div>
        
        <div class="month-grid">
          <div class="month-core-plan">
            <h3><i class="fas fa-bullseye"></i> Objetivos del Mes</h3>
            <div class="objective-box">
              <p>${m.objective}</p>
            </div>
            
            <h3><i class="fas fa-tasks"></i> Plan de Choque y Tareas Técnicas</h3>
            <div class="month-tasks-checklist">
              ${tasksHtml}
            </div>
          </div>
          
          <div class="month-sidebar">
            <h3><i class="fas fa-book-reader"></i> Recursos Sugeridos</h3>
            <div class="resource-list">
              ${resourcesHtml}
            </div>
            
            <div class="project-hightlight-card">
              <h4>Hito / Proyecto Práctico</h4>
              <p>${m.proyecto}</p>
            </div>
          </div>
        </div>
      </div>
    `;
    
    container.appendChild(block);
  });
  
  // Attach Event listeners after render
  document.querySelectorAll(".tech-task-chk").forEach(chk => {
    chk.addEventListener("change", (e) => {
      const monthId = chk.getAttribute("data-month");
      const idx = chk.getAttribute("data-task-idx");
      const label = chk.closest(".task-checkbox-label");
      
      state.techChecks[`${monthId}-task-${idx}`] = chk.checked;
      
      if (chk.checked) {
        label.classList.add("checked");
      } else {
        label.classList.remove("checked");
      }
      
      saveToLocalStorage();
      updateProgressBars();
    });
  });
  
  document.querySelectorAll(".month-status-select").forEach(sel => {
    sel.addEventListener("change", (e) => {
      const monthId = sel.getAttribute("data-month");
      state.monthStatus[monthId] = sel.value;
      saveToLocalStorage();
      updateDashboardOverview();
      updateProgressBars();
    });
  });

  // Attach Event listeners for resource notes
  document.querySelectorAll(".resource-notes-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const resId = btn.getAttribute("data-res-id");
      const title = btn.getAttribute("data-res-title");
      const meta = btn.getAttribute("data-res-meta");
      openStudyDrawer(resId, title, meta);
    });
  });
}

// Render English parallel program horizontal track
function renderEnglishRoadmap() {
  const container = document.getElementById("english-timeline-container");
  if (!container) return;
  
  container.innerHTML = "";
  
  englishRoadmap.forEach((m, mIndex) => {
    let resourcesHtml = "";
    m.recursos.forEach((r, rIndex) => {
      const resId = `${m.id}-res-${rIndex}`;
      const noteData = state.resourceNotes[resId];
      const hasNotesClass = noteData && (noteData.notes || noteData.image) ? "has-notes" : "";
      
      resourcesHtml += `
        <div class="resource-card">
          <div class="resource-details">
            <span class="resource-title">${r.name}</span>
            <span class="resource-type">Inmersión</span>
          </div>
          <div class="resource-actions-row">
            <button class="resource-notes-btn ${hasNotesClass}" data-res-id="${resId}" data-res-title="${r.name}" data-res-meta="Inglés - Módulo ${m.num}" title="Tomar apuntes de estudio">
              <i class="fas fa-book-open"></i>
            </button>
            <a href="${r.url}" target="_blank" class="resource-link-btn" title="Ir al recurso">
              <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </div>
      `;
    });
    
    let checksHtml = "";
    m.checks.forEach((c, cIndex) => {
      const isChecked = state.englishChecks[`${m.id}-check-${cIndex}`] ? "checked" : "";
      const isInputChecked = state.englishChecks[`${m.id}-check-${cIndex}`] ? "checked" : "";
      
      checksHtml += `
        <label class="task-checkbox-label ${isChecked}" data-month="${m.id}" data-check-idx="${cIndex}">
          <input type="checkbox" class="task-checkbox english-task-chk" data-month="${m.id}" data-check-idx="${cIndex}" ${isInputChecked}>
          <span class="task-text">${c}</span>
        </label>
      `;
    });
    
    const card = document.createElement("div");
    card.className = "month-block";
    card.innerHTML = `
      <div class="month-card" style="margin: 0.1rem; border-color: rgba(59, 130, 246, 0.15);">
        <div class="month-header">
          <div class="month-title-area">
            <span class="month-phase-badge">Programa de Inglés Técnico</span>
            <h2><span>Meses ${m.num}</span> ${m.objective}</h2>
          </div>
        </div>
        
        <div class="month-grid">
          <div class="month-core-plan">
            <h3><i class="fas fa-microphone-alt"></i> Enfoque Práctico</h3>
            <div class="objective-box" style="border-left-color: var(--accent-blue); background: rgba(59, 130, 246, 0.01)">
              <p>${m.practica}</p>
            </div>
            
            <h3><i class="fas fa-check-double"></i> Acciones Clave y Hábitos</h3>
            <div class="month-tasks-checklist">
              ${checksHtml}
            </div>
          </div>
          
          <div class="month-sidebar">
            <h3><i class="fas fa-graduation-cap"></i> Recursos del Módulo</h3>
            <div class="resource-list">
              ${resourcesHtml}
            </div>
          </div>
        </div>
      </div>
    `;
    
    container.appendChild(card);
  });
  
  // Attach listeners
  document.querySelectorAll(".english-task-chk").forEach(chk => {
    chk.addEventListener("change", (e) => {
      const monthId = chk.getAttribute("data-month");
      const idx = chk.getAttribute("data-check-idx");
      const label = chk.closest(".task-checkbox-label");
      
      state.englishChecks[`${monthId}-check-${idx}`] = chk.checked;
      
      if (chk.checked) {
        label.classList.add("checked");
      } else {
        label.classList.remove("checked");
      }
      
      saveToLocalStorage();
      updateProgressBars();
    });
  });

  // Attach Event listeners for immersive resource notes
  document.querySelectorAll(".english-tab .resource-notes-btn, #english-tab .resource-notes-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const resId = btn.getAttribute("data-res-id");
      const title = btn.getAttribute("data-res-title");
      const meta = btn.getAttribute("data-res-meta");
      openStudyDrawer(resId, title, meta);
    });
  });
}

// Generate customizable prompt strings
function updatePromptTexts() {
  const socraticTopicSelect = document.getElementById("prompt-socratic-topic");
  const socraticTopic = socraticTopicSelect ? socraticTopicSelect.value : "redes de computadores y Linux";
  
  const socraticPrompt = `Asume el rol de un profesor socrático de sistemas operativos y ${socraticTopic}. Mi objetivo es comprender la teoría y la práctica profunda de por mí mismo. Bajo ninguna circunstancia me proporciones explicaciones directas, resúmenes teóricos completos o bloques de código resueltos. En su lugar, formúlame una única pregunta conceptual y progresiva a la vez para evaluar mi lógica. Si mi respuesta es correcta, avanza al siguiente nivel de complejidad. Si cometo un error o muestro confusión, no me des la solución; plantéame una pregunta guía o un escenario hipotético simplificado que me permita identificar mi propio error. Pregúntame cómo me siento de seguro en mi respuesta antes de validar mi razonamiento.`;
  
  const socraticTextDiv = document.getElementById("prompt-socratic-text");
  if (socraticTextDiv) {
    socraticTextDiv.textContent = socraticPrompt;
  }

  const recruiterRoleSelect = document.getElementById("prompt-recruiter-role");
  const recruiterRole = recruiterRoleSelect ? recruiterRoleSelect.value : "Cloud Infrastructure Engineer";
  
  const recruiterPrompt = `I want you to act as a strict and highly experienced technology recruiter conducting a job interview for a ${recruiterRole} role in English. We will converse entirely using voice. Ask me one relevant, domain-specific technical question or situational behavioral question at a time. Do not generate long paragraphs. If my grammar is incorrect, if I use inappropriate professional vocabulary, or if my pronunciation of a technical term is wrong, interrupt me gently, explain the error, suggest the correct professional phrasing, and have me repeat it before moving to the next question. Let's start the simulation now.`;
  
  const recruiterTextDiv = document.getElementById("prompt-recruiter-text");
  if (recruiterTextDiv) {
    recruiterTextDiv.textContent = recruiterPrompt;
  }
}

// Render dynamic vocabulary elements
function renderVocabulary() {
  const container = document.getElementById("vocab-cards-list");
  if (!container) return;
  
  container.innerHTML = "";
  
  const searchVal = document.getElementById("vocab-search") ? document.getElementById("vocab-search").value.toLowerCase() : "";
  
  // Find selected filter
  let activeFilter = "all";
  const activeBtn = document.querySelector(".filter-badge-btn.active");
  if (activeBtn) {
    activeFilter = activeBtn.getAttribute("data-filter");
  }
  
  const filteredVocab = state.vocabulary.filter(item => {
    const matchesSearch = item.en.toLowerCase().includes(searchVal) || item.es.toLowerCase().includes(searchVal);
    const matchesFilter = activeFilter === "all" || item.level === activeFilter;
    return matchesSearch && matchesFilter;
  });
  
  if (filteredVocab.length === 0) {
    container.innerHTML = `
      <div style="grid-column: span 2; text-align: center; color: var(--text-muted); padding: 3rem 0;">
        <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 1rem; color: var(--bg-tertiary);"></i>
        <p>No se encontraron términos para esta búsqueda.</p>
      </div>
    `;
    return;
  }
  
  filteredVocab.forEach((item, index) => {
    // Find absolute index in state.vocabulary
    const absIdx = state.vocabulary.findIndex(v => v.en === item.en && v.es === item.es);
    
    let levelClass = "";
    let levelLabel = "";
    if (item.level === "no-se") { levelClass = "level-no-se"; levelLabel = "No la sé"; }
    else if (item.level === "entiendo") { levelClass = "level-entiendo"; levelLabel = "Entiendo"; }
    else if (item.level === "activo") { levelClass = "level-activo"; levelLabel = "Uso Activo"; }
    
    const card = document.createElement("div");
    card.className = `vocab-card-item ${levelClass}`;
    card.innerHTML = `
      <div class="vocab-card-header">
        <span class="vocab-word-en">${item.en}</span>
        <button class="vocab-delete-btn" data-index="${absIdx}" title="Eliminar"><i class="fas fa-trash"></i></button>
      </div>
      <span class="vocab-word-es">${item.es}</span>
      <div class="vocab-card-footer">
        <span class="vocab-level-indicator">${levelLabel}</span>
      </div>
    `;
    
    container.appendChild(card);
  });
  
  // Attach delete handlers
  document.querySelectorAll(".vocab-delete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-index"));
      state.vocabulary.splice(idx, 1);
      saveToLocalStorage();
      renderVocabulary();
      updateDashboardOverview();
      updateProgressBars();
    });
  });
}

// Render dynamic forms and content for STAR projects binder
function renderSTARProjectLogs() {
  const container = document.getElementById("star-panes-container");
  if (!container) return;
  
  container.innerHTML = "";
  
  const projects = [
    { id: "project-1", name: "Proyecto 1: Arquitectura de Red Segura e IaC", law: "Principio de Mínimo Privilegio & AWS Backend State" },
    { id: "project-2", name: "Proyecto 2: GitOps & CI/CD Pipeline en EKS", law: "Reconciliación Declarativa con ArgoCD & TLS" },
    { id: "project-3", name: "Proyecto 3: Auditoría y Cumplimiento Serverless", law: "Integrado con Ley Ciberseguridad 21.663 Chile" }
  ];
  
  projects.forEach((proj, idx) => {
    const data = state.projectsSTAR[proj.id] || { s: "", t: "", a: "", r: "", repo: "", notes: "" };
    const isActive = idx === 0 ? "active" : "";
    
    const pane = document.createElement("div");
    pane.className = `project-pane ${isActive}`;
    pane.id = `pane-${proj.id}`;
    
    pane.innerHTML = `
      <div class="project-meta-top">
        <h3>${proj.name}</h3>
        <span class="project-law-badge"><i class="fas fa-shield-alt"></i> ${proj.law}</span>
      </div>
      
      <div class="project-star-editor">
        <div class="star-inputs">
          <div class="star-input-group">
            <label>Link del Repositorio Git <span>(GitHub/GitLab)</span></label>
            <input type="text" class="star-editor-input" data-project="${proj.id}" data-field="repo" value="${data.repo}" placeholder="https://github.com/tu-usuario/proyecto">
          </div>
          
          <div class="star-input-group">
            <label>Situación (S) <span>¿Cuál era el problem o requerimiento?</span></label>
            <textarea class="star-editor-input" data-project="${proj.id}" data-field="s" placeholder="Describe el contexto, por ejemplo: Necesidad de automatizar el despliegue de microservicios y cumplir con Ley 21.663...">${data.s}</textarea>
          </div>
          
          <div class="star-input-group">
            <label>Tarea (T) <span>¿Cuál era tu responsabilidad u objetivo?</span></label>
            <textarea class="star-editor-input" data-project="${proj.id}" data-field="t" placeholder="Describe tu objetivo: Diseñar e implementar una red virtual aislada de alta seguridad...">${data.t}</textarea>
          </div>
          
          <div class="star-input-group">
            <label>Acción (A) <span>¿Qué hiciste para resolverlo paso a paso?</span></label>
            <textarea class="star-editor-input" data-project="${proj.id}" data-field="a" placeholder="Pasos que tomaste: Aprovisioné subredes privadas mediante Terraform, integré GitHub Actions y ArgoCD...">${data.a}</textarea>
          </div>
          
          <div class="star-input-group">
            <label>Resultado (R) <span>¿Qué se logró y qué métricas se obtuvieron?</span></label>
            <textarea class="star-editor-input" data-project="${proj.id}" data-field="r" placeholder="Impacto real: Aprovisionamiento manual reducido a cero, alertas de brechas de seguridad despachadas en 5 minutos...">${data.r}</textarea>
          </div>
        </div>
        
        <div class="star-preview-pane">
          <h4><i class="fas fa-clipboard-check"></i> Ficha STAR de Entrevistas</h4>
          <div class="preview-star-container" id="preview-container-${proj.id}">
            <!-- Rendered dynamically -->
          </div>
        </div>
      </div>
    `;
    
    container.appendChild(pane);
    updateSTARPreview(proj.id);
  });
  
  // Reattach events to inputs inside this dynamic tab
  document.querySelectorAll(".star-editor-input").forEach(input => {
    input.addEventListener("input", (e) => {
      const projectId = input.getAttribute("data-project");
      const field = input.getAttribute("data-field");
      
      state.projectsSTAR[projectId][field] = input.value;
      saveToLocalStorage();
      updateSTARPreview(projectId);
    });
  });
}

// Update the side-by-side STAR preview pane content
function updateSTARPreview(projectId) {
  const previewDiv = document.getElementById(`preview-container-${projectId}`);
  if (!previewDiv) return;
  
  const data = state.projectsSTAR[projectId];
  
  if (!data || (!data.s && !data.t && !data.a && !data.r && !data.repo)) {
    previewDiv.innerHTML = `
      <div class="preview-star-empty">
        <i class="fas fa-keyboard"></i>
        <p>Escribe en los campos de la izquierda para generar automáticamente la ficha de tu entrevista bajo la metodología STAR.</p>
      </div>
    `;
    return;
  }
  
  previewDiv.innerHTML = `
    ${data.repo ? `
      <div class="preview-star-section" style="margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px dashed var(--glass-border);">
        <strong><i class="fab fa-github"></i> REPOSITORIO DEL PROYECTO</strong>
        <a href="${data.repo}" target="_blank" style="color: var(--accent-cyan); text-decoration: none; word-break: break-all; font-weight: 500;">
          ${data.repo} <i class="fas fa-external-link-alt" style="font-size: 0.75rem;"></i>
        </a>
      </div>
    ` : ""}
    
    <div class="preview-star-section">
      <strong>SITUACIÓN (Situation)</strong>
      <p>${data.s || '<span style="font-style: italic; color: var(--text-muted);">Sin especificar...</span>'}</p>
    </div>
    
    <div class="preview-star-section">
      <strong>TAREA (Task)</strong>
      <p>${data.t || '<span style="font-style: italic; color: var(--text-muted);">Sin especificar...</span>'}</p>
    </div>
    
    <div class="preview-star-section">
      <strong>ACCIÓN (Action)</strong>
      <p>${data.a || '<span style="font-style: italic; color: var(--text-muted);">Sin especificar...</span>'}</p>
    </div>
    
    <div class="preview-star-section">
      <strong>RESULTADO (Result)</strong>
      <p>${data.r || '<span style="font-style: italic; color: var(--text-muted);">Sin especificar...</span>'}</p>
    </div>
  `;
}

// Export user state to JSON file download
function exportUserData() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
  const downloadAnchor = document.createElement("a");
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `cloud_roadmap_progress_${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// Import user state from JSON file upload
function importUserData(e) {
  const fileReader = new FileReader();
  fileReader.onload = function(event) {
    try {
      const importedState = JSON.parse(event.target.result);
      if (importedState.techChecks && importedState.englishChecks && importedState.vocabulary) {
        state = { ...state, ...importedState };
        saveToLocalStorage();
        renderApp();
        updateProgressBars();
        
        // Sync sliders to imported state
        slideTechStepperTo(state.currentMonthIdx);
        slideEngStepperTo(state.currentEngIdx);
        
        alert("¡Progreso importado con éxito!");
      } else {
        alert("El archivo no cuenta con el formato de respaldo correcto.");
      }
    } catch (err) {
      alert("Error al procesar el archivo JSON de respaldo.");
    }
  };
  if (e.target.files[0]) {
    fileReader.readAsText(e.target.files[0]);
  }
}

// Study Drawer active resource index and control functions
let activeResId = null;

// Open Study Drawer and load notes / image Base64
function openStudyDrawer(resId, title, meta) {
  activeResId = resId;
  
  // Set UI elements
  document.getElementById("drawer-resource-title").innerText = title;
  document.getElementById("drawer-resource-meta").innerText = meta;
  
  // Load data or reset
  const noteData = state.resourceNotes[resId] || { notes: "", image: "", notebookLM: "" };
  document.getElementById("drawer-notes-text").value = noteData.notes || "";
  document.getElementById("drawer-notebook-link").value = noteData.notebookLM || "";
  
  // Render Image Preview
  updateImagePreviewInDrawer(noteData.image || "");
  
  // Slide drawer open
  document.getElementById("study-drawer").classList.add("open");
}

// Close Study Drawer
function closeStudyDrawer() {
  activeResId = null;
  document.getElementById("study-drawer").classList.remove("open");
}

// Update the drawer image previsualizer element
function updateImagePreviewInDrawer(imageUrl) {
  const container = document.getElementById("drawer-image-preview-container");
  if (!container) return;
  
  if (imageUrl) {
    container.innerHTML = `
      <img src="${imageUrl}" class="drawer-preview-img" alt="Captura Técnica de Apunte">
      <button class="drawer-image-delete-btn" id="drawer-img-delete-btn" title="Eliminar captura"><i class="fas fa-trash-alt"></i></button>
    `;
    container.classList.add("has-image");
    
    // Attach listener for delete button inside preview container
    document.getElementById("drawer-img-delete-btn").addEventListener("click", () => {
      if (activeResId && state.resourceNotes[activeResId]) {
        state.resourceNotes[activeResId].image = "";
        saveToLocalStorage();
        updateImagePreviewInDrawer("");
        
        // Sync indicator class on main roadmap tab resources cards
        const btn = document.querySelector(`.resource-notes-btn[data-res-id="${activeResId}"]`);
        if (btn) {
          const notesText = document.getElementById("drawer-notes-text").value.trim();
          if (!notesText) {
            btn.classList.remove("has-notes");
          }
        }
      }
    });
  } else {
    container.innerHTML = "";
    container.classList.remove("has-image");
  }
}

// Attach listeners for text changes, image select, copy to clipboard, close drawer
function setupStudyDrawerListeners() {
  const closeBtn = document.getElementById("drawer-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeStudyDrawer);
  }
  
  // Close drawer when clicking outside it (optional helper)
  document.addEventListener("click", (e) => {
    const drawer = document.getElementById("study-drawer");
    // If drawer is open and click was outside drawer AND not on a note button
    if (drawer && drawer.classList.contains("open") && !drawer.contains(e.target) && !e.target.closest(".resource-notes-btn")) {
      closeStudyDrawer();
    }
  });

  // Notes autograding listener
  const notesTextarea = document.getElementById("drawer-notes-text");
  if (notesTextarea) {
    notesTextarea.addEventListener("input", () => {
      if (!activeResId) return;
      
      state.resourceNotes[activeResId] = state.resourceNotes[activeResId] || { notes: "", image: "", notebookLM: "" };
      state.resourceNotes[activeResId].notes = notesTextarea.value;
      saveToLocalStorage();
      
      // Update UI active badge class on resource list
      const btn = document.querySelector(`.resource-notes-btn[data-res-id="${activeResId}"]`);
      if (btn) {
        if (notesTextarea.value.trim() || state.resourceNotes[activeResId].image) {
          btn.classList.add("has-notes");
        } else {
          btn.classList.remove("has-notes");
        }
      }
    });
  }

  // NotebookLM link input autograding listener
  const notebookInput = document.getElementById("drawer-notebook-link");
  if (notebookInput) {
    notebookInput.addEventListener("input", () => {
      if (!activeResId) return;
      
      state.resourceNotes[activeResId] = state.resourceNotes[activeResId] || { notes: "", image: "", notebookLM: "" };
      state.resourceNotes[activeResId].notebookLM = notebookInput.value;
      saveToLocalStorage();
    });
  }

  // File loading dynamic canvas compressor to Base64
  const imgInput = document.getElementById("drawer-image-input");
  if (imgInput) {
    imgInput.addEventListener("change", (e) => {
      if (!activeResId) return;
      
      const file = e.target.files[0];
      if (file) {
        compressAndLoadImage(file, (base64Url) => {
          state.resourceNotes[activeResId] = state.resourceNotes[activeResId] || { notes: "", image: "", notebookLM: "" };
          state.resourceNotes[activeResId].image = base64Url;
          saveToLocalStorage();
          updateImagePreviewInDrawer(base64Url);
          
          // Update UI active badge class on resource list
          const btn = document.querySelector(`.resource-notes-btn[data-res-id="${activeResId}"]`);
          if (btn) {
            btn.classList.add("has-notes");
          }
          // Reset input file value
          imgInput.value = "";
        });
      }
    });
  }

  // NotebookLM Markdown copy button trigger
  const copyBtn = document.getElementById("drawer-copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      if (!activeResId) return;
      
      const title = document.getElementById("drawer-resource-title").innerText;
      const meta = document.getElementById("drawer-resource-meta").innerText;
      const notes = document.getElementById("drawer-notes-text").value;
      const notebookLM = document.getElementById("drawer-notebook-link").value;
      
      // Construct beautiful clean markdown compilation for NotebookLM notes ingestion
      let markdownText = `### Apuntes de Estudio: ${title}\n`;
      markdownText += `*Ubicación:* ${meta}\n`;
      if (notebookLM.trim()) {
        markdownText += `*Cuaderno de NotebookLM:* ${notebookLM}\n`;
      }
      markdownText += `\n---\n\n`;
      markdownText += notes.trim() ? notes : "*Sin apuntes de texto redactados aún.*";
      
      navigator.clipboard.writeText(markdownText).then(() => {
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> ¡Copiado con Éxito!';
        copyBtn.style.background = 'linear-gradient(135deg, var(--success), #34d399)';
        setTimeout(() => {
          copyBtn.innerHTML = originalText;
          copyBtn.style.background = '';
        }, 2000);
      });
    });
  }
}

// Canvas-based image pipeline compressor to prevent localStorage memory overflow
function compressAndLoadImage(file, callback) {
  const fileReader = new FileReader();
  fileReader.onload = function(event) {
    const img = new Image();
    img.onload = function() {
      // aux canvas element creation
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      
      // Calculate target scale (Max 800px width)
      const maxW = 800;
      let targetW = img.width;
      let targetH = img.height;
      
      if (img.width > maxW) {
        targetW = maxW;
        targetH = Math.round((img.height * maxW) / img.width);
      }
      
      canvas.width = targetW;
      canvas.height = targetH;
      
      // Draw and compress image
      ctx.drawImage(img, 0, 0, targetW, targetH);
      
      // Convert compressed content to jpeg Base64 string at 0.75 quality factor
      const compressedBase64 = canvas.toDataURL("image/jpeg", 0.75);
      callback(compressedBase64);
    };
    img.src = event.target.result;
  };
  fileReader.readAsDataURL(file);
}
