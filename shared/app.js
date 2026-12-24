(function(){'use strict';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const config=window.COURSE_CONFIG;if(!config)return;
const key='motaalemsmart-course-'+config.id+'-v1';
let saved={completed:[],current:0,quiz:{}};
try{saved=Object.assign(saved,JSON.parse(localStorage.getItem(key)||'{}'))}catch(e){}
const lessons=config.lessons||[];let current=Math.min(saved.current||0,lessons.length-1);
const list=$('#lesson-list'),content=$('#lesson-content'),fill=$('#progress-fill'),pct=$('#progress-percent');
function persist(){try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){}}
function progress(){const n=saved.completed.length;const p=lessons.length?Math.round(n/lessons.length*100):0;if(fill)fill.style.width=p+'%';if(pct)pct.textContent=p+'%';$$('.lesson-link').forEach((b,i)=>{b.classList.toggle('active',i===current);b.classList.toggle('done',saved.completed.includes(i));});}
function renderList(){if(!list)return;list.innerHTML='';lessons.forEach((l,i)=>{const b=document.createElement('button');b.className='lesson-link';b.type='button';b.textContent=(i+1)+'. '+l.title;b.addEventListener('click',()=>show(i));list.appendChild(b)});progress()}
function show(i){current=i;saved.current=i;persist();const l=lessons[i];if(!l||!content)return;
let html='<div class="lesson-kicker">الدرس '+(i+1)+' من '+lessons.length+'</div><h2>'+l.title+'</h2>'+l.body;
if(l.practice)html+='<section class="practice-card"><h3>✦ تطبيق عملي</h3>'+l.practice+'</section>';
if(l.quiz){const q=l.quiz;const qid='q'+i;html+='<section class="quiz-card"><div class="quiz-question">'+q.question+'</div>'+q.options.map((o,j)=>'<label class="quiz-option"><input type="radio" name="'+qid+'" value="'+j+'"> '+o+'</label>').join('')+'<button class="action-btn" id="check-answer" type="button">تحقق من الإجابة</button><div id="quiz-feedback" class="feedback" aria-live="polite"></div></section>'}
html+='<div class="lesson-actions"><button class="action-btn secondary" id="prev-lesson" '+(i===0?'disabled':'')+'>الدرس السابق</button><button class="action-btn" id="complete-lesson">'+(saved.completed.includes(i)?'تم إكمال الدرس ✓':'إكمال الدرس')+'</button><button class="action-btn secondary" id="next-lesson" '+(i===lessons.length-1?'disabled':'')+'>الدرس التالي ←</button></div>';
content.innerHTML=html;$('#prev-lesson').onclick=()=>show(i-1);$('#next-lesson').onclick=()=>show(i+1);$('#complete-lesson').onclick=()=>{if(!saved.completed.includes(i))saved.completed.push(i);persist();progress();$('#complete-lesson').textContent='تم إكمال الدرس ✓';};if(l.quiz)$('#check-answer').onclick=()=>{const chosen=$('input[name="q'+i+'"]:checked',content),fb=$('#quiz-feedback');if(!chosen){fb.textContent='اختر إجابة أولًا.';fb.className='feedback bad';return}const ok=Number(chosen.value)===l.quiz.answer;saved.quiz[i]=ok;persist();fb.textContent=ok?'إجابة صحيحة! أحسنت.':(l.quiz.explain||'ليست الإجابة الصحيحة، حاول مرة أخرى.');fb.className='feedback '+(ok?'good':'bad')};progress();content.scrollIntoView({behavior:'smooth',block:'start'});}
renderList();show(current);
})();