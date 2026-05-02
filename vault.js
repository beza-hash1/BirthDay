/* ============================================
   VAULT PAGE LOGIC
   ============================================ */

let vaultPhotoData = null, vaultVideoData = null;
let selectedMood   = null;
let activeFilter   = 'all';

const CATEGORY_LABELS = {
  memory:'🧠 Memory', dream:'💭 Dream', secret:'🤫 Secret',
  gratitude:'🙏 Gratitude', achievement:'🏆 Achievement',
  photo:'📸 Photo', video:'🎬 Video', note:'📝 Note',
};

/* ============================================
   MOOD PICKER
   ============================================ */
document.querySelectorAll('.mood-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.mood-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    selectedMood = btn.dataset.mood;
  });
});

/* ============================================
   MEDIA UPLOAD ZONES
   ============================================ */
function setupVaultZone(zone, input, promptEl, previewEl, innerEl, removeBtn, type){
  zone.addEventListener('click', e=>{ if(!e.target.closest('.mz-remove')) input.click(); });
  zone.addEventListener('dragover',  e=>{ e.preventDefault(); zone.classList.add('drag-over'); });
  zone.addEventListener('dragleave', ()=>zone.classList.remove('drag-over'));
  zone.addEventListener('drop', e=>{
    e.preventDefault(); zone.classList.remove('drag-over');
    if(e.dataTransfer.files[0]) handleVaultFile(e.dataTransfer.files[0], promptEl, previewEl, innerEl, type);
  });
  input.addEventListener('change', ()=>{
    if(input.files[0]) handleVaultFile(input.files[0], promptEl, previewEl, innerEl, type);
  });
  removeBtn.addEventListener('click', e=>{
    e.stopPropagation();
    if(type==='photo') vaultPhotoData=null; else vaultVideoData=null;
    input.value=''; promptEl.style.display='flex'; previewEl.style.display='none';
  });
}

function handleVaultFile(file, promptEl, previewEl, innerEl, type){
  if(file.size>52428800){ alert('File too large (max 50 MB)'); return; }
  const reader=new FileReader();
  reader.onload=e=>{
    if(type==='photo') vaultPhotoData=e.target.result;
    else               vaultVideoData=e.target.result;
    innerEl.src=e.target.result;
    promptEl.style.display='none'; previewEl.style.display='block';
  };
  reader.readAsDataURL(file);
}

setupVaultZone(
  document.getElementById('vault-photo-zone'),
  document.getElementById('vault-photo-input'),
  document.getElementById('vault-photo-prompt'),
  document.getElementById('vault-photo-preview'),
  document.getElementById('vault-photo-img'),
  document.getElementById('vault-remove-photo'),
  'photo'
);
setupVaultZone(
  document.getElementById('vault-video-zone'),
  document.getElementById('vault-video-input'),
  document.getElementById('vault-video-prompt'),
  document.getElementById('vault-video-preview'),
  document.getElementById('vault-video-el'),
  document.getElementById('vault-remove-video'),
  'video'
);

/* ============================================
   SAVE
   ============================================ */
document.getElementById('vault-save-btn').addEventListener('click', ()=>{
  const title    = document.getElementById('vault-title').value.trim();
  const category = document.getElementById('vault-category').value;
  const note     = document.getElementById('vault-note').value.trim();
  const date     = document.getElementById('vault-date').value;
  if(!title){ shakeEl(document.getElementById('vault-title')); return; }

  const item = {
    id: Date.now(),
    title, category, note,
    date: date || new Date().toISOString().split('T')[0],
    mood: selectedMood || '',
    photo: vaultPhotoData,
    video: vaultVideoData,
    created: new Date().toISOString(),
  };

  const vault = FutureStore.getVault();
  vault.unshift(item);
  FutureStore.saveVault(vault);

  // Reset
  document.getElementById('vault-title').value='';
  document.getElementById('vault-note').value='';
  document.getElementById('vault-date').value='';
  document.querySelectorAll('.mood-btn').forEach(b=>b.classList.remove('active'));
  selectedMood=null; vaultPhotoData=null; vaultVideoData=null;
  document.getElementById('vault-photo-prompt').style.display='flex';
  document.getElementById('vault-photo-preview').style.display='none';
  document.getElementById('vault-video-prompt').style.display='flex';
  document.getElementById('vault-video-preview').style.display='none';

  renderVault();
  launchConfetti(120);
  const btn=document.getElementById('vault-save-btn');
  btn.classList.add('flash'); setTimeout(()=>btn.classList.remove('flash'),700);
  setTimeout(()=>document.getElementById('vault-grid').scrollIntoView({behavior:'smooth'}),400);
});

