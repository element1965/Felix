const page = String.raw`<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Felix · Демо</title>
<style>
:root{color-scheme:light;--ink:#30263d;--muted:#62566b;--paper:#fff9f2;--card:#fffdf9;--line:#e5d9e9;--green:#5a3882;--soft:#eee4fa}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top left,#ffe7cf,transparent 34rem),radial-gradient(ellipse at 95% 12%,#ede0ff,transparent 36rem),var(--paper);color:var(--ink);font:1rem/1.55 system-ui,sans-serif}header,main,footer{width:min(100% - 2rem,55rem);margin:auto}header{padding:1.65rem 0 .9rem;display:flex;align-items:center;justify-content:space-between;gap:1rem}.logo{font:700 1.65rem/1 Georgia,serif}.brand{min-width:0;display:grid;gap:.32rem}.brand-note{font-size:.9rem;line-height:1.3;color:var(--muted)}.badge{flex-shrink:0;color:var(--green);border:1px solid #d4bce6;border-radius:99rem;padding:.25rem .65rem;font-size:.85rem}.nav{display:flex;gap:.5rem;flex-wrap:wrap;margin:.38rem 0 1rem}.nav button{background:transparent;color:var(--ink);border:1px solid var(--line)}.nav button[aria-pressed=true],.primary{background:var(--green);color:white;border-color:var(--green)}.card{padding:clamp(1.15rem,5vw,2.8rem);border:1px solid var(--line);border-radius:1.25rem;background:var(--card);box-shadow:0 .6rem 2.5rem #233a2610}.tag,.sub,small{font-size:.9rem;color:var(--muted)}.tag{font-weight:650;letter-spacing:.04em;margin:0 0 .6rem}h1,h2,p,blockquote{margin:0 0 .85rem}h1{font:500 clamp(2.2rem,7vw,3.5rem)/1.04 Georgia,serif;letter-spacing:-.045em}h2{font:500 1.6rem/1.16 Georgia,serif}blockquote{font:500 clamp(1.5rem,4.8vw,2.2rem)/1.18 Georgia,serif;border-left:2px solid #b89ad6;padding-left:1rem;color:var(--green)}blockquote small{display:block;margin-top:.45rem;font:400 .9rem system-ui}.choices{display:flex;flex-wrap:wrap;gap:.55rem;margin:.85rem 0}.choices button,button.ghost{background:#f5eefc;color:var(--green);border-color:#d9c8e9}button{border:1px solid var(--green);cursor:pointer;border-radius:.63rem;padding:.65rem .85rem;font:650 .93rem/1.3 system-ui;min-height:44px;max-width:100%;white-space:normal}button:hover:not(:disabled){filter:brightness(.94)}button:disabled{opacity:.54;cursor:not-allowed}button:focus-visible,textarea:focus-visible,a:focus-visible{outline:2px solid #8053a4;outline-offset:3px}[hidden]{display:none!important}.log{display:grid;gap:.55rem;margin:.85rem 0}.bubble{border:1px solid var(--line);border-radius:.75rem;background:#fff9ef;padding:.65rem .9rem;max-width:88%;white-space:pre-wrap}.bubble.user{justify-self:end;background:var(--soft);border-color:#d8c2ed}.bubble b{display:block;color:var(--green);font-size:.78rem;margin-bottom:.2rem}.roles,.results{display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:.65rem;margin:.75rem 0}.tile{border:1px solid var(--line);background:#faf4ff;border-radius:.75rem;padding:.85rem}.tile b{display:block}textarea{display:block;width:100%;margin:.35rem 0 .8rem;background:white;color:var(--ink);border:1px solid #bdacc9;border-radius:.55rem;font:inherit;padding:.7rem;min-height:5rem;resize:vertical}label{font-weight:650}.progress{color:var(--green);font-weight:650;margin-bottom:1rem}hr{border:0;border-top:1px solid var(--line);margin:1rem 0}footer{padding:.8rem 0 1.4rem}footer p{color:var(--muted);font-size:.9rem}.approved{color:var(--green);font-weight:650}
.voices{border-top:1px solid var(--line);margin-top:1.3rem;padding-top:.65rem}.voices summary{cursor:pointer;color:var(--green);font-weight:650;padding:.35rem 0;line-height:1.5}.voices summary:focus-visible{outline:2px solid #8053a4;outline-offset:3px}.voices ul{margin:.7rem 0 0;padding:0;list-style:none;display:grid;gap:.75rem}.voices li{border-left:2px solid #d4bce6;padding-left:.75rem}.voices li p{margin:0 0 .16rem}.voices a{font-size:.9rem;color:var(--green);text-underline-offset:2px}

.faq{margin:1rem 0 0}.faq h2{margin-bottom:.4rem}.faq details+details{border-top:1px solid var(--line)}.faq summary{cursor:pointer;font-weight:650;padding:.75rem 0;color:var(--green)}.faq details p{margin:0 0 .85rem;color:var(--muted);max-width:66ch}.faq summary:focus-visible,.source-link:focus-visible{outline:2px solid #8053a4;outline-offset:3px}.source-link{color:var(--green);font-weight:650}.logo{color:var(--green)}.nav button:not([aria-pressed=true]){background:#ffffff80}@media(max-width:26rem){header{gap:.65rem}.badge{font-size:.75rem}.brand-note{font-size:.84rem}}
</style></head>
<body><header><div class="brand"><span class="logo">Felix</span><span class="brand-note">на основе методологии Феликса Шмиделя</span></div><span class="badge">Закрытое демо</span></header>
<main>
<nav class="nav" aria-label="Режимы Felix"><button id="fTab" aria-pressed="true" aria-controls="felix">Личный разговор</button><button id="mTab" aria-pressed="false" aria-controls="mega">Мегашер</button></nav>
<section id="felix" class="card" aria-labelledby="fTitle">
<h1 id="fTitle" tabindex="-1">Личный разговор</h1>
<p>Привет, я Феликс, твой ИИ-собеседник. Я помогу тебе разобраться в твоих переживаниях и надеюсь, что наш разговор будет тебе полезен.</p><p>О чём тебе хочется поговорить?</p>
<div id="chat" class="log" aria-live="polite"></div>
<div class="choices" id="topics" aria-label="Примеры реплик"><button data-topic="friend">Мы перестали общаться</button><button data-topic="letter">Я снова переделываю письмо</button><button data-topic="about">Кто ты?</button></div>
<div class="choices" id="follow" aria-label="Варианты ответа" hidden><button id="agree"></button><button id="disagree">Нет, для меня это другое</button><button class="ghost" id="resetFelix">Начать сначала</button></div>
<div class="choices" id="nextMode" hidden><button class="primary" id="goM">Перейти в режим Мегашера</button></div>
<p class="sub">Здесь можно пройти готовые примеры. Ответы написаны заранее: это не разговор с моделью.</p>
</section>
<section id="mega" class="card" aria-labelledby="mTitle" hidden>
<h1 id="mTitle" tabindex="-1">Мегашер</h1>
<div id="mStart">
<p>Я не судья, не адвокат и не арбитр. Я Мегашер. Я помогу тебе найти примирение с другими.</p>
<div class="choices"><button id="begin" class="primary">Начать пример</button></div>
<p class="sub">Это отдельный разговор. Переписка из личного режима сюда не переносится.</p>
<p class="sub">Вымышленная история: двое друзей перестали разговаривать. Никому не отправляются реальные приглашения.</p>

</div>
<div id="mFlow" hidden>
<p id="step" class="progress"></p>
<div id="init">
<h2>Сначала говорит тот, кто обратился</h2>
<div class="log"><div class="bubble user"><b>Алексей</b>После ссоры я перестал писать Нине. Мне кажется, она меня даже не услышала.</div><div class="bubble"><b>Мегашер</b>Может быть, прежде чем решать, кто прав, тебе важно, чтобы Нина услышала, как ты воспринял тот разговор. Ты сейчас хочешь именно этого или чего-то другого?</div></div>
<div class="choices"><button id="invite" class="primary">Пригласить Нину в демо</button><button id="keep" class="ghost">Пока не приглашать</button></div><p class="sub" id="startNote" aria-live="polite"></p>
</div>
<div id="people" hidden>
<h2>Два отдельных разговора</h2><p class="sub">В демо ты можешь по очереди сыграть обе роли. В рабочей версии другой участник не видит этот кабинет.</p>
<div class="roles"><button id="asA" class="ghost">Открыть кабинет Алексея</button><button id="asB" class="ghost">Открыть кабинет Нины</button></div>
<div id="room" hidden><hr><h2 id="roomTitle"></h2><div class="log"><div class="bubble user"><b id="person"></b><span id="privateLine"></span></div><div class="bubble"><b>Мегашер</b><span id="privateReply"></span></div></div>
<label for="approvedText">Что можно передать другому участнику?</label><textarea id="approvedText" maxlength="350" aria-describedby="roomStatus"></textarea><div class="choices"><button id="share" class="primary">Разрешаю передать этот текст</button><button id="withhold" class="ghost">Оставить у себя</button></div><p id="roomStatus" class="sub" aria-live="polite"></p></div>
<div class="choices"><button id="showResult" class="primary">Посмотреть общую часть</button><button id="again" class="ghost">Начать заново</button></div>
</div>
<div id="outcome" hidden>
<h2>Что готово к общему разговору</h2><p class="sub">Здесь появляются только фразы, которые участники разрешили передать.</p><div class="results" id="sharedLines"></div><div class="tile"><b>Возможный следующий шаг</b><span id="suggestion"></span></div>
<div class="choices"><button class="primary" id="backRooms">Вернуться в кабинеты</button><button class="ghost" id="home">Начать заново</button></div>
</div>
</div>
</section>
<section class="card faq" aria-labelledby="faq-title">
<h2 id="faq-title">Частые вопросы <small>(FAQ)</small></h2>
<details><summary>Что такое Felix?</summary><p>Это ИИ-собеседник на основе методологии Феликса Шмиделя. В личном разговоре он помогает разобраться в переживаниях и предлагает взглянуть на них по-другому. Он не ставит диагнозы.</p></details>
<details><summary>Чем отличается режим Мегашера?</summary><p>Это тот же Felix, но с общей целью для нескольких людей: помочь им найти примирение, когда разговор между ними не получается. Он беседует с каждым отдельно и не решает, кто прав.</p></details>
<details><summary>Увидит ли другой участник мой разговор?</summary><p>В рабочем режиме у каждого будет свой кабинет. Личная переписка не переносится в Мегашер, а другому участнику можно передать только конкретную фразу, на которую ты дал согласие.</p></details>
<details><summary>Есть ли границы у помощи Felix?</summary><p>Он помогает отличить желание защитить себя или добиться справедливости от намерения причинить вред. Если человек настаивает на причинении вреда, Felix объясняет, почему не может помочь таким путём, и советует обсудить это с психиатром.</p></details>
<details><summary>Что сейчас можно попробовать?</summary><p>В закрытом демо можно переключаться между режимами и пройти вымышленные примеры. Здесь пока нет живых ответов и приглашений. Пожалуйста, не вводи в демо личные сведения.</p></details>
</section>
</main><footer><p>Вымышленные ситуации. Демо не отправляет сообщения и не сохраняет введённый текст после закрытия или обновления страницы.</p></footer>
<script>
'use strict';
const $ = id => document.getElementById(id);
const samples = {
 friend:{user:'Мы с другом перестали общаться, и я не понимаю, почему меня это так задело.', first:'Может быть, ты скучаешь не только по самому общению. Тебе могло быть важно, что этот человек сам хотел быть рядом. Это похоже на твоё переживание?', agree:'Да, мне важно было чувствовать, что я ему нужен', yes:'Ты заметил важную разницу: тебе не просто не хватает встреч, тебе не хватает взаимности. Когда ты об этом думаешь, чего тебе хочется сейчас: понять, что произошло, или дать себе время?', no:'Тогда не будем держаться за эту версию. Если вспомнить момент, когда стало особенно больно, что именно тогда оказалось для тебя важным?'},
 letter:{user:'Я опять переделываю письмо. Оно и так понятно, но никак не могу закончить.',first:'Письмо уже понятно, но тебе всё ещё хочется что-то поправить. Может быть, ты правишь его не ради ещё одной ясной фразы, а чтобы почувствовать уверенность, что тебя не поймут неправильно?',agree:'Да, я боюсь, что меня поймут неправильно',yes:'Тогда вопрос не только в тексте. Какого именно прочтения ты боишься? Это можно проверить отдельно от того, насколько хорошо написано письмо.',no:'Понятно, эта версия не про тебя. Что ты надеешься почувствовать после последней правки, чего пока нет?'},
 about:{user:'Кто ты и чем ты можешь помочь?',first:'Я ИИ-собеседник. Я опираюсь на методологию Феликса Шмиделя: предлагаю возможные объяснения переживаний, а ты проверяешь, что тебе подходит. Я не ставлю диагнозы и не решаю за тебя.'}
};
function bubble(who, str) {
 const node=document.createElement('div');node.className='bubble'+(who==='Ты'?' user':'');
 const b=document.createElement('b');b.textContent=who;node.append(b,document.createTextNode(str));$('chat').append(node);
}
let active=null;
function mode(m){const f=m==='f';$('felix').hidden=!f;$('mega').hidden=f;$('fTab').setAttribute('aria-pressed',String(f));$('mTab').setAttribute('aria-pressed',String(!f));}
function resetF(){active=null;$('chat').replaceChildren();$('topics').hidden=false;$('follow').hidden=true;$('nextMode').hidden=true;}
$('topics').querySelectorAll('[data-topic]').forEach(btn=>btn.onclick=()=>{active=samples[btn.dataset.topic];bubble('Ты',active.user);bubble('Феликс',active.first);$('topics').hidden=Boolean(active.agree);$('follow').hidden=!active.agree;$('nextMode').hidden=false;if(active.agree){$('agree').textContent=active.agree;$('agree').hidden=false;$('disagree').hidden=false;}});
function continueF(yes){if(!active?.agree)return;bubble('Ты',yes?active.agree:'Нет, для меня это другое.');bubble('Феликс',yes?active.yes:active.no);$('agree').hidden=true;$('disagree').hidden=true;$('nextMode').hidden=false;}
$('agree').onclick=()=>continueF(true);$('disagree').onclick=()=>continueF(false);$('resetFelix').onclick=resetF;$('fTab').onclick=()=>mode('f');$('mTab').onclick=()=>mode('m');$('goM').onclick=()=>{mode('m');$('mTitle').focus();};
const actors={
 a:{name:'Алексей',private:'Я боюсь написать первым: мне кажется, это будет выглядеть как признание, что я во всём виноват.',reply:'Может быть, тебе хочется снова поговорить, но не хочется, чтобы первый шаг приняли за признание вины. Что ты хотел бы сказать Нине своими словами?',draft:'Я хотел бы спокойно поговорить о том, как каждый из нас понял тот разговор.'},
 b:{name:'Нина',private:'Я тоже скучаю, но мне трудно признаться, насколько меня задели его слова.',reply:'Похоже, тебе одновременно не хватает общения и важно не оставлять обиду без внимания. Что из этого тебе хочется сейчас сказать Алексею?',draft:'Я готова поговорить, если мы оба сможем рассказать, что нас задело, и выслушать друг друга.'}
};
let current=null;let approved={};let drafts={};
function mStage(which){for (const k of ['init','people','outcome'])$(k).hidden=k!==which;$('step').textContent={init:'1 / 3 · Первый разговор',people:'2 / 3 · Личные кабинеты',outcome:'3 / 3 · Только согласованное'}[which];}
function resetM(){current=null;approved={};drafts={};$('mStart').hidden=false;$('mFlow').hidden=true;$('room').hidden=true;$('privateLine').textContent='';$('privateReply').textContent='';$('approvedText').value='';$('sharedLines').replaceChildren();$('startNote').textContent='';}
$('begin').onclick=()=>{$('mStart').hidden=true;$('mFlow').hidden=false;mStage('init');$('invite').focus();};
$('invite').onclick=()=>{mStage('people');$('asA').focus();};
$('keep').onclick=()=>$('startNote').textContent='Хорошо. Приглашение не отправлено. Можно вернуться к этому позже.';
$('again').onclick=$('home').onclick=resetM;
function statusM(){$('roomStatus').textContent=approved[current]?'Эта фраза разрешена к передаче. Остальной разговор остаётся в этом кабинете.':'Пока ничего не разрешено передавать.';}
function openRoom(id){current=id;const person=actors[id];$('room').hidden=false;$('roomTitle').textContent='Кабинет: '+person.name;$('person').textContent=person.name;$('privateLine').textContent=person.private;$('privateReply').textContent=person.reply;$('approvedText').value=drafts[id]??person.draft;statusM();$('approvedText').focus();}
$('asA').onclick=()=>openRoom('a');$('asB').onclick=()=>openRoom('b');
$('approvedText').oninput=()=>{if(!current)return;drafts[current]=$('approvedText').value;delete approved[current];statusM();};
$('share').onclick=()=>{if(!current)return;const v=$('approvedText').value.trim();if(!v){$('roomStatus').textContent='Впиши фразу или оставь разговор закрытым.';return;}approved[current]=v;statusM();};
$('withhold').onclick=()=>{if(current)delete approved[current];statusM();};
$('showResult').onclick=()=>{mStage('outcome');$('sharedLines').replaceChildren();for(const id of ['a','b']){const el=document.createElement('div');el.className='tile';const name=document.createElement('b');name.textContent=actors[id].name;const line=document.createElement('span');line.textContent=approved[id]||'Пока ничего не разрешено передавать.';el.append(name,line);$('sharedLines').append(el);}
 const defaultPair=approved.a===actors.a.draft&&approved.b===actors.b.draft;
 $('suggestion').textContent=defaultPair?'Вы оба готовы поговорить, если каждый сможет договорить. Можно начать с одного вопроса: «Как ты понял тот разговор?»':approved.a&&approved.b?'Обе фразы разрешены к передаче. Это ещё не означает, что вы согласны. В этом демо новые фразы не анализируются.':'Пока нельзя говорить о согласии: не оба участника разрешили передать свои слова. Можно продолжить личные разговоры или ничего не предпринимать.';
 $('backRooms').focus();};
$('backRooms').onclick=()=>mStage('people');
</script></body></html>
`;
export default {
  fetch(request) {
    const url=new URL(request.url);
    const headers={'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer','content-security-policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'"};
    if(url.pathname!=='/'||!['GET','HEAD'].includes(request.method))return new Response('Not found',{status:404,headers:{'cache-control':'no-store'}});
    return new Response(request.method==='HEAD'?null:page,{headers});
  }
};
