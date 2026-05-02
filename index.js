/* ============================================
   INDEX PAGE — Letters Logic
   ============================================ */

/* ---- State ---- */
let goals = [], bucket = [];
let photoDataUrl = null, videoDataUrl = null;
let currentLetter = null;

/* ---- DOM ---- */
const msgText     = document.getElementById('msg-text');
const unlockDate  = document.getElementById('unlock-date');
const msgTitle    = document.getElementById('msg-title');
const goalInput   = document.getElementById('goal-input');
const goalList    = document.getElementById('goal-list');
const addGoalBtn  = document.getElementById('add-goal-btn');
const bucketInput = document.getElementById('bucket-input');
const bucketList  = document.getElementById('bucket-list');
const addBucketBtn= document.getElementById('add-bucket-btn');
const saveBtn     = document.getElementById('save-btn');
const cardsGrid   = document.getElementById('cards-grid');
const emptyState  = document.getElementById('empty-state');

/* Modal */
const modalOverlay  = document.getElementById('modal-overlay');
const modalClose    = document.getElementById('modal-close');
const physCard      = document.getElementById('physical-card');
const coverTitle    = document.getElementById('cover-title');
const coverDate     = document.getElementById('cover-date');
const coverStatus   = document.getElementById('cover-status');
const coverOpenHint = document.getElementById('cover-open-hint');
const coverLockHint = document.getElementById('cover-lock-hint');
const coverCountdown= document.getElementById('cover-countdown');
const insideQuote   = document.getElementById('inside-quote');
const insideMessage = document.getElementById('inside-message');
const insideMedia   = document.getElementById('inside-media');
const insidePhoto   = document.getElementById('inside-photo');
const insideVideo   = document.getElementById('inside-video');
const insideGoalsSec= document.getElementById('inside-goals-sec');
const insideGoalsList=document.getElementById('inside-goals-list');
const insideBucketSec=document.getElementById('inside-bucket-sec');
const insideBucketList=document.getElementById('inside-bucket-list');

/* ---- Default unlock date (1 year from today) ---- */
const def = new Date(); def.setFullYear(def.getFullYear()+1);
unlockDate.value = def.toISOString().split('T')[0];

/* ============================================
   MEDIA UPLOAD
   ============================================ */
function setupMediaZone(zone, input, promptEl, previewEl, previewInner, removeBtn, type) {
  zone.addEventListener('click', e => { if(!e.target.closest('.mz-remove')) input.click(); });

  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e => {
    e.preventDefault(); zone.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if(file) handleMediaFile(file, promptEl, previewEl, previewInner, type);
  });

  input.addEventListener('change', () => {
    if(input.files[0]) handleMediaFile(input.files[0], promptEl, previewEl, previewInner, type);
  });

  removeBtn.addEventListener('click', e => {
    e.stopPropagation();
    if(type==='photo'){ photoDataUrl=null; input.value=''; }
    else              { videoDataUrl=null; input.value=''; }
    promptEl.style.display='flex'; previewEl.style.display='none';
  });
}

function handleMediaFile(file, promptEl, previewEl, inner, type) {
  const MAX = 52428800; // 50MB
  if(file.size > MAX){ alert('File is too large (max 50 MB).'); return; }
  const reader = new FileReader();
  reader.onload = e => {
    if(type==='photo'){
      photoDataUrl = e.target.result;
      inner.src = e.target.result;
    } else {
      videoDataUrl = e.target.result;
      inner.src = e.target.result;
    }
    promptEl.style.display='none';
    previewEl.style.display='block';
  };
  reader.readAsDataURL(file);
}

setupMediaZone(
  document.getElementById('photo-zone'),
  document.getElementById('photo-input'),
  document.getElementById('photo-prompt'),
  document.getElementById('photo-preview'),
  document.getElementById('photo-img'),
  document.getElementById('remove-photo'),
  'photo'
);
setupMediaZone(
  document.getElementById('video-zone'),
  document.getElementById('video-input'),
  document.getElementById('video-prompt'),
  document.getElementById('video-preview'),
  document.getElementById('video-el'),
  document.getElementById('remove-video'),
  'video'
);

