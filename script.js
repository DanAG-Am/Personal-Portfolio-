const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

function closeMenu() {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', currentLanguage === 'es' ? 'Abrir menú' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    navLinks.classList.toggle('open', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', currentLanguage === 'es'
        ? (isOpen ? 'Abrir menú' : 'Cerrar menú')
        : (isOpen ? 'Open menu' : 'Close menu'));
});

navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
});

const translations = {
    'Skip to content': 'Saltar al contenido',
    'Open menu': 'Abrir menú',
    'Close menu': 'Cerrar menú',
    'Switch language to Spanish': 'Cambiar idioma a español',
    'Switch language to English': 'Cambiar idioma a inglés',
    'Main navigation': 'Navegación principal',
    'Amilka Lopez, home': 'Amilka Lopez, inicio',
    'Back to top': 'Volver al inicio',
    'About': 'Sobre mí',
    'Expertise': 'Especialidades',
    'Work': 'Proyectos',
    'Journal': 'Bitácora',
    "Let's talk": 'Hablemos',
    'SOFTWARE · DATA · CREATIVE THINKING': 'SOFTWARE · DATOS · PENSAMIENTO CREATIVO',
    'SOFTWARE · DATA · EXPERIMENTS': 'SOFTWARE · DATOS · EXPERIMENTOS',
    "Hi, I'm": 'Hola, soy',
    'I turn curious questions into useful technology, from data-driven models to experiences made for people.': 'Transformo preguntas curiosas en tecnología útil, desde modelos basados en datos hasta experiencias pensadas para las personas.',
    'I build software, explore data, and make experiments you can take apart and learn from.': 'Creo software, exploro datos y hago experimentos que puedes examinar y de los que puedes aprender.',
    'Explore my work': 'Explora mis proyectos',
    'Get to know me': 'Conóceme',
    'Interactive 3D cube': 'Cubo 3D interactivo',
    'Drag or use arrow keys to rotate': 'Arrastra o usa las flechas para girar',
    'Rotate left': 'Girar a la izquierda',
    'Rotate right': 'Girar a la derecha',
    'Rotate up': 'Girar hacia arriba',
    'Rotate down': 'Girar hacia abajo',
    'Reset': 'Restablecer',
    'COMPUTER SCIENCE & TECHNOLOGY': 'CIENCIAS DE LA COMPUTACIÓN Y TECNOLOGÍA',
    'SCROLL TO EXPLORE': 'DESPLÁZATE PARA EXPLORAR',
    'Portrait of Amilka Lopez': 'Retrato de Amilka Lopez',
    'A little about me / 01': 'Un poco sobre mí / 01',
    '01 / THE PERSON BEHIND THE CODE': '01 / LA PERSONA DETRÁS DEL CÓDIGO',
    'Curiosity is': 'La curiosidad es',
    'my': 'mi',
    'starting point.': 'punto de partida.',
    "I'm Amilka, a Computer Science and Technology student interested in building things that make a difference.": 'Soy Amilka, estudiante de Ciencias de la Computación y Tecnología, y me interesa crear cosas que generen un cambio positivo.',
    'My work moves between software engineering, data analysis, machine learning, and computational modeling. I enjoy finding the human question behind a technical challenge and working through it with care.': 'Mi trabajo abarca la ingeniería de software, el análisis de datos, el aprendizaje automático y el modelado computacional. Me gusta descubrir la pregunta humana detrás de un reto técnico y resolverlo con atención.',
    'More about Amilka': 'Más sobre Amilka',
    'Skills': 'Habilidades',
    'Experience': 'Experiencia',
    'Education': 'Educación',
    'Data & AI': 'Datos e IA',
    'Python, SQL, R, machine learning, and data visualization': 'Python, SQL, R, aprendizaje automático y visualización de datos',
    'Development': 'Desarrollo',
    'HTML, CSS, JavaScript, C++, and version control': 'HTML, CSS, JavaScript, C++ y control de versiones',
    'Modeling': 'Modelado',
    'Computational simulations and analytical problem-solving': 'Simulaciones computacionales y resolución analítica de problemas',
    'Software projects': 'Proyectos de software',
    'Web experiences, interactive tools, and collaborative development': 'Experiencias web, herramientas interactivas y desarrollo colaborativo',
    'Data projects': 'Proyectos de datos',
    'Analysis, modeling, and neural network experiments': 'Análisis, modelado y experimentos con redes neuronales',
    'Community': 'Comunidad',
    'STEAM teaching materials and student group leadership': 'Materiales educativos STEAM y liderazgo de grupos estudiantiles',
    'B.S. in Computer Science and Technology': 'Licenciatura en Ciencias de la Computación y Tecnología',
    'Data Analytics and IT Support': 'Análisis de datos y soporte de TI',
    '02 / WHAT I DO': '02 / LO QUE HAGO',
    'Tools for': 'Herramientas para',
    'the question.': 'cada pregunta.',
    'From an interface to a model, the approach depends on the problem.': 'De una interfaz a un modelo, el enfoque depende del problema.',
    'Ideas meet ': 'Las ideas se vuelven ',
    'execution.': 'realidad.',
    'Working across disciplines helps me connect the dots, not just write the code.': 'Trabajar en distintas disciplinas me ayuda a conectar ideas, no solo a escribir código.',
    'Software development': 'Desarrollo de software',
    'Building thoughtful digital tools and interfaces with a focus on usability and clarity.': 'Creo herramientas e interfaces digitales bien pensadas, enfocadas en la claridad y la facilidad de uso.',
    'Data & machine learning': 'Datos y aprendizaje automático',
    'Finding patterns in data and exploring what models can help us understand or predict.': 'Busco patrones en los datos y exploro qué podemos comprender o predecir con distintos modelos.',
    'Computational modeling': 'Modelado computacional',
    'Translating complex systems into experiments, simulations, and actionable insights.': 'Convierto sistemas complejos en experimentos, simulaciones e ideas útiles para actuar.',
    '03 / SELECTED WORK': '03 / PROYECTOS DESTACADOS',
    'A closer look at': 'Una mirada a',
    'the work.': 'mis proyectos.',
    'Recent builds and earlier experiments, collected from my public GitHub repositories.': 'Proyectos recientes y experimentos anteriores de mis repositorios públicos de GitHub.',
    '01 / TERMINAL TOOLS · 2026': '01 / HERRAMIENTAS DE TERMINAL · 2026',
    'A Rust command-line guardian that warns about potentially destructive commands and suggests alternatives.': 'Una herramienta de terminal en Rust que advierte sobre comandos potencialmente destructivos y sugiere alternativas.',
    'Inside the project': 'Sobre el proyecto',
    'Built for Kiroween 2026, with configurable command patterns, a run log, and a VS Code dashboard.': 'Creado para Kiroween 2026, con patrones de comandos configurables, un registro de ejecución y un panel para VS Code.',
    'View SpookCLI on GitHub': 'Ver SpookCLI en GitHub',
    '02 / DATA TOOLS · 2026': '02 / HERRAMIENTAS DE DATOS · 2026',
    'A Spanish-language portfolio analysis app combining Python calculations, dashboards, and Ollama-backed conversation.': 'Una aplicación en español para analizar carteras que combina cálculos en Python, paneles y conversación con Ollama.',
    'Explore portfolio data, compare cohorts, and generate reports from a Streamlit interface.': 'Explora datos de carteras, compara cohortes y genera reportes desde una interfaz de Streamlit.',
    'View ObsAgent on GitHub': 'Ver ObsAgent en GitHub',
    '03 / COMMUNITY PROTOTYPE · 2026': '03 / PROTOTIPO COMUNITARIO · 2026',
    'A mutual-aid prototype for sharing requests and contributing through PayPal Sandbox.': 'Un prototipo de ayuda mutua para compartir solicitudes y contribuir mediante PayPal Sandbox.',
    'People review AI-assisted drafts before publishing; contributions use a sandbox, not real money.': 'Las personas revisan los borradores asistidos por IA antes de publicarlos; las contribuciones usan un entorno de prueba, no dinero real.',
    'View Bridge on GitHub': 'Ver Bridge en GitHub',
    '04 / AI & DATA SCIENCE': '04 / IA Y CIENCIA DE DATOS',
    '05 / AI TOOLS': '05 / HERRAMIENTAS DE IA',
    '06 / SOFTWARE': '06 / SOFTWARE',
    '07 / SIMULATION': '07 / SIMULACIÓN',
    '08 / MACHINE LEARNING': '08 / APRENDIZAJE AUTOMÁTICO',
    '09 / WEB & EDUCATION': '09 / WEB Y EDUCACIÓN',
    "Things I've ": 'Lo que he ',
    'built.': 'creado.',
    'A selection of projects from my public GitHub, spanning AI, software, simulation, and the web.': 'Una selección de proyectos de mi GitHub público sobre IA, software, simulación y desarrollo web.',
    'Filter projects': 'Filtrar proyectos',
    'All work': 'Todos',
    'AI & data': 'IA y datos',
    'Software': 'Software',
    'Web': 'Web',
    'Search projects': 'Buscar proyectos',
    'Showing 6 projects': 'Mostrando 6 proyectos',
    'AI & DATA': 'IA Y DATOS',
    'EXPERIMENT / LEARN / BUILD': 'EXPERIMENTAR / APRENDER / CREAR',
    'AI & DATA SCIENCE · 2026': 'IA Y CIENCIA DE DATOS · 2026',
    'A final project from an AI and data science concentration, collected in a public notebook repository.': 'Proyecto final de una concentración en IA y ciencia de datos, disponible en un repositorio público de notebooks.',
    'View AI and Data Science Final Project on GitHub': 'Ver el proyecto final de IA y ciencia de datos en GitHub',
    'View repository': 'Ver repositorio',
    'AI TOOLS': 'HERRAMIENTAS DE IA',
    'REASON / ORGANIZE / ACT': 'RAZONAR / ORGANIZAR / ACTUAR',
    'AI TOOLS · 2026': 'HERRAMIENTAS DE IA · 2026',
    'A reusable AI agent skill for structured reasoning, tool orchestration, and data analytics tasks.': 'Una habilidad reutilizable para agentes de IA, con razonamiento estructurado, coordinación de herramientas y análisis de datos.',
    'View ADLA Themis on GitHub': 'Ver ADLA Themis en GitHub',
    'SOFTWARE': 'SOFTWARE',
    'PLAN / BUILD / ITERATE': 'PLANEAR / CREAR / ITERAR',
    'A Python repository exploring smart project management workflows.': 'Un repositorio de Python que explora flujos de trabajo para la gestión inteligente de proyectos.',
    'View Smart Project Management on GitHub': 'Ver Smart Project Management en GitHub',
    'SIMULATION': 'SIMULACIÓN',
    'COMPUTATIONAL MODELING': 'MODELADO COMPUTACIONAL',
    'Particle simulation visualization': 'Visualización de una simulación de partículas',
    'Modeling particle motion with deterministic and stochastic forces in Python.': 'Modelado del movimiento de partículas con fuerzas deterministas y estocásticas en Python.',
    'View Brownian Particle Simulation on GitHub': 'Ver la simulación de partículas brownianas en GitHub',
    'MACHINE LEARNING': 'APRENDIZAJE AUTOMÁTICO',
    'Neural network illustration': 'Ilustración de una red neuronal',
    'A neural network that classifies diagnostic data using TensorFlow and Keras.': 'Una red neuronal que clasifica datos de diagnóstico con TensorFlow y Keras.',
    'View Cancer Classification Network on GitHub': 'Ver la red de clasificación de cáncer en GitHub',
    'WEB & EDUCATION': 'WEB Y EDUCACIÓN',
    'Web design project illustration': 'Ilustración de un proyecto de diseño web',
    "A website for STEAM workshops encouraging tomorrow's young engineers.": 'Un sitio web para talleres STEAM que inspiran a las futuras generaciones de ingeniería.',
    'View Talleres STEAM on GitHub': 'Ver Talleres STEAM en GitHub',
    'No projects match that search. Try another term or category.': 'Ningún proyecto coincide con la búsqueda. Prueba con otro término o categoría.',
    'See all repositories on GitHub': 'Ver todos los repositorios en GitHub',
    '04 / GET IN TOUCH': '04 / CONTACTO',
    '04 / JOURNAL': '04 / BITÁCORA',
    'Notes from': 'Notas sobre',
    'the process.': 'el proceso.',
    'A place for reviews, observations, and things worth sharing along the way.': 'Un espacio para reseñas, observaciones y cosas que vale la pena compartir durante el camino.',
    'THE LATEST': 'LO MÁS RECIENTE',
    'November 30, 2026': '30 de noviembre de 2026',
    'Building SpookCLI with Kiro: a pause before a risky command': 'Creando SpookCLI con Kiro: una pausa antes de un comando arriesgado',
    'A terminal makes powerful operations quick to run. That speed can also make a destructive command easy to miss. SpookCLI, a Rust project for Kiroween 2026, explores what a warning at that moment could look like.': 'Una terminal permite ejecutar operaciones potentes con rapidez. Esa velocidad también puede hacer que un comando destructivo pase desapercibido. SpookCLI, un proyecto en Rust para Kiroween 2026, explora cómo podría ser una advertencia en ese momento.',
    'SpookCLI checks commands against configurable patterns covering tools such as Git, Docker, and databases. It can suggest alternatives, keep a run log, and show activity in a VS Code dashboard. Strict mode is designed to block flagged commands rather than just warn.': 'SpookCLI compara los comandos con patrones configurables que abarcan herramientas como Git, Docker y bases de datos. Puede sugerir alternativas, mantener un registro de ejecución y mostrar la actividad en un panel de VS Code. El modo estricto está diseñado para bloquear los comandos detectados en lugar de solo advertir.',
    "Kiro's specs give the project a place to describe watched command patterns, warning messages, fixes, and themes. The command spec lives in .kiro/specs/commands.yaml; a separate shell shim spec describes the integration. Keeping these details in files makes them available to inspect alongside the code.": 'Las especificaciones de Kiro permiten describir los patrones de comandos vigilados, mensajes de advertencia, correcciones y temas. La especificación de comandos está en .kiro/specs/commands.yaml; otra especificación describe la integración con la terminal. Guardar estos detalles en archivos permite examinarlos junto con el código.',
    "The repository also includes Kiro hooks for a pre-commit secret scan and post-run logging, plus MCP plug-ins for Docker and secret checks. A steering file describes the tone and format of SpookCLI's ghost-themed warnings. Together, these pieces show how the project uses Kiro beyond writing the Rust CLI itself.": 'El repositorio también incluye hooks de Kiro para revisar secretos antes de un commit y registrar la actividad después de ejecutar comandos, además de complementos MCP para Docker y la revisión de secretos. Un archivo de instrucciones describe el tono y el formato de las advertencias fantasmales de SpookCLI. Estas piezas muestran cómo el proyecto usa Kiro más allá de escribir la herramienta de terminal en Rust.',
    'A warning is a prompt to check the command, not proof that everything else is safe. The repository has setup instructions and the project files if you want to examine the approach or try it yourself.': 'Una advertencia invita a revisar el comando, pero no demuestra que todo lo demás sea seguro. El repositorio contiene instrucciones de configuración y los archivos del proyecto para examinar el enfoque o probarlo.',
    'Read the SpookCLI repository': 'Ver el repositorio de SpookCLI',
    'ObsAgent: combining dashboards with conversation': 'ObsAgent: paneles y conversación',
    'ObsAgent is a Spanish-language Streamlit application for exploring portfolio data. It pairs a dashboard with an Ollama-backed conversation, giving each part a different job.': 'ObsAgent es una aplicación de Streamlit en español para explorar datos de carteras. Combina un panel con una conversación basada en Ollama, y asigna una función distinta a cada parte.',
    'Python calculates the dashboard metrics and rankings; Ollama is used for agent-supported explanations and conversation. The dashboard can compare cohorts, filter by product, channel, or strategy, and export selected data to Excel. Its KPI and ranking queries do not require Ollama.': 'Python calcula las métricas y clasificaciones del panel; Ollama se utiliza para las explicaciones y conversaciones asistidas por agentes. El panel permite comparar cohortes, filtrar por producto, canal o estrategia y exportar los datos seleccionados a Excel. Las consultas de indicadores y clasificaciones no requieren Ollama.',
    'The project also includes exploratory alerts and a fraud-classification tab. Those outputs have limits: alerts are not regulatory thresholds, and model scores do not confirm fraud. Keeping those distinctions visible matters when a chart or score might otherwise look more certain than it is.': 'El proyecto también incluye alertas exploratorias y una sección de clasificación de fraude. Estos resultados tienen límites: las alertas no son umbrales regulatorios y las puntuaciones del modelo no confirman fraude. Es importante mantener visibles esas distinciones cuando una gráfica o puntuación podría parecer más concluyente de lo que es.',
    'Read the ObsAgent repository': 'Ver el repositorio de ObsAgent',
    'Bridge: testing a mutual-aid flow with PayPal Sandbox': 'Bridge: probando un flujo de ayuda mutua con PayPal Sandbox',
    'Bridge is a mutual-aid prototype built for a PayPal AI hackathon. It explores how someone might describe a need, review a draft, and share it with a community that can contribute.': 'Bridge es un prototipo de ayuda mutua creado para un hackatón de IA de PayPal. Explora cómo una persona puede describir una necesidad, revisar un borrador y compartirlo con una comunidad que puede contribuir.',
    'Ollama helps prepare a title and summary, while the requester reviews the draft before publishing. Requests enter a moderation queue before they can receive contributions. On the other side, supporters can see the goal, amount raised, and remaining need.': 'Ollama ayuda a preparar un título y un resumen, mientras la persona solicitante revisa el borrador antes de publicarlo. Las solicitudes pasan por una cola de moderación antes de poder recibir contribuciones. Quienes apoyan pueden ver la meta, la cantidad recaudada y lo que falta.',
    'PayPal Sandbox makes it possible to test the contribution and confirmation flow without moving real money. That makes Bridge a useful prototype for examining the interaction, not a live fundraising service.': 'PayPal Sandbox permite probar el flujo de contribución y confirmación sin mover dinero real. Por eso, Bridge es un prototipo para examinar la interacción, no un servicio activo de recaudación de fondos.',
    'Read the Bridge repository': 'Ver el repositorio de Bridge',
    '05 / GET IN TOUCH': '05 / CONTACTO',
    "Let's talk about it.": 'Hablemos de ello.',
    "I'd love to hear about your project, a question, or a possible collaboration.": 'Me gustaría saber sobre tu proyecto, una pregunta o una posible colaboración.',
    'Have an idea?': '¿Tienes una idea?',
    "Let's make it real.": 'Hagámosla realidad.',
    "I'm always interested in a good question, a thoughtful collaboration, or a new challenge.": 'Siempre me interesa una buena pregunta, una colaboración con propósito o un nuevo reto.',
    'Send me an email': 'Envíame un correo',
    "Let's connect": 'Conectemos',
    'FIND ME ELSEWHERE': 'TAMBIÉN ME ENCUENTRAS EN',
    'Made with curiosity. © ': 'Hecho con curiosidad. © ',
    'Back to top ↑': 'Volver al inicio ↑'
};

