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
<div class="card"><h2>Alumno nuevo: inscríbete y deposita aquí mismo</h2><input id="rName" placeholder="Nombre completo"><input id="rUser" placeholder="Crea tu usuario"><input id="rCity" placeholder="Ciudad"><input id="rContact" placeholder="WhatsApp">
<div class="anuncio">💵 Deposita $1 del Módulo 1 para inscribirte<br>${PAY.banco}<br>Cuenta: <span id="cuentaDep">${PAY.cuenta}</span> <button class="ghost" type="button" onclick="navigator.clipboard&&navigator.clipboard.writeText('${PAY.cuenta}');alert('Cuenta copiada: ${PAY.cuenta}')">Copiar cuenta</button><br><small>Sin depósito no se completa la inscripción.</small></div>
<label>Módulo que pagas</label><select id="rModule">${MODULES.map((m,i)=>`<option value="${i}">Módulo ${i+1}: ${m[0]} — $1</option>`).join('')}</select>
<input id="rDepositor" placeholder="Nombre de quien hizo el depósito">
<input id="rReceipt" placeholder="N.º de comprobante / referencia del depósito">
<label style="display:block;margin:10px 0"><input type="checkbox" id="rPaid" style="width:auto"> Ya deposité los $1 a la cuenta indicada</label>
<button class="big" onclick="register()">Deposité, completar mi inscripción</button><p class="muted">Tu cuenta queda pendiente hasta que el administrador verifique tu depósito y active tu módulo.</p></div>`;}
window.login=()=>{const u=$('#loginUser').value.trim().toLowerCase();const s=db.students.find(x=>x.username===u);if(!s){$('#loginMsg').innerHTML='<span class="bad">Ese usuario no está registrado.</span>';return;}db.current=u;save();go('modulos');};
window.logout=()=>{db.current=null;save();inicio();};
window.register=()=>{const name=$('#rName').value.trim(),username=$('#rUser').value.trim().toLowerCase(),depositor=$('#rDepositor').value.trim(),receipt=$('#rReceipt').value.trim(),mod=+$('#rModule').value;
if(!name||!username)return alert('Escribe nombre y usuario');
if(!$('#rPaid').checked)return alert('Primero deposita los $1 y marca la casilla: Ya deposité');
if(!depositor||!receipt)return alert('Escribe quién depositó y el N.º de comprobante para verificar tu pago');
if(db.students.some(s=>s.username===username))return alert('Ese usuario ya existe');
db.students.push({name,username,city:$('#rCity').value,contact:$('#rContact').value,status:'pendiente de verificar depósito',paidModules:[],deposit:{module:mod+1,amount:1,bank:PAY.banco,account:PAY.cuenta,depositor,receipt,date:new Date().toISOString()}});
db.current=username;save();alert('Inscripción recibida con tu depósito del Módulo '+(mod+1)+'. El administrador verifica el comprobante y te activa el módulo.');go('modulos');};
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
window.openPage=(m,p)=>{const d=pageData(m,p),mod=MODULES[m];const key=Object.keys(CONCEPTOS).find(k=>d.tema.toLowerCase().includes(k));
app.innerHTML=`<p class="muted">Módulo ${m+1} · Unidad ${d.unidad} · Página ${p+1} de 100 ${approved(m,p)?'· ✅ Aprobada':''}</p><h1>${d.titulo}</h1>
<div class="figura" style="background:${mod[2]}">${mod[1]}</div><p class="pie">Figura: ${d.tema}. Observa las partes principales y relaciónalas con la teoría.</p>
<div class="concepto"><b>📌 Concepto y definición — ${d.tema}:</b> ${key?CONCEPTOS[key]:`Tema central de la Unidad ${d.unidad} del módulo ${mod[0]}, explicado de forma ordenada y sin mezclarlo con otras materias.`}</div>
<h2>Teoría actualizada 2026</h2><p>En esta página estudias <b>${d.tema}</b> desde el enfoque de <b>${d.enfoque.toLowerCase()}</b>. Primero entiende la idea principal, luego cómo se aplica en un equipo o trabajo real y finalmente qué errores debes evitar. En 2026 este tema se usa junto con la nube, el celular y la inteligencia artificial, pero la base sigue siendo la misma: datos de entrada, proceso ordenado y un resultado útil.</p>
<table><tr><th>Parte</th><th>Qué significa</th></tr><tr><td>Tema</td><td>${d.tema}</td></tr><tr><td>Enfoque</td><td>${d.enfoque}</td></tr><tr><td>Uso real</td><td>Estudio, oficina, negocio y vida diaria en Ecuador</td></tr></table>
<h2>Ejemplo guiado</h2><ol><li>Identifica el problema o tarea de ${d.tema.toLowerCase()}.</li><li>Aplica los pasos en orden, sin saltarte ninguno.</li><li>Comprueba el resultado.</li><li>Guarda tu trabajo y anota lo aprendido.</li></ol>
<div class="card video"><h3>🎬 Video ejemplo</h3><div class="scene" id="scene">${mod[1]}</div><p id="subtitle">Toca reproducir para ver el ejemplo paso a paso.</p><button class="big" onclick="playVideo('${d.tema}')">▶ Reproducir</button></div>
<div class="card flash"><h3>🃏 Toca la tarjeta</h3><div id="flash" onclick="this.textContent=this.dataset.b" data-b="${key?CONCEPTOS[key]:d.tema+' — '+d.enfoque}">${d.tema}<br><small>Toca para ver la definición</small></div></div>
<button class="ghost" onclick="speakPage(${m},${p})">🔊 Escuchar esta página</button>
<div class="card quiz"><h2>Mini quiz</h2>${quizHtml(m,p)}<button class="big" onclick="grade(${m},${p})">Responder y aprobar</button><p id="gradeMsg"></p></div>
<div class="pager"><button class="ghost" ${p===0?'disabled':''} onclick="openPage(${m},${p-1})">← Anterior</button><button class="ghost" onclick="moduleIndex(${m})">Índice</button><button class="ghost" ${p===99?'disabled':''} onclick="openPage(${m},${p+1})">Siguiente →</button></div>`;window.scrollTo(0,0);};
function quizHtml(m,p){const d=pageData(m,p);const qs=[[`¿Cuál es el tema de esta página?`,[d.tema,'Un tema de otra materia','Ninguno'],0],[`¿Qué debes hacer primero?`,['Saltar los pasos','Entender la idea principal','Apagar el equipo'],1],[`Una página se aprueba con...`,['1 de 3','2 de 3','3 de 3 en el quiz'],2]];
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
app.innerHTML=`<h1>Certificados por módulo</h1>${MODULES.map((m,i)=>`<div class="card"><b>Módulo ${i+1}: ${m[0]}</b><p>${moduleComplete(i)?'🏅 Certificado listo':`Te faltan ${100-moduleDoneCount(i)} páginas para tu certificado de este módulo`}</p>${moduleComplete(i)?`<button class="big" onclick="verCert(${i})">Ver e imprimir certificado</button>`:''}</div>`).join('')}
${MODULES.every((_,i)=>moduleComplete(i))?`<button class="big" onclick="verCert(-1)">🏆 Ver certificado final de los 15 módulos</button>`:''}`;}
window.verCert=m=>{app.innerHTML=`<div class="cert" id="certPrint"><div style="font-size:52px">🏅</div><h1>Certificado de aprobación</h1><p>La Academia de Informática certifica que</p><p class="nombre">${me().name}</p><p>${m===-1?'aprobó los 15 módulos (1500 páginas) de Informática 2026':`aprobó el Módulo ${m+1}: ${MODULES[m][0]} (100 páginas)`}</p><p>${new Date().toLocaleDateString('es-EC',{day:'numeric',month:'long',year:'numeric'})}</p><p>______________________<br>Academia de Informática</p></div><button class="big no-print" onclick="window.print()">🖨️ Imprimir mi certificado</button><button class="ghost no-print" onclick="go('certificado')">Volver</button>`;};
/* Administrador: en hosting real validar en el servidor, no solo aquí */
$('#adminBtn').onclick=()=>{app.innerHTML=`<h1>Ingreso del administrador</h1><div class="card"><label>Usuario</label><input id="aUser"><label>Contraseña</label><input id="aPass" type="password"><button class="big" onclick="adminLogin()">Entrar</button><p id="aMsg"></p><button class="ghost" onclick="go('inicio')">Volver</button></div>`;};
window.adminLogin=()=>{if($('#aUser').value==='admin'&&$('#aPass').value==='Felix2026')adminPanel();else $('#aMsg').innerHTML='<span class="bad">Usuario o contraseña incorrectos</span>';};
function adminPanel(){app.innerHTML=`<h1>Panel del administrador</h1><p>Alumnos: ${db.students.length}</p>${db.students.map((s,si)=>`<div class="card"><b>${s.name}</b> @${s.username} · ${s.city||''} · ${s.contact||''}<br>Estado: ${s.status}<br>${s.deposit?`💵 Depósito: Módulo ${s.deposit.module} · $${s.deposit.amount} · ${s.deposit.bank} ${s.deposit.account}<br>Depositante: ${s.deposit.depositor} · Comprobante: <b>${s.deposit.receipt}</b><br>`:''}
<button class="ghost" onclick="approveStudent(${si})">✅ Verificar depósito y activar módulo</button>
<div>${MODULES.map((m,i)=>`<button class="ghost" style="margin:3px" onclick="toggleModule(${si},${i})">${s.paidModules?.includes('m'+(i+1))?'✅':'🔒'} Módulo ${i+1}</button>`).join('')}</div></div>`).join('')||'<p>Todavía no hay alumnos registrados.</p>'}
<button class="ghost" onclick="go('inicio')">Cerrar sesión</button>`;}
window.approveStudent=si=>{const s=db.students[si];s.status='aprobado';s.paidModules=s.paidModules||[];if(s.deposit){const id='m'+s.deposit.module;if(!s.paidModules.includes(id))s.paidModules.push(id);}save();adminPanel();};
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