/* ============================================
   FILTER
   ============================================ */
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderVault();
  });
});

/* ============================================
   RENDER VAULT
   ============================================ */
function renderVault(){
  const allItems = FutureStore.getVault();
  const items    = activeFilter==='all' ? allItems : allItems.filter(i=>i.category===activeFilter);
  const grid     = document.getElementById('vault-grid');
  const empty    = document.getElementById('vault-empty');

  grid.querySelectorAll('.vault-card').forEach(c=>c.remove());
  empty.style.display = items.length ? 'none' : 'block';

  items.forEach((item,idx)=>{
    const card = buildVaultCard(item, idx);
    grid.appendChild(card);
  });
}

function buildVaultCard(item, idx){
  const card = document.createElement('div');
  card.className='vault-card';
  card.style.animationDelay=`${idx*45}ms`;

  const thumbHtml = item.photo
    ? `<div class="vc-thumb"><img src="${item.photo}" alt=""/></div>`
    : `<div class="vc-thumb"><div class="vc-thumb-bg">${CATEGORY_LABELS[item.category]?.split(' ')[0]||'✦'}</div></div>`;

  card.innerHTML=`
    ${thumbHtml}
    <div class="vc-body">
      <div class="vc-top">
        <span class="vc-cat">${CATEGORY_LABELS[item.category]||item.category}</span>
        <span class="vc-mood">${item.mood||''}</span>
      </div>
      <div class="vc-title">${escHtml(item.title)}</div>
      ${item.note?`<p class="vc-note">${escHtml(item.note)}</p>`:''}
      <div class="vc-date">${formatDate(item.date)}</div>
    </div>
    <button class="vc-delete" data-id="${item.id}" title="Delete">✕</button>`;

  card.querySelector('.vc-delete').addEventListener('click', e=>{
    e.stopPropagation();
    const vault=FutureStore.getVault().filter(i=>i.id!==item.id);
    FutureStore.saveVault(vault); renderVault();
  });
  card.addEventListener('click', ()=>openVaultModal(item));
  return card;
}

/* ============================================
   VAULT VIEWER MODAL
   ============================================ */
const vaultModal     = document.getElementById('vault-modal');
const vaultModalClose= document.getElementById('vault-modal-close');

function openVaultModal(item){
  document.getElementById('vv-cat').textContent   = CATEGORY_LABELS[item.category]||item.category;
  document.getElementById('vv-mood').textContent  = item.mood||'';
  document.getElementById('vv-title').textContent = item.title;
  document.getElementById('vv-date').textContent  = formatDate(item.date);
  document.getElementById('vv-note').textContent  = item.note||'';
  document.getElementById('vv-quote').textContent = `"${randomQuote()}"`;

  const vvPhoto = document.getElementById('vv-photo');
  const vvVideo = document.getElementById('vv-video');
  const vvMedia = document.getElementById('vv-media');
  if(item.photo){ vvPhoto.src=item.photo; vvPhoto.style.display='block'; } else vvPhoto.style.display='none';
  if(item.video){ vvVideo.src=item.video; vvVideo.style.display='block'; } else vvVideo.style.display='none';
  vvMedia.style.display=(item.photo||item.video)?'block':'none';

  vaultModal.classList.add('active');
  document.body.style.overflow='hidden';
}

vaultModalClose.addEventListener('click', closeVaultModal);
vaultModal.addEventListener('click', e=>{ if(e.target===vaultModal) closeVaultModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeVaultModal(); });

function closeVaultModal(){
  const v=document.getElementById('vv-video');
  if(v&&v.pause) v.pause();
  vaultModal.classList.remove('active');
  document.body.style.overflow='';
}

/* ---- Init ---- */
document.getElementById('vault-date').value = new Date().toISOString().split('T')[0];
renderVault();