const languageToggle = document.querySelector('.language-toggle');
const textNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);
const originalTextNodes = textNodes.map(node => ({ node, value: node.textContent }));
const translatableAttributes = ['aria-label', 'aria-placeholder', 'alt', 'placeholder', 'content'];
const originalAttributes = [...document.querySelectorAll('*')].flatMap(element => translatableAttributes
    .filter(attribute => element.hasAttribute(attribute))
    .map(attribute => ({ element, attribute, value: element.getAttribute(attribute) })));
let currentLanguage = 'en';

function setLanguage(language) {
    currentLanguage = language;
    const isSpanish = language === 'es';
    originalTextNodes.forEach(({ node, value }) => {
        const original = value;
        const trimmed = original.trim();
        if (!trimmed) return;
        const translated = isSpanish ? translations[trimmed] : null;
        node.textContent = translated ? original.replace(trimmed, translated) : original;
    });
    originalAttributes.forEach(({ element, attribute, value }) => {
        element.setAttribute(attribute, isSpanish ? translations[value] || value : value);
    });
    document.documentElement.lang = language;
    document.title = isSpanish ? 'Amilka Lopez | Software y Datos' : 'Amilka Lopez | Software & Data';
    document.querySelector('meta[name="description"]').content = isSpanish
        ? 'Amilka Lopez crea software, proyectos de datos y experiencias interactivas. Conoce su trabajo y ponte en contacto.'
        : 'Amilka Lopez builds thoughtful software, data projects, and interactive experiences. Explore her work and get in touch.';
    languageToggle.textContent = isSpanish ? 'English' : 'Español';
    languageToggle.setAttribute('aria-label', isSpanish ? 'Switch language to English' : 'Switch language to Spanish');
    menuToggle.setAttribute('aria-label', isSpanish
        ? (menuToggle.getAttribute('aria-expanded') === 'true' ? 'Cerrar menú' : 'Abrir menú')
        : (menuToggle.getAttribute('aria-expanded') === 'true' ? 'Close menu' : 'Open menu'));
    updateProjects();
}

