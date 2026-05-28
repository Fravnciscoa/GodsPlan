Calendario técnico 12 meses (Cloud AWS)
Vista general mes a mes
Idea: 10–15 h/semana técnicas, además del inglés que va aparte.

Mes	Objetivos técnicos	Proyecto / Hito	Recursos concretos
1	Bases sólidas de redes + Linux básico en terminal	Tomar y avanzar ~50 % de un curso largo de redes. Instalar Linux (VM o WSL) y usarlo a diario.	Curso “Computer Networking Fundamentals” de freeCodeCamp (YouTube, 12 h o versión 9 h) para OSI/TCP‑IP, DNS, routing, etc.
 Guía “Linux System Administration Guide 2026” (LinuxTeck) para comandos y conceptos base.
 Curso “Linux Full Course for Beginners / System Administration” en YouTube (Simplilearn u otro equivalente 2026).
2	Redes aplicadas + Linux administración	Terminar curso de redes. Configurar usuarios, permisos, servicios, logs.	Seguir el curso de networking hasta el final y hacer todos los labs.
 Completar secciones de usuarios, permisos, procesos, servicios y logs del curso Linux + guía LinuxTeck.
3	Docker + fundamentos web + AWS Cloud básico	Entender bien contenedores, imágenes y Docker Compose. Empezar a “hablar AWS”: EC2, S3, IAM, VPC, RDS.	Tutorial oficial “Get started” y “Docker 101 Tutorial” (Docker).
 Documentación “Introduction” de Docker para concepto de imágenes, capas y redes.
 Plan de aprendizaje gratuito “Cloud Practitioner – Digital Training” en AWS Training (módulos intro).
 Guía “Getting started with AWS – practical guide from a certified Cloud Practitioner” (artículo Dev.to).
4	AWS 3‑tier a mano (sin IaC)	Proyecto 1 – versión “manual”: VPC, subnets públicas/privadas, EC2, ALB, RDS, SGs.	Usar los labs y ejemplos de EC2, VPC, RDS y ELB de la ruta de Cloud Practitioner / documentación de servicios.
 Apoyarte en el artículo de Dev.to para una guía paso a paso.
5	Terraform + reproducir la infra 3‑tier	Proyecto 1 – versión Terraform: reproducir la arquitectura de Mes 4 con IaC.	Ruta “Get Started – AWS” de HashiCorp Terraform Tutorials (6 tutoriales creando y destruyendo infra en AWS).
 Documentación principal de Terraform y guía de lenguaje HCL.
 Consejos prácticos de r/Terraform: primero haz la infra a mano y luego tradúcela a Terraform.
6	CI/CD (GitHub Actions o GitLab CI) + hardening básico	Pipeline para build, test, imagen Docker y deploy a EC2/Auto Scaling. Ajustar seguridad (IAM mínimo, SGs).	Documentación oficial de GitHub Actions (workflows para build/test/deploy) + docs de AWS para despliegues automatizados (CodeDeploy/CLI). (Docs oficiales, sin curso específico). Combinar con tus repos de Proyecto 1 / 2.
7	Kubernetes fundamentals (K8s)	Entender pods, deployments, services, ingress, configmaps, secrets. Levantar un cluster local (Minikube o k3s).	“Kubernetes Basics” – tutorial oficial interactivo en kubernetes.io.
 “Kubernetes Crash Course for Absolute Beginners” (TechWorld with Nana, 1 h) para visión clara y práctica.
 Kube by Example o DevOpsPath para labs adicionales si quieres más práctica.