/* ============================================
   TAGS
   ============================================ */
function addTag(arr, input, container, removeFn) {
  const val = input.value.trim(); if(!val) return;
  arr.push(val); renderTags(arr, container, removeFn); input.value=''; input.focus();
}
function renderTags(arr, container, removeFn) {
  container.innerHTML='';
  arr.forEach((item,i)=>{
    const chip=document.createElement('span'); chip.className='tag-chip';
    chip.innerHTML=`${escHtml(item)}<button title="Remove">✕</button>`;
    chip.querySelector('button').addEventListener('click',()=>{ arr.splice(i,1); renderTags(arr,container,removeFn); });
    container.appendChild(chip);
  });
}

addGoalBtn.addEventListener('click',  ()=>addTag(goals, goalInput, goalList));
addBucketBtn.addEventListener('click',()=>addTag(bucket,bucketInput,bucketList));
goalInput.addEventListener('keydown',  e=>e.key==='Enter'&&addTag(goals, goalInput, goalList));
bucketInput.addEventListener('keydown',e=>e.key==='Enter'&&addTag(bucket,bucketInput,bucketList));

/* ============================================
   SAVE
   ============================================ */
saveBtn.addEventListener('click', ()=>{
  const message = msgText.value.trim();
  const dateVal  = unlockDate.value;
  if(!message){ shakeEl(msgText); return; }
  if(!dateVal) { shakeEl(unlockDate); return; }

  const letter = {
    id: Date.now(),
    title:      msgTitle.value.trim() || 'My Letter',
    message, unlockDate: dateVal,
    goals:  [...goals], bucket: [...bucket],
    photo:  photoDataUrl,
    video:  videoDataUrl,
    created: new Date().toISOString(),
  };
  const letters = FutureStore.getLetters();
  letters.unshift(letter);
  FutureStore.saveLetters(letters);

  // Reset
  msgText.value=''; msgTitle.value=''; unlockDate.value=def.toISOString().split('T')[0];
  goals=[]; bucket=[];
  goalList.innerHTML=''; bucketList.innerHTML='';
  photoDataUrl=null; videoDataUrl=null;
  document.getElementById('photo-prompt').style.display='flex';
  document.getElementById('photo-preview').style.display='none';
  document.getElementById('video-prompt').style.display='flex';
  document.getElementById('video-preview').style.display='none';

  renderDashboard();
  launchConfetti(200);
  saveBtn.classList.add('flash');
  setTimeout(()=>saveBtn.classList.remove('flash'),700);
  setTimeout(()=>document.getElementById('dashboard').scrollIntoView({behavior:'smooth'}),400);
});

/* ============================================
   DASHBOARD
   ============================================ */
function renderDashboard(){
  const letters = FutureStore.getLetters();
  cardsGrid.querySelectorAll('.letter-card').forEach(c=>c.remove());
  emptyState.style.display = letters.length ? 'none' : 'block';

  letters.forEach((letter,idx)=>{
    const card = buildCard(letter,idx);
    cardsGrid.appendChild(card);
  });
}