languageToggle.addEventListener('click', () => setLanguage(currentLanguage === 'en' ? 'es' : 'en'));

const objectScene = document.querySelector('.object-scene');
const objectCube = document.querySelector('.object-cube');
const objectReset = document.querySelector('.object-reset');
let rotationX = -22;
let rotationY = -32;
let pointer = null;

function renderObject() {
    objectCube.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
}

objectScene.addEventListener('pointerdown', event => {
    if (pointer || !event.isPrimary || event.button !== 0) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    objectScene.setPointerCapture(event.pointerId);
});

objectScene.addEventListener('pointermove', event => {
    if (!pointer || event.pointerId !== pointer.id) return;
    rotationY += (event.clientX - pointer.x) * .6;
    rotationX -= (event.clientY - pointer.y) * .6;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    renderObject();
});

objectScene.addEventListener('lostpointercapture', event => {
    if (pointer && event.pointerId === pointer.id) pointer = null;
});

function rotateObject(direction) {
    if (direction === 'ArrowLeft') rotationY -= 15;
    if (direction === 'ArrowRight') rotationY += 15;
    if (direction === 'ArrowUp') rotationX -= 15;
    if (direction === 'ArrowDown') rotationX += 15;
    renderObject();
}

objectScene.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    rotateObject(event.key);
});