8	Proyecto 2 – Plataforma contenedorizada	Proyecto 2: microservicio + job background en ECS Fargate o EKS, integrados con CI/CD.	Para ECS/EKS, usar workshops y docs oficiales de AWS, apoyándote en lo aprendido de Docker y K8s. Para K8s, seguir módulos extra de Kubernetes Tutorials (config, secrets, ingress, storage).
9	Terraform intermedio + módulos reutilizables	Refactorizar Terraform con módulos (VPC, ALB, ASG, RDS, ECS/EKS). Remote state.	Extender la ruta de Terraform Tutorials a módulos y patrones de adopción; usar la sección de “Configuration Language” y “Style Guide” para buenas prácticas.
10	Observabilidad básica + logging/metrics	Integrar CloudWatch (logs, métricas, alarms) en proyectos. Crear dashboards simples.	Documentación de CloudWatch (metrics, logs, dashboards, alarms) y ejemplos de la guía “Cloud Cost Management & Trends” para entender qué observar (uso, CPU, storage, etc.).
11	Proyecto 3 – Entorno costo‑optimizado + FinOps básico	Diseñar entorno con auto scaling, budgets, etiquetado, scripts para destruir entornos no productivos.	Blogs de FinOps/optimización de costos: guía de Splunk y CloudKeeper con estrategias concretas (budgets, RI/SP, autoscaling, tagging).
 Reporte “State of FinOps” para entender buenas prácticas de tagging y ownership por equipo.
12	Preparación de certificación + refinamiento portafolio	Preparar AWS SAA (o CCP + SAA si lo consideras) y dejar repos, documentación y diagramas listos.	Página oficial de AWS “Certified Cloud Practitioner” y “Solutions Architect – Associate” para blueprint de examen y recursos oficiales.
 Repasar labs clave de AWS Training y de tus proyectos en GitHub.
Nota: cuando pongo “docs oficiales” sin enlace es porque la navegación está muy guiada desde las páginas principales ya citadas (AWS Training, Terraform Developer, Kubernetes Docs, Docker Docs).

Calendario de inglés 12 meses (paralelo, costo cero)
60–90 min/día, 6 días/sem. No lo dejes para “después”; va junto con lo técnico.

Mes	Objetivo inglés	Tipo de práctica	Recursos concretos
Mes	Objetivo inglés	Tipo de práctica	Recursos concretos
1–2	Pasar de “escucho poco” a entender bien contenido técnico lento	Listening + vocabulario tech	Podcast “English for Engineers” y “English for Devs” 3–4 veces por semana.
 Artículo “English for developers: the 10 best resources in 2026” como lista de play‑lists y docs para devs.
 Usar su “Vocabulary Tracker” (Google Sheet) o uno propio.
1–2	Empezar a hablar sin bloquearte	Shadowing corto (10–15 min/día)	Videos de shadowing en YouTube tipo “Shadowing English Speaking Practice” y “10‑Minute Daily Shadowing Practice”.
 Haz shadowing con fragmentos de podcasts o charlas técnicas que ya hayas escuchado.
3–4	Ganar soltura explicando temas técnicos simples	Conversación guiada + writing	Apps de intercambio (Tandem, HelloTalk, etc.) buscando gente interesada en tecnología.
 2–3 veces por semana: explica tus proyectos, tu día, tus planes. Cada día, un mini‑log en inglés sobre lo que hiciste técnicamente (5–10 líneas) y pásalo por IA para corrección de gramática y naturalidad.
5–6	Empezar a soportar entrevistas técnicas básicas	Roleplays de entrevistas	1–2 veces por semana: pide a la IA que actúe como interviewer de Cloud Practitioner/SAA en inglés y responde hablando/escribiendo. Usa listas de preguntas técnicas sencillas de AWS (de blogs/cursos) como base.
 Grábate y revísate.
7–9	Afianzar inglés de reuniones (standups, incidentes)	Simulaciones de reuniones	Roleplays: standup diario de 5 minutos en inglés (contigo mismo) y reuniones de incidentes (“post‑mortem summary”) usando IA como compañero. Usa podcasts/vídeos sobre cultura de trabajo en ingeniería como input de frases típicas.
10–12	Preparar entrevistas serias para remoto internacional	Mock interviews completas	1 vez/semana, mock interview en inglés: 30 min técnico + 15 min behavioral, usando IA + language exchange como entrevistadores. Practica preguntas tipo “Tell me about a time you fixed a production issue” en el contexto de tus proyectos Cloud.
