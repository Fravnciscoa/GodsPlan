Tu objetivo (Cloud bien pagado, AWS, remoto razonable, sin burnout) es viable si haces dos cosas en paralelo: reconstruir bases técnicas sin IA y posicionarte en 6–12 meses con un perfil muy enfocado (AWS + IaC + Linux + buen inglés). [brainsource](https://brainsource.io/cloud-engineering-jobs-in-2026-what-pays-whats-growing-and-how-to-position-yourself/)

***

## Módulo 1: Viabilidad de carrera Cloud en 2026+

### Estado real del mercado Cloud

- La ola de migraciones 2018–2024 dejó un “backlog” de trabajo más complejo: optimización, seguridad, costeo, multi‑cloud y ahora infraestructura para IA generativa; eso hace que en 2026 Cloud siga siendo mercado “seller’s market” para los perfiles buenos, no solo certificados. [brainsource](https://brainsource.io/cloud-engineering-jobs-in-2026-what-pays-whats-growing-and-how-to-position-yourself/)
- La adopción de Platform Engineering se disparó: en 2025 un ~55 % de las organizaciones ya lo usa y Gartner proyecta que ~80 % tendrá equipos de plataforma en 2026, principalmente sobre Kubernetes. [dev](https://dev.to/meena_nukala/platform-engineering-in-2026-the-numbers-behind-the-boom-and-why-its-transforming-devops-381l)
- FinOps (costos cloud) pasó de ser nicho a práctica central: su mercado global crece desde ~14,9 B USD en 2025 a >16,5 B en 2026 y proyectado a ~41,9 B para 2035, impulsado por la presión de costos y ML para optimización. [splunk](https://www.splunk.com/en_us/blog/learn/cloud-cost-management.html)

Traducción: Cloud no está muriendo, se está sofisticando. Hay menos “levanta un EC2 y listo” y más “diseña plataformas, automatiza, mide costo y soporta workloads de IA”.

### Impacto específico de IA, Platform y FinOps

- La infraestructura para IA (entrenamiento e inferencia) exige stacks especializados: GPU en cloud, redes de alto throughput, almacenamiento optimizado, pipelines MLOps sobre Kubernetes; las empresas buscan cloud engineers capaces de integrar estos componentes, no solo usarlos. [dev](https://dev.to/meena_nukala/platform-engineering-in-2026-the-numbers-behind-the-boom-and-why-its-transforming-devops-381l)
- Platform Engineering se consolida como evolución de DevOps: plataformas internas sobre Kubernetes que exponen “golden paths” a equipos de producto, reduciendo carga cognitiva y estandarizando CI/CD, seguridad y observabilidad. [growin](https://www.growin.com/blog/platform-engineering-2026/)
- Los salarios de platform engineers en 2025 promedian ~172 k USD/año en mercados maduros (mínimo ~143 k, máximo ~201 k), superando a DevOps, ML y software engineers, aunque la mayoría de vacantes son senior. [platformengineering](https://platformengineering.com/features/here-is-why-platform-engineering-may-be-a-more-lucrative-career-than-you-think/)

Conclusión pragmática: empezar por “Cloud + DevOps clásico” (AWS, IaC, CI/CD, Kubernetes básico) y luego moverte hacia Platform/FinOps es una estrategia sólida si te gustan sistemas y automatización.

### Rangos salariales: Chile vs remoto

**Chile (datos recientes, Cloud / afines)**

- Cloud Engineer en Chile (datos 2024) muestra juniors ~2 000–2 160 USD mensuales, mid ~2 500–2 700 USD, seniors ~3 250–3 510 USD. [talently](https://talently.tech/herramientas/chile/salario/developer/cloud-engineer)
- Cloud Architect 2026: pleno (1–3 años) ~2,5–3,5 M CLP, semi‑senior (3–5) ~3,5–5 M, senior (5+) ~5–8 M CLP brutos mensuales. [itworkers](https://www.itworkers.cl/sueldos/sueldo-cloud-architect-chile-2026.html)
- Cloud Security Engineer 2026: pleno ~2,2–3,2 M CLP, semi‑senior ~3,2–5 M, senior ~5–8 M CLP brutos. [itworkers](https://www.itworkers.cl/sueldos/sueldo-cloud-security-engineer-chile-2026.html)

En la práctica, un Cloud/DevOps engineer mid tirando a bueno en Chile en 2026 está entre ~2,5 k USD y 5 M CLP brutos; los arquitectos/seguridad pueden subir algo más según industria.

**Remoto para empresas de EE. UU./Europa (LATAM)**

- Plataformas de nearshoring reportan cloud engineers LATAM desde ~3 200 a 6 500 USD/mes para perfiles senior mid‑high, aproximadamente un 48–62 % por debajo del coste equivalente en EE. UU. [nearshorebusinesssolutions](https://nearshorebusinesssolutions.com/cloud-engineers/)
- Un benchmark 2026 de HireTalent indica mediana de 50 k USD/año para cloud engineers remotos LATAM mid‑level, con Chile en ~47 k entry‑level y hasta ~92 k senior. [hiretalent](https://hiretalent.lat/salaries/cloud-engineer)
- Comparativamente, junior AWS Cloud Engineer en EE. UU. figura con promedios que oscilan entre ~71,8 k USD/año (ZipRecruiter) y ~104–126 k USD/año según otros agregadores, reflejando diferencias de definición de “junior” y mercado. [ziprecruiter](https://www.ziprecruiter.com/Salaries/Junior-Aws-Cloud-Engineer-Salary)

**Tabla rápida (orden de magnitud)**

| Mercado | Senioridad | Rango típico (moneda fuente) |
|--------|------------|------------------------------|
| Chile – Cloud Engineer | Junior | ~2 000–2 160 USD/mes (Talently) [talently](https://talently.tech/herramientas/chile/salario/developer/cloud-engineer) |
| Chile – Cloud Architect | Mid | ~2,5–3,5 M CLP/mes [itworkers](https://www.itworkers.cl/sueldos/sueldo-cloud-architect-chile-2026.html) |
| Chile – Cloud Architect | Senior | ~5–8 M CLP/mes [itworkers](https://www.itworkers.cl/sueldos/sueldo-cloud-architect-chile-2026.html) |
| Chile – Cloud Sec Eng | Mid–Senior | ~3,2–5–8 M CLP/mes según seniority [itworkers](https://www.itworkers.cl/sueldos/sueldo-cloud-security-engineer-chile-2026.html) |
| Remoto LATAM → EE. UU. | Mid | ~50 k USD/año mediana [hiretalent](https://hiretalent.lat/salaries/cloud-engineer) |
| Remoto LATAM → EE. UU. | Senior | hasta ~92 k USD/año para Chile [hiretalent](https://hiretalent.lat/salaries/cloud-engineer) |
| EE. UU. – AWS Junior | Junior | ~72–120 k USD/año según fuente [ziprecruiter](https://www.ziprecruiter.com/Salaries/Junior-Aws-Cloud-Engineer-Salary) |

Para tu objetivo de “alto sueldo + flexibilidad”, el camino realista es: consolidarte 1–2 años en roles Cloud/DevOps/Platform mid fuertes (Chile o LATAM remoto) y luego saltar a remoto bien pagado (50–90 k USD/año) donde el costo de vida chileno te da mucha holgura.

***

## Módulo 2: Plan de “desintoxicación de IA” (3 meses)

Objetivo: dejar de ser “programador con ruedas de entrenamiento de IA” y convertirte en alguien que **entiende redes, Linux y contenedores a nivel de ingeniería**, usando IA solo como tutor.

### Reglas de uso de IA en este plan

- Bloques sin IA: en cada sesión técnica, los **primeros 60–90 minutos son sin IA** (solo docs oficiales, libros, manpages, labs).  
- IA como tutor, no como generador: solo después puedes usar IA para:  
  - Corregir tus respuestas (p.ej., “Este es mi resumen de TCP vs UDP, corrige y profundiza”).  
  - Generar ejercicios tipo examen o retos prácticos.  
  - Revisar scripts o configuraciones que **tú escribiste primero**.  

### Mes 1: Redes + fundamentos de Linux

**Objetivo**: entender de verdad cómo viaja un paquete, cómo funciona una VPC y sentirte cómodo en terminal Linux.

Enfoque semanal (5–6 días/sem, 1,5–2 h/día):

- Semana 1 – TCP/IP, puertos, DNS, HTTP(S)  
  - Teoría: modelos OSI/TCP‑IP, puertos, sockets, handshake TCP, diferencias TCP/UDP.  
  - Práctica:  
    - Usar `ping`, `traceroute`, `nslookup`/`dig`, `curl` contra APIs públicas.  
    - Montar un mini “lab” con dos máquinas virtuales y probar conectividad entre subredes.  
- Semana 2 – Linux básico sólido  
  - Teoría: sistema de archivos, permisos, procesos, señales, servicios.  
  - Práctica guiada con un tutorial completo de administración Linux (por ejemplo, guías 2026 como LinuxTeck o cursos completos gratuitos en YouTube de administración de sistemas). [youtube](https://www.youtube.com/watch?v=dvA9gh5dCwU)
  - Ejercicios: gestionar usuarios/grupos, permisos, `systemctl`, `journalctl`, `top/htop`, `ps`, `kill`.  
- Semana 3 – Redes en Linux  
  - Práctica: configurar IP estática, revisar tablas de rutas (`ip route`), firewall básico (`ufw` o `firewalld`), SSH key‑based auth.  
  - Proyecto pequeño: script bash que valide la conectividad a un conjunto de hosts/puertos y deje un log.  
- Semana 4 – Consolidación + mini‑examen  
  - Redactar a mano (sin IA) un “cheatsheet”: comandos clave de Linux y conceptos de red.  
  - Hacerte un test escrito tipo “explica con tus palabras” y recién después usar IA para corregir y ampliar.  

### Mes 2: VMs, contenedores y fundamentos web/backend

**Objetivo**: entender diferencia real entre VM, contenedor y proceso; y cómo se expone una app web típica.

- Semana 5 – Virtualización y labs  
  - Montar un homelab con VirtualBox o similar, varias VMs (router, servidor, cliente). [stationx](https://www.stationx.net/courses/linux-system-administrator-course/)
  - Entender snapshots, recursos (CPU/RAM/disk) y cómo afecta al rendimiento.  
- Semana 6 – Docker bien entendido  
  - Teoría: imagen vs contenedor, capas, volúmenes, redes. [docs.docker](https://docs.docker.com/get-started/introduction/)
  - Práctica: seguir el Docker 101 tutorial oficial para construir imágenes, correr contenedores, usar volúmenes y Docker Compose. [docker](https://www.docker.com/101-tutorial/)
  - Diseccionar un `Dockerfile` de una app Node/Express típica (idealmente una tuya).  
- Semana 7 – Fundamentos web y APIs  
  - Revisión profunda de HTTP, status codes, headers, CORS.  
  - Levantar una API REST standalone sin frameworks mágicos (Node + `http` puro o Express básico) y exponerla vía Nginx reverse proxy en Linux.  
- Semana 8 – Bases de datos  
  - Recordar fundamentos de SQL (índices, transacciones, normalización), y cómo se conecta una app a la DB.  
  - Practicar instalación y hardening básico de PostgreSQL o MySQL en Linux.  

De nuevo, IA solo para: revisar tus `Dockerfile`, scripts, consultas SQL y para generar “desafíos” extra (por ejemplo, “dame 5 ejercicios de joins con su solución al final, yo lo intento primero”).

### Mes 3: VPCs, seguridad básica y automatización

**Objetivo**: unir redes + Linux + contenedores en algo muy parecido a lo que harás en AWS.

- Semana 9 – Redes virtuales tipo VPC  
  - Entender bien: VPC, subnets públicas/privadas, route tables, NAT, gateways.  
  - Simular en tu homelab: una “VPC” con una subnet pública (reverse proxy) y otra privada (DB), con reglas de firewall claras.  
- Semana 10 – Seguridad de sistema  
  - Profundizar en SSH hardening, fail2ban, firewall, usuarios de servicio, rotación de logs.  
  - Preparar un checklist de “hardening mínimo” para cualquier servidor.  
- Semana 11 – Bash scripting serio  
  - Escribir scripts que: deployen una app, hagan backup de DB, roten logs, monitoreen procesos.  
  - Forzarte a no pedir a IA que lo escriba: primero lo haces tú, después pides refactor/sugerencias.  
- Semana 12 – Proyecto integrador “mini‑cloud on‑prem”  
  - Una app web con:  
    - Reverse proxy (Nginx) en “subred pública”.  
    - API + contenedor (Docker).  
    - DB en “subred privada”.  
  - TODO aprovisionado con scripts y documentación clara.  

Al final de estos 3 meses, deberías poder explicar mirando una pizarra, sin terminal, cómo se interconectan clientes, DNS, balanceador, contenedores y DB; eso es mentalidad de ingeniero cloud.

***

## Módulo 3: Roadmap Cloud quirúrgico (0 → perfil cotizado)

Tomando tu horizonte de **6–12 meses a primer trabajo 100 % Cloud**, te propongo fases.

### Fase 0 (0–3 meses): Bases + AWS fundamentos

Objetivo: terminar el plan de desintoxicación y ganar vocabulario AWS.

En paralelo al Módulo 2, añade:

- AWS conceptos básicos:  
  - Usar el AWS Cloud Essentials Learning Plan y la ruta de Cloud Practitioner (gratis en gran parte) para entender servicios core, pricing, seguridad a nivel alto. [aws.amazon](https://aws.amazon.com/training/learn-about/cloud-practitioner/)
- Servicios prioritarios de AWS a este nivel:  
  - EC2, S3, IAM, VPC, RDS, ELB, CloudWatch.  
- Qué ignorar de momento:  
  - Multi‑account Organizations complejo, multi‑region activo‑activo, EKS avanzado, servicios niche (IoT, robótica, etc.).  

### Fase 1 (3–6 meses): Primer perfil “Cloud/DevOps junior serio”

Objetivo: poder ejecutar tareas reales de Cloud Engineer junior en AWS.

**Tecnologías a priorizar**

- AWS: EC2, S3, IAM, VPC (subnets, NAT, SGs), RDS, ALB, Auto Scaling, CloudFormation básico. [dev](https://dev.to/mulera/getting-started-with-aws-a-practical-guide-from-a-certified-cloud-practitioner-3dba)
- Linux + Bash: administración cómoda en servidores.  
- Contenedores: Docker + Docker Compose sólido. [docs.docker](https://docs.docker.com/get-started/)
- CI/CD: GitHub Actions o GitLab CI para build/test/deploy de una app contenedorizada.  
- IaC: Terraform básico (AWS provider, variables, modules simples).  

**Qué ignorar aquí**

- Kubernetes avanzado (operators, service mesh, multi‑cluster).  
- Herramientas exóticas de IaC (Pulumi, CDK) sin antes dominar Terraform.  
- Deep‑dive en observabilidad full stack (Prometheus, OpenTelemetry) antes de manejar CloudWatch y logs básicos.  

### Fase 2 (6–12 meses): De junior fuerte a mid “empleable globalmente”

Objetivo: ser **Cloud/DevOps mid sobre AWS** con suficiente músculo para saltar a roles bien pagados (Chile o remoto LATAM).

Nuevos focos:

- Kubernetes: EKS básico (deployment, service, ingress, configmap, secret).  
- Terraform intermedio: módulos reutilizables, remote state, workspaces.  
- CI/CD serio: pipelines multi‑stage (build, test, security scan, deploy blue/green o rolling).  
- Costos y FinOps básico: budgets, alerts, uso de reserved instances/savings plans, etiquetado. [splunk](https://www.splunk.com/en_us/blog/learn/cloud-cost-management.html)
- Seguridad: IAM bien entendido (roles, policies, least privilege), security groups/NACLs, KMS a nivel básico.  

Lo que puedes seguir ignorando hasta ser mid consolidado:

- Multi‑cloud real (no tiene sentido ser “multi‑cloud junior”).  
- Certificaciones muy nicho (CKA, especialidades de seguridad, advanced networking) hasta tener experiencia real.  

### 3 proyectos portafolio que “huelen” a real

Los tres deben tener: repo público, documentación técnica clara, diagrams, scripts reproducibles y commits con historia (no un único “init + all code”).

#### Proyecto 1: “Web app 3‑tier segura en AWS”

- Infra:  
  - VPC con subnets públicas/privadas, NAT, route tables.  
  - ALB en subnet pública, ASG de EC2 en privadas.  
  - RDS en subnet privada, acceso solo desde EC2.  
- App: una API sencilla (Node/Express) + frontend SPA mínimo.  
- Extras:  
  - Logs en CloudWatch, métricas básicas.  
  - Hardening de SG/IAM mínimo.  
- Implementación:  
  - **Primero a mano desde consola** para aprender.  
  - Luego replicado en Terraform (módulos para VPC, ALB, ASG, RDS).  

Este proyecto demuestra manejo de redes, compute, DB, seguridad básica e IaC.

#### Proyecto 2: “Plataforma de despliegue contenedorizado con CI/CD”

- Infra:  
  - ECR para imágenes.  
  - ECS Fargate **o** EKS (según cuánto avances) como orquestador.  
- App: microservicio sencillo + job en background (por ejemplo, procesamiento de colas).  
- CI/CD:  
  - GitHub Actions que: build + test, scanee vulnerabilidades, haga push a ECR, actualice servicio ECS/EKS.  
- Extras:  
  - Rollouts controlados (por ejemplo, mínimo blue/green o rolling).  

Demuestra comprensión de contenedores, repositorios de imágenes, despliegues automatizados.

#### Proyecto 3: “Entorno costo‑optimizado + observabilidad”

- Caso: un entorno de demo con 2–3 servicios que simulan carga variable.  
- Enfoque FinOps/operacional:  
  - Auto Scaling configurado para no sobre‑aprovisionar.  
  - AWS Budgets con alerts por correo/Slack.  
  - Tagging coherente (`env`, `service`, `owner`) y dashboards por tag. [splunk](https://www.splunk.com/en_us/blog/learn/cloud-cost-management.html)
  - Script (Terraform + bash) que destruye entornos no productivos (staging) fuera de horario.  
- Entregables:  
  - README explicando decisiones de costo.  
  - Reporte simple con captura de métricas “antes/después” de optimizaciones.  

**Cómo probar que no es trabajo de IA**

- Grabar pequeños screencasts mostrando:  
  - Cómo creas recursos desde cero.  
  - Cómo depuras errores.  
- Incluir en el repo:  
  - “Decisions log” con tu razonamiento y errores que cometiste.  
  - Diagramas que claramente evolucionan (v1, v2).  
- En entrevistas, ser capaz de **dibujar** la arquitectura sin mirar el repo y explicar incidentes que te ocurrieron.

***

## Módulo 4: Certificaciones y formación con alto ROI

### AWS: Cloud Practitioner vs Solutions Architect Associate

Hechos:

- AWS Certified Cloud Practitioner (CCP) es una cert **fundacional** que valida nociones generales de servicios, pricing y seguridad, cuesta ~100 USD y está pensada incluso para gente sin background técnico. [aws.amazon](https://aws.amazon.com/certification/certified-cloud-practitioner/)
- AWS recomienda como siguiente paso Solutions Architect Associate, Developer Associate o SysOps Associate para roles técnicos de cloud/ingeniería. [aws.amazon](https://aws.amazon.com/es/certification/certified-cloud-practitioner/)

Recomendación pragmática para ti:

- Si ya estás cómodo con conceptos básicos de cloud, puedes **saltarte CCP** y preparar directamente **AWS Solutions Architect Associate (SAA)** una vez que hayas hecho al menos 1–2 proyectos en AWS.  
- Si sientes que necesitas estructurar tus bases de conceptos y además mejorar vocabulario técnico en inglés, hacer CCP puede servirte como “calentamiento” y un primer logo en el CV, pero no es obligatorio para ser empleable.  

### Terraform, Kubernetes (CKA) y otras

- Terraform Associate: buena señal para roles de IaC, pero su ROI real depende de que ya estés usando Terraform en proyectos; sin práctica, la certificación “huele” vacía.  
- CKA (Certified Kubernetes Administrator): muy respetada pero bastante dura; tiene sentido cuando ya estás operando clusters en serio (no al principio).  

Prioridad de ROI para un perfil como el tuyo:

1. **AWS SAA** (cuando tengas 1–2 proyectos decentes).  
2. Terraform Associate (si tus proyectos son 100 % Terraform y aplicas a roles DevOps/Platform).  
3. CCP opcional (curricular + inglés técnico).  
4. CKA solo cuando ya trabajes con Kubernetes.  

Evita coleccionar certificaciones genéricas sin conexión a proyectos tangibles; no te van a dar un trabajo por tener 5 logos sin GitHub sólido.

### Diplomados y postgrados en Chile

Punto frío:

- Los rangos salariales Cloud en Chile y LATAM están impulsados por **stack real, experiencia y nivel de inglés**, más que por diplomados locales. [hiretalent](https://hiretalent.lat/salaries/cloud-engineer)
- Empresas internacionales que contratan LATAM (y pagan bien) evalúan principalmente: experiencia, portfolio, GitHub, entrevistas técnicas y, a veces, certificaciones globales (AWS, Terraform, Kubernetes). [nearshorebusinesssolutions](https://nearshorebusinesssolutions.com/cloud-engineers/)

Conclusión honesta:

- En tu situación (último año, sin bases sólidas, objetivo de 6–12 meses a trabajo Cloud), **no recomiendo invertir tiempo/dinero en diplomado** salvo que sea extremadamente práctico y conectado a empresas específicas.  
- El ROI es mayor si inviertes ese tiempo en:  
  - 2–3 proyectos Cloud muy buenos.  
  - 1 certificación AWS clave.  
  - Inglés C1 enfocado a entrevistas técnicas.  

***

## Módulo 5: Inserción laboral y filtro de calidad de vida

### Sub‑roles Cloud vs burnout y guardias

Tendencia general (no absoluta):

- **SRE**: alta probabilidad de guardias 24/7, foco en SLAs/SLIs y respuesta a incidentes; sueldos buenos, pero mentalmente exigente.  
- **Cloud SysOps / Cloud Support**: mucha operación diaria y tickets, a veces turnos rotativos y fines de semana, especialmente en proveedores o consultoras.  
- **Platform Engineer**: sueldo alto y trabajo interesante (plataformas internas, Kubernetes, automatización), pero en grandes empresas suele ser rol senior y a veces con presencia in‑office; guardias dependen del modelo operativo. [platformengineering](https://platformengineering.com/editorial-calendar/best-of-2025/here-is-why-platform-engineering-may-be-a-more-lucrative-career-than-you-think-2/)
- **Cloud Architect**: más diseño, mentoring y coordinación que on‑call; hay presión, pero suele haber menos guardias directas, sobre todo en consultoría/arquitectura de soluciones.  
- **FinOps / Cloud Cost Specialist**: foco en análisis de costos, modelos de showback/chargeback, optimización y reporting; típicamente horario de oficina y escasas guardias. [jobzonerisk](https://jobzonerisk.com/roles/finops-engineer)

Dado que quieres alta remuneración + evitar on‑call violento:

- Objetivo medio plazo: **Cloud/DevOps → Platform/Architect/FinOps**, evitando SRE puro o roles de soporte 24/7.  

### Cómo filtrar empresas en entrevistas

Preguntas que debes hacer **sí o sí** (sin miedo):

- On‑call y horario:  
  - “¿Hay rotación de guardias? ¿Con qué frecuencia se activa el pager y qué compensación hay?”  
  - “¿Qué porcentaje de incidentes ocurre fuera de horario laboral?”  
- Cultura de trabajo:  
  - “¿Cuál fue la última vez que alguien trabajó un fin de semana por un incidente? ¿Qué se cambió después?”  
  - “¿Cuál es su política respecto al trabajo fuera de horario (slack/email)?”  
- Alcance del rol:  
  - “¿Qué tareas haría en una semana promedio? ¿Qué porción es proyecto vs soporte operacional?”  

Señales de alerta:

- Respuestas vagas tipo “depende”, “somos una startup, todos ponemos el hombro”, sin ejemplos concretos.  
- “On‑call no es obligatorio pero todos ayudan cuando hay problemas” (traducción: on‑call informal sin compensación).  

Señales positivas:

- Guardias pagadas (bono o tiempo libre compensatorio).  
- Políticas claras de incidentes y SLOs.  
- Límites de horario razonables (y respetados) con ejemplos.

### Estrategia de CV y LinkedIn siendo recién egresado

Ejes para tu caso:

- Posicionamiento claro:  
  - Headline tipo: “Cloud/DevOps Engineer en formación | AWS + Linux + Terraform | Node.js/Angular background”.  
- CV de 1 página orientado a impacto Cloud:  
  - Sección “Cloud Projects” antes que “Experiencia laboral”.  
  - Para cada proyecto del Módulo 3, bullets orientados a resultados:  
    - “Diseñé y desplegué una arquitectura 3‑tier en AWS (VPC, subredes privadas, ALB, RDS) con IaC en Terraform, reduciendo el tiempo de aprovisionamiento de horas a minutos.”  
- Repos alineados:  
  - Un repo por proyecto Cloud con README en inglés y español.  
  - Issues y PRs que muestren que trabajas de forma estructurada.  

LinkedIn:

- Publicar breves “build logs” (en español e inglés) sobre lo que vas construyendo; esto posiciona tu marca y entrena tu inglés técnico al mismo tiempo.  
- Conectar con recruiters/ingenieros Cloud en LATAM que trabajen remoto con EE. UU./Europa.  

***

## Módulo 6: Plan de inglés profesional “costo cero”

Objetivo: subir tu inglés hacia C1 funcional para entrevistas y trabajo remoto, sin gastar.

### Principios

- Practicar **cada día**, aunque sean 30–45 minutos.  
- Enfocar en **tech English** (reuniones, entrevistas, documentación), no en “viajes y turismo”. [dev](https://dev.to/speak_techenglish_9e32fa/10-english-resources-that-are-actually-built-for-developers-2026-4d2g)

### Rutina semanal sugerida (mínimo 6 días/sem)

**Total diario: 60–90 min**  
Divide en: Listening/Reading (25–30 min), Speaking (20–30 min), Writing (10–15 min).

#### Listening/Reading (técnico)

Recursos gratuitos:

- Podcasts enfocados en ingenieros:  
  - *English for Engineers* y *English for Devs* (podcasts diseñados para perfiles técnicos). [open.spotify](https://open.spotify.com/show/2pc2jnLWtfCVG8blfXpHZi)
- Videos técnicos en inglés:  
  - Canales tipo Computerphile y charlas técnicas; la guía “English for developers” recomienda específicamente este enfoque y ofrece un tracker de vocabulario gratuito en Google Sheets. [dev](https://dev.to/speak_techenglish_9e32fa/10-english-resources-that-are-actually-built-for-developers-2026-4d2g)

Método:

- Escoge un episodio de podcast o video.  
- Escucha una vez sin parar; segunda pasada, pausa y anota vocabulario clave en un “Vocabulary Tracker” (como el Google Sheet propuesto en Speak Tech English). [dev](https://dev.to/speak_techenglish_9e32fa/10-english-resources-that-are-actually-built-for-developers-2026-4d2g)
- Etiqueta cada palabra como: no la sé / la entiendo pero no la usaría / la uso activamente; revisa cada semana.  

#### Speaking (shadowing + conversación)

Shadowing:

- Usa retos de shadowing (5–10 días) para practicar fluidez e intonación. [youtube](https://www.youtube.com/watch?v=wCyyVuDIsrg)
- Método básico:  
  - Escucha una frase, pausa, repítela intentando copiar ritmo y estructura, no el acento perfecto.  
  - Hazlo con contenido técnico (por ejemplo, explicaciones de arquitectura, debugging, etc.). [dev](https://dev.to/speak_techenglish_9e32fa/10-english-resources-that-are-actually-built-for-developers-2026-4d2g)

Interacción real (sin pagar):

- Apps de intercambio de idiomas: Tandem, Speaky, Hellotalk, etc., permiten practicar con nativos gratis. [italki](https://www.italki.com/en/blog/language-exchange-websites)
- En tus sesiones, céntrate en temas tech: explica tu proyecto en AWS, simula un standup, practica behavioral questions.  

IA como sparring:

- Usa IA en modo “pair interviewer”:  
  - “Actúa como interviewer de AWS SAA, hazme preguntas en inglés y luego evalúa mis respuestas”.  
  - Responde hablando (si tienes voz) o escribiendo; pide feedback específico en vocabulario y estructura.  

#### Writing (orientado a trabajo)

Cada día, escribe algo corto en inglés:

- Un pequeño log de lo que estudiaste: “Today I implemented a VPC with private subnets and configured a NAT gateway…”.  
- Un correo ficticio a un stakeholder explicando un incidente.  
- Un bullet de CV o LinkedIn mejorado en inglés.  

Usa IA solo para:

- Corregir gramática y proponerte alternativas más naturales, manteniendo tu contenido original.  

### Hitos y medición mensual

Mensualmente:

- Haz un test online gratuito tipo EF SET para estimar tu nivel.  
- Revisa tu vocabulario: pasa palabras de “la entiendo pero no la usaría” a “la uso activamente” usando el tracker. [dev](https://dev.to/speak_techenglish_9e32fa/10-english-resources-that-are-actually-built-for-developers-2026-4d2g)
- Objetivos razonables si ya estás en B1–B2:  
  - Mes 3–4: mantener conversaciones técnicas simples sin trabarte demasiado.  
  - Mes 6: hacer entrevistas técnicas en inglés (Cloud Practitioner/SAA level) con fluidez suficiente.  

***

## Cómo unir todo esto en un plan accionable para ti

Aterrizando a tus próximos 12 meses:

- **Meses 0–3**  
  - Ejecutar el plan de “desintoxicación de IA” (Módulo 2).  
  - Empezar AWS fundamentos + rutina de inglés diario.  
- **Meses 3–6**  
  - Construir Proyecto 1 (3‑tier AWS) y parte de Proyecto 2.  
  - Preparar AWS SAA (o CCP si lo ves necesario) mientras sigues con inglés.  
  - Comenzar a aplicar a roles Cloud/DevOps junior en Chile.  
- **Meses 6–12**  
  - Completar Proyectos 2 y 3, introducir Kubernetes.  
  - Presentar SAA si no lo hiciste antes.  
  - Empezar a apuntar a posiciones remotas LATAM → EE. UU./Europa donde tu inglés y portfolio ya te diferencien. [nearshorebusinesssolutions](https://nearshorebusinesssolutions.com/cloud-engineers/)

Si quieres, en un siguiente mensaje puedo convertir este roadmap en una tabla calendario (mes a mes) con checklist concreto de tareas técnicas e hitos de inglés para que lo pegues en Notion o similar.