document.querySelectorAll('.object-rotate').forEach(button => {
    button.addEventListener('click', () => rotateObject(button.dataset.direction));
});

objectReset.addEventListener('click', () => {
    rotationX = -22;
    rotationY = -32;
    renderObject();
});

const tabs = [...document.querySelectorAll('.about-tab')];

function selectTab(selectedTab) {
    tabs.forEach(tab => {
        const selected = tab === selectedTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
}

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        selectTab(tabs[nextIndex]);
        tabs[nextIndex].focus();
    });
});

const filters = [...document.querySelectorAll('.filter')];
const searchInput = document.getElementById('project-search');
const projects = [...document.querySelectorAll('.project-card')];
const resultCount = document.getElementById('result-count');
const noResults = document.getElementById('no-results');
let activeFilter = 'all';

function updateProjects() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    projects.forEach(project => {
        const matchesCategory = activeFilter === 'all' || project.dataset.category.split(' ').includes(activeFilter);
        const matchesSearch = (project.dataset.search + ' ' + project.textContent).toLocaleLowerCase().includes(query);
        project.hidden = !(matchesCategory && matchesSearch);
        if (!project.hidden) visibleCount++;
    });

    resultCount.textContent = currentLanguage === 'es'
        ? `Mostrando ${visibleCount} ${visibleCount === 1 ? 'proyecto' : 'proyectos'}`
        : `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}`;
    noResults.hidden = visibleCount !== 0;
}

filters.forEach(filter => filter.addEventListener('click', () => {
    activeFilter = filter.dataset.filter;
    filters.forEach(button => {
        const active = button === filter;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
    });
    updateProjects();
}));

searchInput.addEventListener('input', updateProjects);
document.getElementById('year').textContent = new Date().getFullYear();