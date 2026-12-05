const initial={"title": "Reto: Herramientas Digitales, IA y Ciudadanía Digital", "subject": "Unidades III y IV", "intro": "¡Examen Unidad 3 y 4! Responde las 17 preguntas sobre herramientas digitales, inteligencia artificial y ciudadanía digital. ¡Demuestra lo que sabes y vuelvete millonario!", "minutes": 15, "points": 10, "questions": [{"type": "choice", "text": "¿Cuál es el propósito principal de las herramientas digitales para la productividad?", "options": ["Facilitar tareas y organizar el trabajo", "Reemplazar todos los dispositivos físicos", "Evitar la comunicación entre usuarios", "Eliminar la necesidad de almacenar información"], "correct": 0}, {"type": "choice", "text": "¿Qué ventaja ofrece el almacenamiento en la nube?", "options": ["Guardar archivos únicamente en una computadora", "Acceder a archivos desde distintos dispositivos con internet", "Impedir compartir documentos", "Eliminar automáticamente documentos antiguos"], "correct": 1}, {"type": "choice", "text": "Un estudiante necesita presentar información de manera visual, breve y atractiva. ¿Qué recurso digital es el más adecuado?", "options": ["Una base de datos", "Un archivo comprimido", "Una infografía", "Una carpeta compartida"], "correct": 2}, {"type": "choice", "text": "¿Qué es la Inteligencia Artificial?", "options": ["Un programa que únicamente almacena documentos", "Una tecnología que permite a sistemas realizar tareas asociadas con capacidades inteligentes", "Un dispositivo que funciona sin electricidad", "Una red social para compartir fotografías"], "correct": 1}, {"type": "choice", "text": "¿Cuál actividad es un ejemplo de IA generativa?", "options": ["Crear un texto o una imagen a partir de instrucciones", "Guardar una fotografía en una memoria USB", "Cambiar el nombre de una carpeta", "Conectar una computadora a un proyector"], "correct": 0}, {"type": "choice", "text": "¿Qué característica debe tener un buen prompt?", "options": ["Ser lo más corto posible, sin contexto", "Incluir instrucciones claras, contexto y objetivo", "Evitar explicar lo que se necesita", "Solicitar siempre una respuesta de una sola palabra"], "correct": 1}, {"type": "multi", "text": "¿Cuáles son prácticas adecuadas al utilizar IA para aprender y trabajar? Selecciona todas las opciones correctas.", "options": ["Verificar la información que proporciona", "Utilizarla como apoyo para generar ideas", "Copiar todas sus respuestas sin revisarlas", "Revisar y adaptar el contenido a la tarea"], "correct": [0, 1, 3]}, {"type": "choice", "text": "¿Qué significa actuar con ética digital?", "options": ["Compartir información privada de otras personas", "Utilizar internet respetando a las personas y sus derechos", "Publicar cualquier contenido sin verificarlo", "Utilizar cuentas ajenas sin permiso"], "correct": 1}, {"type": "choice", "text": "¿Qué acción ayuda a proteger la privacidad y los datos personales?", "options": ["Publicar contraseñas en redes sociales", "Compartir la ubicación con cualquier persona", "Configurar quién puede ver la información personal", "Utilizar la misma contraseña en todos los servicios"], "correct": 2}, {"type": "choice", "text": "¿Qué es una contraseña segura?", "options": ["Una combinación robusta y difícil de adivinar", "El nombre y fecha de nacimiento del usuario", "La palabra 123456", "El mismo nombre de usuario"], "correct": 0}, {"type": "choice", "text": "¿Qué es el phishing?", "options": ["Una herramienta para editar fotografías", "Un intento de engaño para obtener información confidencial", "Un sistema para guardar archivos en la nube", "Una técnica para mejorar la velocidad de internet"], "correct": 1}, {"type": "choice", "text": "¿Qué protege el derecho de autor?", "options": ["La velocidad de conexión a internet", "La propiedad de los dispositivos electrónicos", "Las obras originales creadas por una persona", "El número de seguidores de una cuenta"], "correct": 2}, {"type": "choice", "text": "Un alumno utiliza una imagen encontrada en internet para su proyecto. ¿Qué debería hacer para respetar la propiedad intelectual?", "options": ["Atribuir la autoría y revisar las condiciones de uso", "Eliminar el nombre del autor original", "Afirmar que él creó la imagen", "Publicarla sin revisar sus condiciones de uso"], "correct": 0}, {"type": "choice", "text": "¿Cuál es una conducta ética al utilizar IA en una tarea escolar?", "options": ["Presentar todo el contenido generado como propio sin revisarlo", "Utilizarla como apoyo, verificar la información y reconocer su uso cuando corresponda", "Solicitarle que invente fuentes bibliográficas", "Utilizarla para copiar trabajos de otros estudiantes"], "correct": 1}, {"type": "truefalse", "text": "La huella digital está formada por los rastros de información y actividad que una persona deja al utilizar internet.", "options": ["Verdadero", "Falso"], "correct": 0}, {"type": "truefalse", "text": "Toda la información que proporciona una herramienta de IA es verdadera y puede utilizarse sin verificarla.", "options": ["Verdadero", "Falso"], "correct": 1}, {"type": "choice", "text": "¿Qué acción contribuye a construir una ciudadanía digital responsable?", "options": ["Difundir rumores sin comprobarlos", "Publicar fotografías de otras personas sin considerar su consentimiento", "Participar respetuosamente y compartir información confiable", "Utilizar perfiles falsos para acosar a otros usuarios"], "correct": 2}]};
let draft=JSON.parse(JSON.stringify(initial)),exam=null,idx=0,score=0,answers=[],selected=null,multi=[],locked=false,remaining=0,timer=null,start=0;
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function show(id){document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));$(id).classList.add('active');scrollTo(0,0)}
function initEditor(){$('title').value=draft.title;$('subject').value=draft.subject;$('intro').value=draft.intro;$('minutes').value=draft.minutes;$('points').value=draft.points;renderEditor()}
function renderEditor(){let qs=draft.questions;$('count').textContent=qs.length+' preguntas';$('questions').innerHTML=qs.map((q,i)=>`<div class="card"><div class="row"><b>Pregunta ${i+1}</b><button class="secondary" onclick="removeQ(${i})">Eliminar ✕</button></div><div class="field"><label>Enunciado</label><textarea onchange="qedit(${i},'text',this.value)">${esc(q.text)}</textarea></div>${['choice','multi','truefalse'].includes(q.type)?`<div class="muted small">${q.type==='multi'?'Marca todas las respuestas correctas':'Marca la respuesta correcta'}</div>${q.options.map((o,j)=>`<div class="opt"><input type="${q.type==='multi'?'checkbox':'radio'}" name="correct${i}" ${q.type==='multi'?((q.correct||[]).includes(j)?'checked':''):(q.correct===j?'checked':'')} onchange="${q.type==='multi'?`toggleCorrect(${i},${j},this.checked)`:`qedit(${i},'correct',${j})`}"><input type="text" value="${esc(o)}" onchange="optionEdit(${i},${j},this.value)" ${q.type==='truefalse'?'readonly':''}></div>`).join('')}${q.type!=='truefalse'?`<button class="secondary" onclick="addOption(${i})">＋ Opción</button>`:''}`:''}</div>`).join('')}
function qedit(i,k,v){draft.questions[i][k]=v}function optionEdit(i,j,v){draft.questions[i].options[j]=v}function toggleCorrect(i,j,on){let a=draft.questions[i].correct||[];draft.questions[i].correct=on?[...new Set([...a,j])]:a.filter(x=>x!==j)}
function addQ(type){draft.questions.push({type,text:'',options:type==='truefalse'?['Verdadero','Falso']:['','','',''],correct:type==='multi'?[]:0});renderEditor()}
function addOption(i){draft.questions[i].options.push('');renderEditor()}function removeQ(i){draft.questions.splice(i,1);renderEditor()}
function collect(){return {...draft,title:$('title').value,subject:$('subject').value,intro:$('intro').value,minutes:Math.max(0,Number($('minutes').value)||0),points:Math.max(1,Number($('points').value)||10)}}
function valid(e){if(!e.questions.length){alert('Agrega preguntas.');return false}for(let i=0;i<e.questions.length;i++){let q=e.questions[i];if(!q.text.trim()){alert('Falta el enunciado de la pregunta '+(i+1));return false}if(['choice','multi','truefalse'].includes(q.type)){if(q.options.filter(x=>x.trim()).length<2||(q.type==='multi'?!q.correct.length:!q.options[q.correct]?.trim())){alert('Revisa opciones y clave de la pregunta '+(i+1));return false}}}return true}
function enc(o){
  const bytes=new TextEncoder().encode(JSON.stringify(o));
  let binary='';
  bytes.forEach(byte=>binary+=String.fromCharCode(byte));
  return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function dec(s){
  s=String(s||'').trim().replace(/-/g,'+').replace(/_/g,'/');
  while(s.length%4)s+='=';
  const binary=atob(s);
  const bytes=Uint8Array.from(binary,ch=>ch.charCodeAt(0));
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
function createLink(){
  const e=collect();
  if(!valid(e))return;
  // GitHub Pages project site: keep the repository path and open the student page.
  const studentUrl=new URL('./estudiante.html',window.location.href);
  studentUrl.hash='quiz='+enc(e);
  $('link').value=studentUrl.href;
  $('linkbox').classList.remove('hidden');
  $('linkmsg').textContent='Enlace listo. Abre la vista del estudiante para comprobarlo antes de compartir.';
}
async function copyLink(){try{await navigator.clipboard.writeText($('link').value);$('linkmsg').textContent='Enlace copiado.'}catch(e){$('link').select();document.execCommand('copy');$('linkmsg').textContent='Selecciona y copia el enlace.'}}
function previewLink(){if($('link').value)window.open($('link').value,'_blank','noopener');}
function exportExam(){let e=collect();if(!valid(e))return;let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:'application/json'}));a.href=u;a.download='Examen_Herramientas_Digitales_IA.json';a.click();URL.revokeObjectURL(u)}
function importExam(ev){let f=ev.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{draft=JSON.parse(r.result);initEditor()}catch(e){alert('Archivo JSON no válido.')}};r.readAsText(f)}
function loadLink(){
  try{
    const raw=location.hash.startsWith('#')?location.hash.slice(1):location.hash;
    const match=raw.match(/(?:^|&)quiz=([^&]+)/);
    if(!match)return false;
    exam=dec(decodeURIComponent(match[1]));
    if(!validQuiet(exam))throw new Error('Estructura del examen incompleta');
    $('joinTitle').textContent=exam.title||'Reto del Millón';
    $('joinIntro').textContent=exam.intro||'Responde las preguntas del examen.';
    $('joinTime').textContent='01:30 por pregunta';
    $('joinCount').textContent=exam.questions.length;
    show('join');
    return true;
  }catch(e){
    console.error('No se pudo cargar el examen desde el enlace:',e);
    $('joinTitle').textContent='Enlace de examen no válido';
    $('joinIntro').textContent='Solicita al docente que genere nuevamente el enlace desde la página publicada en GitHub Pages.';
    $('joinTime').textContent='—';
    $('joinCount').textContent='—';
    show('join');
    return true;
  }
}
function validQuiet(e){
  if(!e||!Array.isArray(e.questions)||e.questions.length===0)return false;
  return e.questions.every(q=>{
    if(!q||typeof q.text!=='string'||!q.text.trim())return false;
    if(!['choice','multi','truefalse'].includes(q.type))return false;
    if(!Array.isArray(q.options)||q.options.length<2)return false;
    if(q.type==='multi')return Array.isArray(q.correct)&&q.correct.length>0&&q.correct.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length);
    return Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length;
  });
}
function startGame(){
  if(!$('student').value.trim()){alert('Escribe tu nombre.');return}
  idx=0;score=0;answers=[];remaining=90;start=Date.now();
  $('playTitle').textContent=exam.title;$('playSubject').textContent=exam.subject;
  show('play');renderQ();startQuestionTimer();
}
function updateClock(){$('clock').textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');if(remaining<=30)$('clock').style.color='#ff8c9e'}
function renderQ(){locked=false;selected=null;multi=[];let q=exam.questions[idx];$('counter').textContent=`Pregunta ${idx+1} de ${exam.questions.length}`;$('pct').textContent=Math.round(idx/exam.questions.length*100)+'%';$('progress').style.width=idx/exam.questions.length*100+'%';$('feedback').classList.add('hidden');$('check').classList.remove('hidden');$('next').classList.add('hidden');$('qarea').innerHTML=`<h2>${esc(q.text)}</h2>`+q.options.map((o,j)=>`<button class="answer" data-n="${j}" onclick="${q.type==='multi'?'togglePick(this)':'pick(this)'}">${String.fromCharCode(65+j)}. ${esc(o)} ${q.type==='multi'?'<small>(puedes marcar varias)</small>':''}</button>`).join('');if($('scorelive'))$('scorelive').textContent=score}
function pick(el){document.querySelectorAll('.answer').forEach(x=>x.classList.remove('selected'));el.classList.add('selected');selected=Number(el.dataset.n)}
function togglePick(el){let n=Number(el.dataset.n);if(multi.includes(n)){multi=multi.filter(x=>x!==n);el.classList.remove('selected')}else{multi.push(n);el.classList.add('selected')}}
function checkAnswer(){if(locked)return;let q=exam.questions[idx],ok=false,given='';if(q.type==='multi'){if(!multi.length){alert('Marca al menos una opción.');return}let a=[...q.correct].sort(),b=[...multi].sort();ok=a.length===b.length&&a.every((v,i)=>v===b[i]);given=multi.map(i=>q.options[i]).join('; ')}else{if(selected===null){alert('Selecciona una respuesta.');return}ok=selected===q.correct;given=q.options[selected]}if(ok)score+=exam.points;let expected=q.type==='multi'?q.correct.map(i=>q.options[i]).join('; '):q.options[q.correct];answers.push({text:q.text,ok,given,expected});locked=true;$('feedback').className='feedback '+(ok?'good':'bad');$('feedback').innerHTML=(ok?'✅ ¡Correcto!':'❌ Respuesta incorrecta.')+(ok?'':`<br><small>Respuesta esperada: ${esc(expected)}</small>`);$('check').classList.add('hidden');$('next').classList.remove('hidden');$('next').textContent=idx===exam.questions.length-1?'Ver resultados →':'Siguiente →'}
function nextQ(){idx++;if(idx>=exam.questions.length)finish(false);else renderQ()}
function finish(timeUp){clearInterval(timer);let correct=answers.filter(x=>x.ok).length,total=exam.questions.length,percent=Math.round(correct/total*100),secs=Math.round((Date.now()-start)/1000);show('result');$('rtitle').textContent=exam.title;$('rsubject').textContent=exam.subject;$('rscore').textContent=score+' puntos';$('grade').textContent=`${correct}/${total} correctas · Calificación ${(percent/10).toFixed(1)}/10 · ${percent}%`+(timeUp?' · Tiempo agotado':'');$('right').textContent=correct;$('wrong').textContent=total-correct;$('rname').textContent=$('student').value;$('rdate').textContent=new Date().toLocaleString('es-MX');$('elapsed').textContent=Math.floor(secs/60)+' min '+secs%60+' s';$('review').innerHTML=answers.map((a,i)=>`<div class="card"><b>${i+1}. ${esc(a.text)}</b><p>${a.skipped?'⏭ Pasada':(a.ok?'✅ Correcta':'❌ Incorrecta')}</p><p class="muted small">Tu respuesta: ${esc(a.given)}</p>${a.ok||a.skipped?'':`<p>Respuesta correcta: ${esc(a.expected)}</p>`}</div>`).join('');saveRank({name:$('student').value,score,percent,date:Date.now()});renderRank()}
function rankKey(){return 'gameexam_rank_'+(exam.title||'quiz').toLowerCase().replace(/[^a-z0-9]+/g,'_')}
function saveRank(x){let a=[];try{a=JSON.parse(localStorage.getItem(rankKey())||'[]')}catch(e){}a.push(x);a.sort((x,y)=>y.score-x.score||y.percent-x.percent||x.date-y.date);localStorage.setItem(rankKey(),JSON.stringify(a.slice(0,30)))}
function renderRank(){let a=[];try{a=JSON.parse(localStorage.getItem(rankKey())||'[]')}catch(e){}$('ranking').innerHTML=a.length?a.slice(0,10).map((x,i)=>`<div class="rank"><b>${i+1}.</b><span>${esc(x.name)}</span><b>${x.score} pts</b></div>`).join(''):'Todavía no hay resultados guardados en este dispositivo.'}
window.addEventListener('load',()=>{
  if(loadLink()) return;
  if($('editor')) {
    initEditor();
  } else {
    show('join');
    $('joinTitle').textContent='Examen pendiente';
    $('joinIntro').textContent='Solicita a tu docente el enlace del examen para ingresar al concurso.';
    $('joinTime').textContent='01:30 por pregunta';
    $('joinCount').textContent='—';
  }
});

// ---- Dinero acumulado y comodines del concurso ----
const prizeSteps = [1000,2000,3000,5000,8000,12000,20000,30000,50000,75000,100000,150000,250000,400000,600000,800000,1000000];
let used5050=false, usedAudience=false, usedSkip=false;
const moneyFmt=n=>'$'+Number(n||0).toLocaleString('es-MX')+' MXN';
function currentPrize(){
  const correct=answers.filter(a=>a.ok).length;
  return prizeSteps[Math.max(0,Math.min(correct-1,prizeSteps.length-1))]||0;
}
function drawLadder(){
  const host=$('ladder'); if(!host || !exam) return;
  const correct=answers.filter(a=>a.ok).length;
  const earned=correct?prizeSteps[Math.min(correct-1,prizeSteps.length-1)]:0;
  if($('moneyTotal'))$('moneyTotal').textContent=moneyFmt(earned);
  host.innerHTML=prizeSteps.slice(0,exam.questions.length).map((amount,i)=>{
    const level=i+1, cls=level===correct+1?'current':(level<=correct?'done':'');
    return `<div class="ladder-step ${cls}"><span>Respuesta ${level}</span><b>${moneyFmt(amount)}</b></div>`;
  }).join('');
}
function resetLifelines(){
  used5050=false;usedAudience=false;usedSkip=false;
  ['life5050','lifeAudience','lifeSkip'].forEach(id=>{if($(id))$(id).disabled=false});
}
function use5050(){
  if(used5050||locked)return;
  const q=exam.questions[idx];
  if(q.type==='multi'){alert('El comodín 50:50 está disponible para preguntas de una sola respuesta.');return}
  used5050=true;$('life5050').disabled=true;
  const wrong=q.options.map((_,i)=>i).filter(i=>i!==q.correct);
  wrong.sort(()=>Math.random()-.5).slice(0,Math.max(0,wrong.length-1)).forEach(i=>{
    const b=document.querySelector(`.answer[data-n="${i}"]`);if(b){b.disabled=true;b.classList.add('lifeline-removed');b.style.visibility='hidden'}
  });
}
function useAudience(){
  if(usedAudience||locked)return;
  usedAudience=true;$('lifeAudience').disabled=true;
  const q=exam.questions[idx],correct=Array.isArray(q.correct)?q.correct[0]:q.correct;
  const weights=q.options.map((_,i)=>i===correct?58+Math.floor(Math.random()*23):5+Math.floor(Math.random()*10));
  const sum=weights.reduce((a,b)=>a+b,0),pct=weights.map(x=>Math.round(x/sum*100));
  $('audienceBars').innerHTML=q.options.map((o,i)=>`<div class="audience-row"><div class="audience-option"><b>${String.fromCharCode(65+i)}.</b> ${esc(o)}</div><div class="audience-track"><div class="audience-fill" style="width:${pct[i]}%"></div></div><strong>${pct[i]}%</strong></div>`).join('');
  $('audienceModal').classList.remove('hidden');
}
function closeAudience(){$('audienceModal').classList.add('hidden')}
function useSkip(){
  if(usedSkip||locked)return;
  usedSkip=true;$('lifeSkip').disabled=true;
  answers.push({text:exam.questions[idx].text,ok:false,given:'Pregunta pasada con comodín',expected:'No evaluada',skipped:true});
  $('feedback').className='feedback';$('feedback').textContent='⏭ Has pasado esta pregunta. No se suma dinero en este nivel.';
  locked=true;$('check').classList.add('hidden');$('next').classList.remove('hidden');
  $('next').textContent=idx===exam.questions.length-1?'Ver resultados →':'Continuar →';
  drawLadder();
}
const oldStartGame=startGame;
startGame=function(){
  resetLifelines();
  oldStartGame();
  if($('play').classList.contains('active'))drawLadder();
};
const oldRenderQ=renderQ;
renderQ=function(){oldRenderQ();drawLadder();};
const oldCheckAnswer=checkAnswer;
checkAnswer=function(){oldCheckAnswer();drawLadder();};
const oldNextQ=nextQ;
nextQ=function(){oldNextQ();drawLadder();};
const oldFinish=finish;
finish=function(timeUp){
  oldFinish(timeUp);
  const correct=answers.filter(a=>a.ok).length;
  const earned=correct?prizeSteps[Math.min(correct-1,prizeSteps.length-1)]:0;
  const note=document.createElement('div');
  note.className='final-prize';
  note.innerHTML=`<div class="final-prize-kicker">🎄 PREMIO NAVIDEÑO SIMBÓLICO</div><div class="final-prize-amount">${moneyFmt(earned)}</div><p>${correct} respuesta(s) correcta(s) · ¡Este es el monto que has acumulado en el concurso!</p><small>La cantidad es parte del juego y no representa un premio económico real.</small>`;
  const grade=$('grade');if(grade&&!grade.dataset.prize){grade.after(note);grade.dataset.prize='1';}
  drawLadder();
};


// Cronómetro individual: 90 segundos por pregunta.
function startQuestionTimer(){
  clearInterval(timer);
  remaining=90;
  if($('clock')){$('clock').style.color='';updateClock();}
  timer=setInterval(()=>{
    if(locked){clearInterval(timer);return;}
    remaining--;
    updateClock();
    if(remaining<=0)timeOutQuestion();
  },1000);
}
function timeOutQuestion(){
  clearInterval(timer);
  if(locked)return;
  const q=exam.questions[idx];
  const expected=q.type==='multi'?q.correct.map(i=>q.options[i]).join('; '):q.options[q.correct];
  answers.push({text:q.text,ok:false,given:'Tiempo agotado',expected,timeOut:true});
  locked=true;
  $('feedback').className='feedback bad';
  $('feedback').innerHTML='⏰ ¡Se acabó el tiempo! Esta pregunta cuenta como incorrecta.';
  $('check').classList.add('hidden');
  $('next').classList.remove('hidden');
  $('next').textContent=idx===exam.questions.length-1?'Ver resultados →':'Continuar →';
  drawLadder();
}

// Detener el reloj al confirmar respuesta o utilizar el comodín de pasar.
const checkAnswerWithTimer=checkAnswer;
checkAnswer=function(){checkAnswerWithTimer();if(locked)clearInterval(timer);drawLadder();};

const nextQWithTimer=nextQ;
nextQ=function(){
  clearInterval(timer);
  nextQWithTimer();
  if(idx<exam.questions.length && $('play').classList.contains('active'))startQuestionTimer();
  drawLadder();
};

// Si se utiliza el comodín de pasar, detener el reloj.
const useSkipWithTimer=useSkip;
useSkip=function(){useSkipWithTimer();if(locked)clearInterval(timer);};
