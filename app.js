const tabs=[...document.querySelectorAll('[data-tab]')];const panels=[...document.querySelectorAll('.panel')];tabs.forEach(button=>button.addEventListener('click',()=>{tabs.forEach(b=>{const on=b===button;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});panels.forEach(p=>p.hidden=p.id!==button.dataset.tab)}));if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
const byId=id=>document.getElementById(id);
const rankingList=byId('ranking-list');
function renderRanking() {
  rankingList.replaceChildren();
  BBQ_DATA.ranking.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'rank-row';
    button.setAttribute('aria-label', `Bekijk voorspellingen van ${item.name}`);
    const rank = document.createElement('span');
    rank.className = 'rank-pos'; rank.textContent = item.position;
    const name = document.createElement('span');
    name.className = 'rank-name'; name.textContent = item.name;
    const score = document.createElement('strong'); score.textContent = `${item.points} pt`;
    button.append(rank, name, score);
    button.addEventListener('click', () => {
      tabs.find(b => b.dataset.tab === 'players').click();
      byId('person-select').value = item.name;
      showPerson(item.name);
    });
    rankingList.append(button);
  });
}
renderRanking();
const selector=byId('person-select');BBQ_DATA.participants.forEach(p=>{const o=document.createElement('option');o.value=p.name;o.textContent=p.name;selector.append(o)});
function showPerson(name){const person=BBQ_DATA.participants.find(p=>p.name===name);const ranking=BBQ_DATA.ranking.find(p=>p.name===name);const root=byId('person-details');root.replaceChildren();if(!person||!ranking)return;const title=document.createElement('h3');title.textContent=`${ranking.position}e plaats · ${ranking.points} punten`;root.append(title);const h=document.createElement('h4');h.textContent='Puntenverdeling';root.append(h);const breakdown=document.createElement('dl');breakdown.className='detail-grid';Object.entries(ranking.parts).forEach(([label,value])=>{const dt=document.createElement('dt');dt.textContent=label;const dd=document.createElement('dd');dd.textContent=value+' pt';breakdown.append(dt,dd)});root.append(breakdown);const pred=document.createElement('h4');pred.textContent='Voorspellingen';root.append(pred);const list=document.createElement('dl');list.className='detail-grid';person.choices.forEach(item=>{const dt=document.createElement('dt');dt.textContent=item.label;const dd=document.createElement('dd');dd.textContent=item.value;list.append(dt,dd)});root.append(list)}
selector.addEventListener('change',()=>showPerson(selector.value));showPerson(selector.value);

window.refreshBBQRanking = () => { renderRanking(); const selector = document.getElementById('person-select'); if (selector && selector.value) showPerson(selector.value); };
window.refreshBBQParticipant = () => { const selector = document.getElementById('person-select'); if (selector && selector.value) showPerson(selector.value); };