function buildCard(letter, idx){
  const isOpen = isUnlocked(letter.unlockDate);
  const days   = daysUntil(letter.unlockDate);
  const card   = document.createElement('div');
  card.className='letter-card';
  card.style.animationDelay=`${idx*55}ms`;

  const hasPhoto = !!letter.photo;
  const thumbHtml = hasPhoto
    ? `<div class="card-thumb"><img src="${letter.photo}" alt=""/></div>`
    : `<div class="card-thumb"><div class="card-thumb-gradient"></div><div class="card-thumb-label">✉</div></div>`;

  const mediaFlagHtml = (letter.photo||letter.video)
    ? `<div class="card-media-flag">${letter.photo?'📷':''}${letter.video?'🎬':''}</div>` : '';

  card.innerHTML=`
    ${thumbHtml}
    <div class="card-header">
      <div class="card-title">${escHtml(letter.title)}</div>
      <div class="card-date">Unlocks: ${formatDate(letter.unlockDate)}</div>
      <button class="card-delete" data-id="${letter.id}" title="Delete">✕</button>
    </div>
    <div class="card-body">
      <p class="card-preview">${escHtml(letter.message)}</p>
      <div class="card-meta">
        <span class="card-status ${isOpen?'open':'locked'}">${isOpen?'🎉 Open':'🔒 Locked'}</span>
        <span class="card-meta-info">${[letter.goals.length&&`${letter.goals.length} goal${letter.goals.length>1?'s':''}`,letter.bucket.length&&`${letter.bucket.length} bucket`].filter(Boolean).join(' · ')||'Just a letter'}</span>
      </div>
      ${!isOpen?`<div class="card-countdown">⏳ ${days} day${days!==1?'s':''} to go</div>`:''}
      ${mediaFlagHtml}
    </div>`;

  card.querySelector('.card-delete').addEventListener('click', e=>{
    e.stopPropagation();
    const letters = FutureStore.getLetters().filter(l=>l.id!==letter.id);
    FutureStore.saveLetters(letters); renderDashboard();
  });
  card.addEventListener('click', ()=>openModal(letter));
  return card;
}

/* ============================================
   MODAL — PHYSICAL CARD
   ============================================ */
function openModal(letter){
  currentLetter = letter;
  const unlocked = isUnlocked(letter.unlockDate);

  // Populate cover
  coverTitle.textContent    = letter.title;
  coverDate.textContent     = `Unlock: ${formatDate(letter.unlockDate)}`;
  coverStatus.innerHTML     = unlocked ? '🎉 Open for you' : '🔒 Sealed with love';
  coverOpenHint.style.display = unlocked ? 'flex' : 'none';
  coverLockHint.style.display = unlocked ? 'none' : 'flex';
  if(!unlocked) coverCountdown.textContent = `${daysUntil(letter.unlockDate)} days`;

  // Reset open state
  physCard.classList.remove('open');

  modalOverlay.classList.add('active');
  document.body.style.overflow='hidden';

  if(unlocked) setTimeout(()=>openCard(letter), 650);
}

function openCard(letter){
  // Populate inside
  insideQuote.textContent  = randomQuote();
  insideMessage.textContent= letter.message;

  // Media
  if(letter.photo){ insidePhoto.src=letter.photo; insidePhoto.style.display='block'; }
  else             { insidePhoto.style.display='none'; }
  if(letter.video){ insideVideo.src=letter.video; insideVideo.style.display='block'; }
  else             { insideVideo.style.display='none'; }
  insideMedia.style.display = (letter.photo||letter.video) ? 'block' : 'none';

  if(letter.goals.length){
    insideGoalsSec.style.display='block';
    insideGoalsList.innerHTML=letter.goals.map((g,i)=>`<li style="animation-delay:${i*55}ms">${escHtml(g)}</li>`).join('');
  } else insideGoalsSec.style.display='none';

  if(letter.bucket.length){
    insideBucketSec.style.display='block';
    insideBucketList.innerHTML=letter.bucket.map((b,i)=>`<li style="animation-delay:${i*55+100}ms">${escHtml(b)}</li>`).join('');
  } else insideBucketSec.style.display='none';

  physCard.classList.add('open');
  launchConfetti(130);
  playOpenSound();
}

/* Cover click to open */
document.getElementById('card-cover').addEventListener('click', ()=>{
  if(!currentLetter || physCard.classList.contains('open')) return;
  if(!isUnlocked(currentLetter.unlockDate)) return;
  openCard(currentLetter);
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e=>{ if(e.target===modalOverlay) closeModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

function closeModal(){
  physCard.classList.remove('open');
  insideVideo && (insideVideo.pause ? insideVideo.pause() : null);
  setTimeout(()=>{ modalOverlay.classList.remove('active'); document.body.style.overflow=''; currentLetter=null; }, 300);
}

/* ---- Init ---- */
renderDashboard();