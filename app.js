/* Academia Informática 2026 - 15 módulos x 100 páginas */
const PAY={banco:'Banco Guayaquil',cuenta:'0019861282',modulo:'$1',certificado:'$1'};
const MODULES=[
['Fundamentos y Hardware 2026','💻','#0b5d4e',['Qué es la computadora','Hardware y software','CPU y NPU de IA','GPU','Memoria RAM','SSD y almacenamiento','Placa madre','Periféricos','Pantallas y energía','Comprar y cuidar un equipo']],
['Sistemas Operativos y Archivos','🪟','#14532d',['Qué es un sistema operativo','Windows 2026','Android e iOS','Linux','Archivos y carpetas','Programas y apps','Configuración','Actualizaciones','Mantenimiento','Seguridad del sistema']],
['Ofimática: Documentos','📄','#1d4ed8',['Word y documentos','Formato de texto','Párrafos y estilos','Tablas','Imágenes en documentos','Cartas y oficios','Currículum','PDF','Impresión','Documentos en la nube']],
['Hojas de Cálculo y Oficina','📊','#15803d',['Excel y celdas','Fórmulas','Funciones','Formato de números','Gráficos','Listas e inventarios','Facturas','Presupuestos','Tablas dinámicas','Administración']],
['Presentaciones, Diseño y Video','🎨','#9333ea',['Presentaciones','Diapositivas','Diseño gráfico','Color y tipografía','Imágenes y píxeles','Canva y editores','Video y edición','Audio','Redes sociales visual','Proyecto visual']],
['Internet, Correo y Nube','🌐','#0369a1',['Qué es internet','Navegadores','Buscadores','Correo electrónico','La nube','Drive y archivos','Videollamadas','Compras en línea','Trámites en línea','Ciudadanía digital']],
['Redes y WiFi','📶','#0f766e',['Qué es una red','Router y switch','WiFi','Dirección IP','Cables y fibra','Red del hogar','Compartir archivos','Velocidad de internet','Problemas de red','Redes 5G']],
['Ciberseguridad','🛡️','#b91c1c',['Amenazas digitales','Malware y virus','Phishing','Contraseñas','Doble verificación','Cifrado','Copias de seguridad','Privacidad','Estafas en línea','Protección familiar']],
['Lógica y Programación Python','🐍','#854d0e',['Lógica y algoritmos','Variables','Tipos de datos','Condiciones','Bucles','Funciones','Listas','Errores y depuración','Programas útiles','Proyecto Python']],
['Desarrollo Web','🌍','#be185d',['Cómo funciona la web','HTML','Etiquetas','CSS','Diseño responsive','JavaScript','Formularios','Publicar una web','Dominio y hosting','Proyecto web']],
['Bases de Datos y SQL','🗄️','#1e40af',['Qué es una base de datos','Tablas','Registros y campos','Clave primaria','Relaciones','Consultas SQL','SELECT y WHERE','INSERT UPDATE DELETE','JOIN','Proyecto SQL']],
['Aplicaciones Móviles','📱','#065f46',['Apps móviles','Android','iOS','Diseño de interfaz','Pantallas y navegación','Datos en la app','Notificaciones','Publicar en tiendas','Apps sin código','Proyecto app']],
['Inteligencia Artificial y Datos','🤖','#6d28d9',['Qué es la IA','Datos e información','Algoritmos','Aprendizaje automático','Chatbots','IA generativa','Estadística','Gráficos de datos','Ética de la IA','Proyecto de datos']],
['Robótica, IoT y Automatización','🦾','#c2410c',['Robótica','Sensores','Actuadores','Arduino','Internet de las cosas','Casas inteligentes','Automatización','Drones','Industria 4.0','Proyecto robótico']],
['Marketing Digital y Proyecto Final','🚀','#a16207',['Marketing digital','Cliente y mercado','Redes sociales','WhatsApp Business','Comercio electrónico','Publicidad','Marca personal','Ventas en línea','Emprendimiento','Proyecto final']]];
const ENFOQUES=['Concepto y definición','Cómo funciona','Componentes y partes','Tipos y clasificación','Comparación y diferencias','Ejemplo guiado paso a paso','Errores comunes y cómo evitarlos','Práctica aplicada','Caso real de trabajo','Repaso y evaluación de la unidad'];
const CONCEPTOS={computadora:'Máquina electrónica que recibe datos por dispositivos de entrada, los procesa siguiendo instrucciones de un programa, los almacena y entrega resultados por dispositivos de salida. Está formada por hardware y software.',hardware:'Partes físicas de la computadora que se pueden tocar: CPU, RAM, SSD, pantalla, teclado.',software:'Programas e instrucciones que le dicen al hardware qué hacer. No se toca, se ejecuta.',cpu:'Procesador central: ejecuta las instrucciones de los programas. Es el cerebro principal del equipo.',ram:'Memoria de trabajo temporal donde están los programas abiertos. Se borra al apagar.',ssd:'Almacenamiento permanente rápido sin partes móviles, donde quedan archivos y programas.',internet:'Red mundial que conecta computadoras y redes entre sí.',web:'Servicio de páginas y sitios que funciona sobre internet y se ve con un navegador.',variable:'Espacio con nombre donde un programa guarda un dato que puede cambiar.',funcion:'Bloque de instrucciones con nombre que realiza una tarea y se puede reutilizar.',algoritmo:'Serie ordenada de pasos para resolver un problema.',sensor:'Dispositivo que detecta algo del entorno: luz, temperatura, movimiento, distancia.'};
const DEFINICIONES=[
["Computadora: máquina electrónica que recibe datos de entrada, los procesa siguiendo las instrucciones de un programa, los almacena y entrega resultados de salida. La forman el hardware y el software.",
"Hardware es la parte física que se toca: procesador, memoria, disco, pantalla y teclado. Software son los programas e instrucciones que le dicen al hardware qué hacer.",
"CPU o procesador central: circuito que ejecuta las instrucciones de los programas y realiza los cálculos. La NPU es un procesador especializado en tareas de inteligencia artificial.",
"GPU o tarjeta gráfica: procesador especializado en crear imágenes, video y gráficos 3D, y en acelerar cálculos paralelos como los de la IA.",
"Memoria RAM: memoria de trabajo temporal donde están los programas y datos en uso. Es rápida y se borra al apagar el equipo.",
"SSD: unidad de almacenamiento permanente sin partes móviles, mucho más rápida que el disco duro mecánico HDD. Guarda el sistema, programas y archivos.",
"Placa madre o tarjeta madre: circuito impreso principal donde se conectan y se comunican el procesador, la RAM, el almacenamiento, la tarjeta gráfica y los periféricos. Es la base que une todas las piezas.",
"Periféricos: dispositivos que se conectan a la computadora para entrar o sacar información: teclado, ratón, pantalla, impresora, cámara y audífonos.",
"Pantalla o monitor: dispositivo de salida que muestra imágenes y texto. La fuente de poder convierte la corriente de la pared en la energía que usan las piezas.",
"Comprar un equipo es elegir procesador, RAM y SSD según el uso y presupuesto. Cuidarlo es limpiarlo, no golpearlo, usar regulador de voltaje y actualizar el sistema."],
["Sistema operativo: programa principal que administra el hardware, permite usar los demás programas y sirve de puente entre la persona y la computadora. Ejemplos: Windows, Android, Linux.",
"Windows: sistema operativo de Microsoft para computadoras. Se maneja con ventanas, menú Inicio, barra de tareas y el Explorador de archivos.",
"Android es el sistema operativo de Google para celulares y tabletas. iOS es el de Apple para iPhone. Ambos se manejan con pantalla táctil y aplicaciones.",
"Linux: sistema operativo libre y gratuito, usado en servidores, computadoras y celulares. Tiene versiones llamadas distribuciones, como Ubuntu.",
"Archivo: conjunto de datos guardado con un nombre, como un documento o una foto. Carpeta: contenedor que organiza archivos y otras carpetas.",
"Programa o aplicación: conjunto de instrucciones que realiza una tarea, como escribir, navegar o editar fotos. Se instala y se desinstala.",
"Configuración: ajustes del equipo, como idioma, hora, pantalla, sonido, red y cuentas de usuario. Cambiarlos adapta el equipo a cada persona.",
"Actualización: mejora que corrige errores, cierra fallas de seguridad y agrega funciones. Debe instalarse para proteger el equipo.",
"Mantenimiento: limpieza de archivos temporales, desinstalar lo que no se usa, revisar el disco y el antivirus para que el equipo no se ponga lento.",
"Seguridad del sistema: uso de contraseñas, antivirus, actualizaciones y copias de seguridad para proteger el equipo y los datos."],
["Documento de texto: archivo creado en un procesador como Word o Google Docs para escribir cartas, oficios, informes y tareas con formato.",
"Formato de texto: apariencia de las letras: tipo de fuente, tamaño, negrita, cursiva, color y alineación. Sirve para que se lea mejor.",
"Párrafo: bloque de texto separado por un Enter. Estilo: formato guardado con nombre, como Título 1, que se aplica de una vez a muchos textos.",
"Tabla en un documento: filas y columnas que ordenan datos, como una lista de alumnos con sus notas. Cada cruce se llama celda.",
"Imagen en un documento: foto o gráfico insertado que ilustra el texto. Se puede cambiar su tamaño y su posición respecto al texto.",
"Carta u oficio: documento formal con lugar y fecha, destinatario, saludo, cuerpo, despedida y firma. Se usa para pedir o comunicar algo.",
"Currículum u hoja de vida: documento que resume datos personales, estudios y experiencia de una persona para buscar trabajo.",
"PDF: formato de documento que se ve igual en cualquier equipo y no se desordena. Ideal para enviar oficios, facturas y certificados.",
"Impresión: pasar el documento al papel con una impresora. Antes se revisa la vista previa, el tamaño de hoja y la orientación.",
"Documentos en la nube: archivos guardados en internet, como Google Drive, que se abren desde cualquier equipo y se comparten con otras personas."],
["Hoja de cálculo: programa como Excel o Google Sheets que trabaja con celdas en filas y columnas para hacer cálculos, listas y presupuestos.",
"Fórmula: operación escrita en una celda que empieza con =, por ejemplo =A1+B1. Calcula automáticamente cuando cambian los datos.",
"Función: fórmula ya preparada con nombre, como SUMA, PROMEDIO, MAX y MIN, que hace un cálculo sin escribirlo paso a paso.",
"Formato de número: manera de mostrar un valor: moneda, porcentaje, fecha o decimales. Cambia la apariencia, no el valor guardado.",
"Gráfico: dibujo que representa datos con barras, líneas o pastel, para entenderlos de un vistazo y compararlos.",
"Inventario: lista ordenada de productos con cantidad, precio y total. Sirve para controlar lo que hay en un negocio.",
"Factura: documento que detalla una venta: cliente, productos, cantidad, precio, impuesto y total a pagar.",
"Presupuesto: cálculo anticipado de ingresos y gastos. Sirve para saber si alcanza el dinero y en qué se va.",
"Tabla dinámica: herramienta que resume muchos datos agrupándolos, por ejemplo ventas por mes o por vendedor, sin hacer fórmulas.",
"Administración con hojas de cálculo: controlar ventas, gastos, clientes y deudas con listas y fórmulas para decidir mejor en un negocio."],
["Presentación: conjunto de diapositivas con texto e imágenes para exponer un tema ante un público, como en PowerPoint.",
"Diapositiva: cada lámina de una presentación. Debe llevar poco texto, letra grande y una idea principal por lámina.",
"Diseño gráfico: arte de comunicar con imágenes, colores y letras ordenadas, como afiches, logos y publicaciones.",
"Color y tipografía: el color transmite emociones y la tipografía es el estilo de letra. Combinarlos bien hace legible y atractivo un diseño.",
"Píxel: punto más pequeño de una imagen digital. Resolución: cantidad de píxeles; a más píxeles, imagen más nítida.",
"Editor de diseño: programa como Canva o Photoshop para crear afiches, editar fotos y quitar fondos con plantillas.",
"Video: secuencia de imágenes en movimiento con sonido. Editarlo es cortar, unir, poner texto, música y efectos.",
"Audio: sonido grabado, como voz o música. Se edita cortando silencios, subiendo volumen y mezclando pistas.",
"Publicación visual: imagen o video creado para redes sociales, con tamaño y mensaje pensado para que se entienda rápido.",
"Proyecto visual: trabajo final donde aplicas presentación, diseño o video para comunicar una idea completa."],
["Internet: red mundial que conecta millones de computadoras y redes entre sí para compartir información y servicios.",
"Navegador: programa para ver páginas web, como Chrome, Edge o Firefox. Tiene barra de direcciones, pestañas y marcadores.",
"Buscador: sitio como Google que encuentra páginas según palabras clave. Hay que elegir fuentes confiables, no la primera que salga.",
"Correo electrónico: servicio para enviar y recibir mensajes con archivos adjuntos usando una dirección como nombre@correo.com.",
"Nube: servidores de internet donde se guardan archivos y programas. No es el cielo: son computadoras de empresas como Google o Microsoft.",
"Google Drive: servicio de nube para guardar archivos, crear documentos y compartirlos con un enlace o con personas específicas.",
"Videollamada: comunicación en vivo con imagen y sonido por internet, como Zoom, Meet o WhatsApp. Necesita cámara, micrófono y buena conexión.",
"Compra en línea: adquirir productos por internet pagando con tarjeta o transferencia. Hay que verificar que la tienda sea confiable.",
"Trámite en línea: gestión hecha por internet sin ir a una oficina, como consultar multas, sacar turnos o pagar servicios.",
"Ciudadanía digital: usar internet con respeto, seguridad y responsabilidad: no difundir mentiras, cuidar datos y respetar a otros."],
["Red de computadoras: conjunto de equipos conectados para compartir internet, archivos e impresoras. Puede ser pequeña, como la de una casa.",
"Router: aparato que reparte el internet entre los equipos y crea la red WiFi. Switch: aparato que conecta varios equipos por cable en una red.",
"WiFi: conexión inalámbrica a la red usando ondas de radio. Tiene nombre de red y contraseña para que no entre cualquiera.",
"Dirección IP: número que identifica a cada equipo dentro de una red, como la dirección de una casa para recibir paquetes de datos.",
"Cable de red y fibra óptica: medios físicos que llevan los datos. La fibra usa luz, es más rápida y llega más lejos que el cobre.",
"Red del hogar: conexión de celulares, computadora, televisor e impresora al mismo router para compartir internet y archivos.",
"Compartir archivos en red: permitir que otros equipos de la misma red abran una carpeta o usen una impresora sin pasar por internet.",
"Velocidad de internet: cantidad de datos por segundo, medida en Mbps. Bajada es recibir y subida es enviar; no son lo mismo.",
"Problema de red: falla de conexión por router apagado, cable suelto, contraseña cambiada o saturación. Se revisa paso a paso.",
"Red 5G: quinta generación de red celular, más rápida y con menor demora que 4G, usada en celulares y dispositivos conectados."],
["Amenaza digital: cualquier peligro para los datos o el equipo, como virus, estafas, robo de cuentas o pérdida de archivos.",
"Malware: programa dañino creado para dañar, espiar o robar. Virus es un tipo de malware que se propaga infectando archivos.",
"Phishing: engaño con mensajes o páginas falsas que imitan a un banco o empresa para robar contraseñas y datos de tarjeta.",
"Contraseña: clave secreta que protege una cuenta. Debe ser larga, única para cada cuenta y no compartirse con nadie.",
"Doble verificación o 2FA: segundo paso de seguridad además de la contraseña, como un código al celular. Aunque roben la clave, no entran.",
"Cifrado: convertir datos en un código ilegible para que solo quien tiene la clave pueda leerlos. Protege mensajes y pagos.",
"Copia de seguridad o respaldo: duplicado de los archivos importantes guardado en otro lugar, para recuperarlos si se pierde el equipo.",
"Privacidad: derecho a controlar qué datos personales se comparten en internet y quién puede verlos.",
"Estafa en línea: engaño por internet para quitar dinero, como premios falsos, ventas falsas o suplantación de un familiar.",
"Protección familiar: reglas y controles para que niños y adultos usen internet seguros: horarios, filtros y hablar de los riesgos."],
["Algoritmo: serie ordenada de pasos para resolver un problema. Lógica de programación es pensar esos pasos antes de escribir código.",
"Variable: espacio con nombre donde un programa guarda un dato que puede cambiar, como edad = 20.",
"Tipo de dato: clase de valor que guarda una variable: texto, número entero, número decimal o verdadero/falso.",
"Condición: decisión en un programa con si-entonces: si se cumple algo, hace una acción; si no, hace otra.",
"Bucle o ciclo: repetición automática de instrucciones mientras se cumpla una condición, como contar del 1 al 100 sin escribirlo 100 veces.",
"Función: bloque de instrucciones con nombre que hace una tarea y se reutiliza llamándola, sin copiar el código.",
"Lista: colección ordenada de datos en una sola variable, como los nombres de los alumnos de un curso.",
"Error de programa o bug: falla que impide que el código funcione. Depurar es buscarlo y corregirlo paso a paso.",
"Programa útil: aplicación creada para resolver una tarea real, como calcular notas, llevar ventas o convertir moneda.",
"Proyecto Python: programa final hecho con variables, condiciones, bucles y funciones que resuelve un problema completo."],
["Web: servicio de páginas y sitios que funciona sobre internet y se ve con un navegador. Internet es la red; la web es uno de sus servicios.",
"HTML: lenguaje que estructura una página web con etiquetas: títulos, párrafos, imágenes, enlaces y botones. No es un lenguaje de programación.",
"Etiqueta HTML: instrucción entre < >, como <h1> para título o <p> para párrafo. Casi todas se abren y se cierran.",
"CSS: lenguaje que da diseño a la página: colores, tamaños, espacios y posiciones. HTML pone el contenido y CSS la apariencia.",
"Diseño responsive: página que se adapta sola al tamaño de pantalla del celular, tableta o computadora sin desordenarse.",
"JavaScript: lenguaje de programación que da vida a la página: botones que responden, cálculos, menús y mensajes sin recargar.",
"Formulario web: campos para que el usuario escriba datos, como nombre y correo, y los envíe con un botón.",
"Publicar una web: subir los archivos a un servidor de internet para que cualquier persona la abra con su dirección.",
"Dominio: nombre de la página, como tuacademia.com. Hosting: espacio en un servidor donde viven los archivos de la página.",
"Proyecto web: sitio final con HTML, CSS y JavaScript, publicado y funcionando para un negocio o tema real."],
["Base de datos: conjunto organizado de información guardada para buscarla, ordenarla y actualizarla rápido, como los alumnos de una academia.",
"Tabla: estructura de filas y columnas donde se guardan datos de un mismo tema, como la tabla de alumnos o de productos.",
"Registro es cada fila de una tabla, por ejemplo un alumno. Campo es cada columna, por ejemplo su nombre o su teléfono.",
"Clave primaria: campo que identifica sin repetir a cada registro, como la cédula o un código único. No puede haber dos iguales.",
"Relación: conexión entre tablas usando una clave, por ejemplo cada pago se relaciona con el alumno que pagó.",
"SQL: lenguaje para consultar y manejar bases de datos con órdenes escritas, como buscar, agregar o borrar registros.",
"SELECT pide datos y WHERE pone la condición: SELECT nombre FROM alumnos WHERE ciudad='Vinces' trae solo los de esa ciudad.",
"INSERT agrega un registro, UPDATE modifica uno existente y DELETE lo borra. Son las operaciones básicas junto a SELECT.",
"JOIN: unión de dos tablas en una consulta para ver datos combinados, como el nombre del alumno junto a sus pagos.",
"Proyecto SQL: base de datos final con tablas relacionadas y consultas que responden preguntas reales de un negocio."],
["Aplicación móvil o app: programa creado para celular o tableta que se descarga de una tienda y usa la pantalla táctil, cámara y GPS.",
"Android: sistema de Google presente en la mayoría de celulares. Sus apps se publican en Play Store.",
"iOS: sistema de Apple para iPhone. Sus apps se publican en App Store y pasan una revisión más estricta.",
"Interfaz de usuario: parte de la app que la persona ve y toca: botones, textos, imágenes y menús. Debe ser clara y fácil.",
"Navegación de una app: camino entre pantallas, como inicio, detalle y pago. Debe ser corto y sin callejones sin salida.",
"Datos en la app: información que la app guarda en el celular o en un servidor, como usuarios, pedidos y progreso.",
"Notificación: aviso que la app envía al celular aunque esté cerrada, como un mensaje nuevo o un recordatorio de pago.",
"Publicar en tiendas: subir la app a Play Store o App Store con su descripción, imágenes y revisión de la tienda.",
"App sin código: aplicación creada con plataformas visuales de arrastrar bloques, sin escribir programación, útil para negocios pequeños.",
"Proyecto app: aplicación final funcional con pantallas, datos y navegación, pensada para resolver una necesidad real."],
["Inteligencia artificial: rama de la informática que crea sistemas capaces de tareas que requieren inteligencia humana, como entender lenguaje o reconocer imágenes.",
"Dato: hecho suelto, como un número o una fecha. Información: datos ordenados con sentido, como un reporte de ventas del mes.",
"Algoritmo en IA: procedimiento matemático que la máquina sigue para aprender de los datos y tomar decisiones o hacer predicciones.",
"Aprendizaje automático o machine learning: la máquina aprende patrones de muchos ejemplos sin que le programen cada regla.",
"Chatbot: programa que conversa por texto o voz respondiendo preguntas, como un asistente de atención al cliente.",
"IA generativa: inteligencia artificial que crea contenido nuevo: texto, imágenes, audio o código, a partir de una instrucción.",
"Estadística: ciencia de recoger y analizar datos para sacar conclusiones, usando promedios, porcentajes y comparaciones.",
"Gráfico de datos: representación visual de números para descubrir tendencias, como qué mes se vendió más.",
"Ética de la IA: uso responsable de la inteligencia artificial: no engañar, cuidar datos personales y revisar sus errores.",
"Proyecto de datos: trabajo final donde recoges datos, los analizas y presentas conclusiones con gráficos."],
["Robótica: rama que diseña máquinas capaces de percibir su entorno y actuar, como brazos mecánicos o robots móviles.",
"Sensor: dispositivo que detecta algo del entorno y lo convierte en dato: luz, temperatura, distancia, movimiento o sonido.",
"Actuador: pieza que ejecuta una acción física al recibir una orden, como un motor que gira o una luz que se enciende.",
"Arduino: placa electrónica programable para crear proyectos con sensores y motores, muy usada para aprender robótica.",
"Internet de las cosas o IoT: objetos comunes conectados a internet, como focos, cámaras y refrigeradoras que se controlan desde el celular.",
"Casa inteligente: hogar con luces, cerraduras, cámaras y electrodomésticos conectados que se controlan por app o por voz.",
"Automatización: hacer que una tarea se realice sola con máquinas o programas, sin intervención humana constante.",
"Dron: aeronave sin piloto controlada a distancia o programada, usada para fotos, agricultura, vigilancia y entregas.",
"Industria 4.0: fábricas con robots, sensores e inteligencia artificial conectados, que producen y se controlan con datos en tiempo real.",
"Proyecto robótico: construcción final con sensores, actuadores y programa que cumple una tarea, como seguir una línea o regar plantas."],
["Marketing digital: promoción de productos o servicios por internet usando redes sociales, buscadores, correo y publicidad en línea.",
"Cliente y mercado: cliente es quien compra; mercado es el conjunto de posibles compradores de un producto en un lugar.",
"Red social: plataforma para conectar personas y publicar contenido, como Facebook, Instagram, TikTok y WhatsApp.",
"WhatsApp Business: versión de WhatsApp para negocios con catálogo de productos, respuestas rápidas y perfil comercial.",
"Comercio electrónico: venta de productos o servicios por internet, con pago en línea o transferencia y entrega al cliente.",
"Publicidad digital: anuncios pagados en redes o buscadores dirigidos a un público elegido por edad, ciudad e intereses.",
"Marca personal: imagen y reputación que una persona construye en internet con su trabajo y contenido.",
"Venta en línea: proceso completo de ofrecer, atender por chat, cobrar y entregar un producto vendido por internet.",
"Emprendimiento: creación de un negocio propio asumiendo riesgos, ofreciendo un producto o servicio que resuelve una necesidad.",
"Proyecto final: trabajo integrador donde aplicas informática, marketing y ventas para lanzar un negocio o servicio real."]];

const $=s=>document.querySelector(s), app=$('#app');
let db=JSON.parse(localStorage.getItem('academia2026')||'{"students":[],"progress":{},"current":null}');
const save=()=>localStorage.setItem('academia2026',JSON.stringify(db));
const me=()=>db.students.find(s=>s.username===db.current);
const pageId=(m,p)=>`m${m+1}-${p}`;
const approved=(m,p)=>db.current && db.progress[db.current]?.[pageId(m,p)]===3;
const moduleDoneCount=m=>Array.from({length:100},(_,p)=>approved(m,p)).filter(Boolean).length;
const moduleComplete=m=>moduleDoneCount(m)===100;
const paid=m=>!!me()?.paidModules?.includes('m'+(m+1));
function pageData(m,p){const u=Math.floor(p/10),e=p%10,tema=MODULES[m][3][u];return{unidad:u+1,tema,enfoque:ENFOQUES[e],titulo:`${tema}: ${ENFOQUES[e].toLowerCase()}`};}
function go(view){document.querySelectorAll('#menu button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));({inicio,modulos,manuales,progreso,certificado}[view]||inicio)();window.scrollTo(0,0);}
document.querySelectorAll('#menu button').forEach(b=>b.onclick=()=>go(b.dataset.view));
function inicio(){app.innerHTML=`<h1>Aprende informática paso a paso, con material 2026</h1>
<p>Un libro completo de informática: <b>15 módulos · 100 páginas por módulo</b> (1500 páginas), con figuras tipo libro, audio, videos de ejemplo, IA para dudas y mini quiz.</p>
<div class="anuncio">💵 Cada módulo cuesta solo $1. Primera clase gratis de introducción. Pagas el módulo, lo apruebas completo y pasas al siguiente.</div>
<div class="card"><h2>🎁 Clase gratis: Introducción a la Informática</h2>
<p><b>Concepto:</b> ${CONCEPTOS.computadora}</p><p>En esta clase ves el resumen de los 15 módulos: hardware, sistemas, ofimática, internet, redes, seguridad, programación, web, datos, apps, IA, robótica y marketing digital.</p>
<button class="big" onclick="claseGratis()">Ver la clase gratis</button></div>
<div class="card"><h2>Ya tengo usuario</h2><input id="loginUser" placeholder="Tu usuario"><button class="big" onclick="login()">Ingresar</button><p id="loginMsg"></p>
${me()?`<p class="ok">Ingresaste como ${me().name} (@${me().username})</p><button class="ghost" onclick="logout()">Salir / cambiar de usuario</button>`:''}</div>
<div class="card"><h2>Alumno nuevo</h2><input id="rName" placeholder="Nombre completo"><input id="rUser" placeholder="Crea tu usuario"><input id="rCity" placeholder="Ciudad"><input id="rContact" placeholder="WhatsApp">
<button class="big" onclick="register()">Registrarme</button><p class="muted">Tu cuenta queda pendiente hasta que el administrador la apruebe y active el módulo que pagaste (${PAY.banco} ${PAY.cuenta}).</p></div>`;}
window.login=()=>{const u=$('#loginUser').value.trim().toLowerCase();const s=db.students.find(x=>x.username===u);if(!s){$('#loginMsg').innerHTML='<span class="bad">Ese usuario no está registrado.</span>';return;}db.current=u;save();go('modulos');};
window.logout=()=>{db.current=null;save();inicio();};
window.register=()=>{const name=$('#rName').value.trim(),username=$('#rUser').value.trim().toLowerCase();if(!name||!username)return alert('Escribe nombre y usuario');if(db.students.some(s=>s.username===username))return alert('Ese usuario ya existe');db.students.push({name,username,city:$('#rCity').value,contact:$('#rContact').value,status:'pendiente',paidModules:[]});db.current=username;save();alert('Registro guardado. Queda pendiente de aprobación.');go('modulos');};
window.claseGratis=()=>{app.innerHTML=`<h1>Clase gratis: Introducción a la Informática</h1><div class="figura" style="background:#0b5d4e">💻</div><p class="pie">Figura: la computadora y sus partes. Entrada, proceso, almacenamiento y salida.</p>
<div class="concepto"><b>📌 Computadora:</b> ${CONCEPTOS.computadora}<br><b>Hardware:</b> ${CONCEPTOS.hardware}<br><b>Software:</b> ${CONCEPTOS.software}</div>
<h2>Lo que verás en los 15 módulos</h2><table>${MODULES.map((m,i)=>`<tr><td>Módulo ${i+1}</td><td>${m[0]}</td></tr>`).join('')}</table>
<p>La informática estudia cómo procesar información con computadoras. La computación aplica ese conocimiento para crear programas, redes, apps y sistemas que resuelven problemas reales.</p>
<button class="big" onclick="go('modulos')">Ver los módulos</button>`;};
function modulos(){app.innerHTML=`<h1>Módulos</h1><p class="muted">Cada módulo cuesta $1 y tiene 100 páginas. Aprueba completo un módulo para pasar al siguiente, que sigue bloqueado hasta pagarlo.</p><div class="grid">
${MODULES.map((m,i)=>{const done=moduleDoneCount(i);return`<div class="module" style="background:${m[2]}" onclick="openModule(${i})"><div style="font-size:40px">${m[1]}</div><b>Módulo ${i+1}: ${m[0]}</b><br><small>${paid(i)?'Pagado ✅':'🔒 $1'} · Aprobadas ${done}/100</small><div class="bar"><i style="width:${done}%"></i></div><small>${done===100?'🏅 Certificado listo':'100 páginas · 10 unidades'}</small></div>`}).join('')}</div>`;}
window.openModule=m=>{if(!db.current)return alert('Ingresa con tu usuario primero');if(m>0&&!moduleComplete(m-1))return alert(`🔒 Aprueba todo el Módulo ${m} para pasar a este. Te faltan ${100-moduleDoneCount(m-1)} páginas.`);if(!paid(m))return alert(`🔒 Este módulo cuesta $1. Paga a ${PAY.banco} ${PAY.cuenta} y avisa para que el administrador lo active.`);moduleIndex(m);};
function moduleIndex(m){app.innerHTML=`<h1>${MODULES[m][1]} Módulo ${m+1}: ${MODULES[m][0]}</h1><p>Aprobadas ${moduleDoneCount(m)}/100 ${moduleComplete(m)?'· 🏅 Certificado listo':''}</p>
<input id="search" placeholder="Buscar tema en las 100 páginas..." oninput="filterIndex(${m},this.value)"><div class="indice" id="indice">
${Array.from({length:100},(_,p)=>{const d=pageData(m,p);return`<button data-t="${d.titulo.toLowerCase()}" onclick="openPage(${m},${p})">${approved(m,p)?'✅':'📄'} Página ${p+1} · Unidad ${d.unidad}: ${d.titulo}</button>`}).join('')}</div>`;}
window.filterIndex=(m,q)=>document.querySelectorAll('#indice button').forEach(b=>b.style.display=b.dataset.t.includes(q.toLowerCase())?'block':'none');
window.openPage=(m,p)=>{const d=pageData(m,p),mod=MODULES[m];const concepto=DEFINICIONES[m][d.unidad-1];
app.innerHTML=`<p class="muted">Módulo ${m+1} · Unidad ${d.unidad} · Página ${p+1} de 100 ${approved(m,p)?'· ✅ Aprobada':''}</p><h1>${d.titulo}</h1>
<div class="figura" style="background:${mod[2]}">${mod[1]}</div><p class="pie">Figura: ${d.tema}. Observa las partes principales y relaciónalas con la teoría.</p>
<div class="concepto"><b>📌 Concepto y definición — ${d.tema}:</b> ${concepto}</div>
<h2>Teoría actualizada 2026</h2><p>${concepto}</p><p>En esta página lo estudias desde el enfoque de <b>${d.enfoque.toLowerCase()}</b>: primero la idea principal de <b>${d.tema}</b>, luego cómo se aplica en un equipo o trabajo real y finalmente qué errores debes evitar. No lo confundas con temas parecidos de otras unidades: cada concepto tiene su función propia dentro de ${mod[0]}.</p>
<table><tr><th>Parte</th><th>Qué significa</th></tr><tr><td>Tema</td><td>${d.tema}</td></tr><tr><td>Enfoque</td><td>${d.enfoque}</td></tr><tr><td>Uso real</td><td>Estudio, oficina, negocio y vida diaria en Ecuador</td></tr></table>
<h2>Ejemplo guiado</h2><ol><li>Identifica el problema o tarea de ${d.tema.toLowerCase()}.</li><li>Aplica los pasos en orden, sin saltarte ninguno.</li><li>Comprueba el resultado.</li><li>Guarda tu trabajo y anota lo aprendido.</li></ol>
<div class="card video"><h3>🎬 Video ejemplo</h3><div class="scene" id="scene">${mod[1]}</div><p id="subtitle">Toca reproducir para ver el ejemplo paso a paso.</p><button class="big" onclick="playVideo('${d.tema}')">▶ Reproducir</button></div>
<div class="card flash"><h3>🃏 Toca la tarjeta</h3><div id="flash" onclick="this.textContent=this.dataset.b" data-b="${concepto}">${d.tema}<br><small>Toca para ver la definición</small></div></div>
<button class="ghost" onclick="speakPage(${m},${p})">🔊 Escuchar esta página</button>
<div class="card quiz"><h2>Mini quiz</h2>${quizHtml(m,p)}<button class="big" onclick="grade(${m},${p})">Responder y aprobar</button><p id="gradeMsg"></p></div>
<div class="pager"><button class="ghost" ${p===0?'disabled':''} onclick="openPage(${m},${p-1})">← Anterior</button><button class="ghost" onclick="moduleIndex(${m})">Índice</button><button class="ghost" ${p===99?'disabled':''} onclick="openPage(${m},${p+1})">Siguiente →</button></div>`;window.scrollTo(0,0);};
function quizHtml(m,p){const d=pageData(m,p);const qs=[[`Según el concepto de esta página, ¿de qué trata ${d.tema}?`,[DEFINICIONES[m][d.unidad-1],'De un tema de otra materia sin relación','No tiene definición'],0],[`¿Qué debes hacer primero?`,['Saltar los pasos','Entender la idea principal','Apagar el equipo'],1],[`Una página se aprueba con...`,['1 de 3','2 de 3','3 de 3 en el quiz'],2]];
return qs.map((q,i)=>`<p><b>${i+1}. ${q[0]}</b></p>`+q[1].map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${o}</label>`).join('')).join('');}
window.grade=(m,p)=>{const answers=[0,1,2];let score=0;answers.forEach((a,i)=>{if(document.querySelector(`input[name=q${i}]:checked`)?.value==a)score++;});
db.progress[db.current]=db.progress[db.current]||{};db.progress[db.current][pageId(m,p)]=score;save();
$('#gradeMsg').innerHTML=score===3?'<span class="ok">🎉 ¡Página aprobada con 3/3!</span>':'<span class="bad">Sin aprobar: sacaste '+score+'/3. Inténtalo de nuevo.</span>';
if(score===3&&moduleComplete(m))setTimeout(()=>alert(`🏅 ¡Módulo ${m+1} terminado! Tu certificado está listo en la sección Certificado.`),300);};
window.playVideo=tema=>{const pasos=['1. Identifica la tarea','2. Aplica los pasos en orden','3. Comprueba el resultado','4. Guarda tu trabajo'];let i=0;const t=setInterval(()=>{$('#subtitle').textContent=pasos[i]+' — '+tema;$('#scene').textContent=['🎯','🛠️','✅','💾'][i];i++;if(i>=pasos.length)clearInterval(t);},1400);};
window.speakPage=(m,p)=>{const d=pageData(m,p);speechSynthesis.speak(new SpeechSynthesisUtterance(`${d.titulo}. ${d.tema}. Enfoque: ${d.enfoque}.`));};
function manuales(){app.innerHTML=`<h1>Manuales</h1>${MODULES.map((m,i)=>`<div class="card"><b>${m[1]} Módulo ${i+1}: ${m[0]}</b><p class="muted">Unidades: ${m[3].join(' · ')}</p></div>`).join('')}`;}
function progreso(){if(!me()){app.innerHTML='<h1>Mi progreso</h1><p>Ingresa con tu usuario en Inicio.</p>';return;}
app.innerHTML=`<h1>Mi progreso</h1><p>${me().name} (@${me().username})</p>${MODULES.map((m,i)=>`<div class="card"><b>Módulo ${i+1}: ${m[0]}</b> — ${moduleDoneCount(i)}/100<div class="bar" style="background:#e5ddc8"><i style="width:${moduleDoneCount(i)}%"></i></div></div>`).join('')}`;}
function certificado(){if(!me()){app.innerHTML='<h1>Certificado</h1><p>Ingresa con tu usuario para ver tus certificados con tu nombre.</p>';return;}
app.innerHTML=`<h1>Certificados por módulo</h1>${MODULES.map((m,i)=>`<div class="card"><b>Módulo ${i+1}: ${m[0]}</b><p>${moduleComplete(i)?'🏅 Certificado listo':`Te faltan ${100-moduleDoneCount(i)} páginas para tu certificado de este módulo`}</p>${moduleComplete(i)?`<button class="big" onclick="verCert(${i})">Ver certificado</button>`:''}</div>`).join('')}
${MODULES.every((_,i)=>moduleComplete(i))?`<button class="big" onclick="verCert(-1)">🏆 Ver certificado final de los 15 módulos</button>`:''}`;}
window.verCert=m=>{app.innerHTML=`<div class="cert"><div style="font-size:52px">🏅</div><h1>Certificado de aprobación</h1><p>La Academia de Informática certifica que</p><p class="nombre">${me().name}</p><p>${m===-1?'aprobó los 15 módulos (1500 páginas) de Informática 2026':`aprobó el Módulo ${m+1}: ${MODULES[m][0]} (100 páginas)`}</p><p>${new Date().toLocaleDateString('es-EC',{day:'numeric',month:'long',year:'numeric'})}</p><p>______________________<br>Academia de Informática</p></div><button class="ghost" onclick="go('certificado')">Volver</button>`;};
/* Administrador: en hosting real validar en el servidor, no solo aquí */
$('#adminBtn').onclick=()=>{app.innerHTML=`<h1>Ingreso del administrador</h1><div class="card"><label>Usuario</label><input id="aUser"><label>Contraseña</label><input id="aPass" type="password"><button class="big" onclick="adminLogin()">Entrar</button><p id="aMsg"></p><button class="ghost" onclick="go('inicio')">Volver</button></div>`;};
window.adminLogin=()=>{if($('#aUser').value==='admin'&&$('#aPass').value==='Felix2026')adminPanel();else $('#aMsg').innerHTML='<span class="bad">Usuario o contraseña incorrectos</span>';};
function adminPanel(){app.innerHTML=`<h1>Panel del administrador</h1><p>Alumnos: ${db.students.length}</p>${db.students.map((s,si)=>`<div class="card"><b>${s.name}</b> @${s.username} · ${s.city||''} · ${s.contact||''}<br>Estado: ${s.status}<br>
<button class="ghost" onclick="approveStudent(${si})">✅ Aprobar alumno</button>
<div>${MODULES.map((m,i)=>`<button class="ghost" style="margin:3px" onclick="toggleModule(${si},${i})">${s.paidModules?.includes('m'+(i+1))?'✅':'🔒'} Módulo ${i+1}</button>`).join('')}</div></div>`).join('')||'<p>Todavía no hay alumnos registrados.</p>'}
<button class="ghost" onclick="go('inicio')">Cerrar sesión</button>`;}
window.approveStudent=si=>{db.students[si].status='aprobado';save();adminPanel();};
window.toggleModule=(si,m)=>{const s=db.students[si];s.paidModules=s.paidModules||[];const id='m'+(m+1);s.paidModules=s.paidModules.includes(id)?s.paidModules.filter(x=>x!==id):[...s.paidModules,id];save();adminPanel();};
/* IA de dudas: conocimiento por ramas */
const IA={relatividad:'Teoría de Einstein: el espacio y el tiempo no son absolutos; dependen del observador y de la velocidad. Nada viaja más rápido que la luz. Ejemplo: los satélites GPS corrigen su reloj por relatividad.',gravedad:'Fuerza que atrae los cuerpos con masa. Por eso caen las cosas y la Luna gira alrededor de la Tierra.',evolucion:'Las especies cambian con el tiempo por variación y selección natural, como explicó Darwin.',adn:'Molécula que guarda las instrucciones de los seres vivos, como un manual de construcción del cuerpo.',atomo:'Unidad básica de la materia: núcleo con protones y neutrones, y electrones alrededor.',celula:'Unidad básica de la vida. Todo ser vivo está formado por células.',...CONCEPTOS};
let lastTopic='';
function aiAnswer(q){q=q.toLowerCase();
const pct=q.match(/(\d+(?:\.\d+)?)\s*%\s*de\s*(\d+(?:\.\d+)?)/);if(pct)return`Paso a paso: ${pct[1]}% de ${pct[2]} = ${pct[2]} × ${pct[1]} ÷ 100 = <b>${(pct[2]*pct[1]/100)}</b>.`;
const op=q.match(/([\d.]+)\s*([+\-*/x])\s*([\d.]+)/);if(op){const a=+op[1],b=+op[3],r={'+':a+b,'-':a-b,'*':a*b,'x':a*b,'/':b?a/b:'no se puede dividir para cero'}[op[2]];return`${a} ${op[2]} ${b} = <b>${r}</b>.`;}
if(q.includes('otro ejemplo')&&lastTopic)return`Otro ejemplo de ${lastTopic}: míralo en tu vida diaria, identifica sus partes y para qué sirve cada una.`;
for(const k in IA){if(q.includes(k)){lastTopic=k;return`<b>${k[0].toUpperCase()+k.slice(1)}:</b> ${IA[k]}<br><br>Ejemplo: piensa dónde lo ves en tu casa, tu celular o tu trabajo, y qué pasaría si no existiera.`;}}
if(q.includes('explícame fácil')||q.includes('explicame facil'))return'Dime el tema y te lo explico como para un niño, con un ejemplo de la vida real.';
return'Puedo ayudarte con informática, ciencias y teorías, matemáticas, inglés, historia, negocios y estudio. Pregúntame por ejemplo: “¿Qué es la gravedad?”, “¿Qué es una variable?” o “¿Cuánto es el 15% de 80?”. Si es de noticias de hoy, eso no lo sé porque no estoy conectada a internet.';}
const aiChat=$('#aiChat');$('#aiFab').onclick=()=>aiChat.classList.toggle('hidden');$('#aiClose').onclick=()=>aiChat.classList.add('hidden');
function aiSend(text){$('#aiMsgs').innerHTML+=`<div class="msg me">${text}</div><div class="msg">🤖 ${aiAnswer(text)}</div>`;$('#aiMsgs').scrollTop=99999;}
$('#aiForm').onsubmit=e=>{e.preventDefault();const v=$('#aiInput').value.trim();if(v)aiSend(v);$('#aiInput').value='';};
document.querySelectorAll('.ai-quick button').forEach(b=>b.onclick=()=>aiSend(b.dataset.q));
inicio();
