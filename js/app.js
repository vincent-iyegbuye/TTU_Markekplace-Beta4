/* Browser-local class project demo. No account or network messaging service. */
(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const params = new URLSearchParams(location.search);
  const path = location.pathname.split('/').pop() || 'index.html';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const memory = {};
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem('ttu-demo-' + key)) ?? fallback; }
    catch { return memory[key] ?? fallback; }
  }
  function save(key, value) {
    memory[key] = value;
    try { localStorage.setItem('ttu-demo-' + key, JSON.stringify(value)); return true; }
    catch { notice('Browser storage is unavailable or full. This change cannot be kept after leaving the page.'); return false; }
  }
  let noticeTimer;
  function notice(message) {
    const target = $('#notice');
    target.textContent = message;
    target.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { target.hidden = true; }, 6500);
  }
  const samples = [
    {id:'macbook',title:'MacBook Air M2',price:650,condition:'Good',category:'Electronics',image:'images/macbook.png',location:'Student Union Building',description:'Thin and light for campus life. M2 chip, 13.6-inch Liquid Retina display. Inspect the laptop together before exchanging.'},
    {id:'textbook',title:'Calculus Textbook',price:35,condition:'Like New',category:'Books',image:'images/textbook.png',location:'Library Entrance',description:'A calculus textbook ready for another semester. Check the edition with your course syllabus.'},
    {id:'chair',title:'Desk Chair',price:45,condition:'Good',category:'Furniture',image:'images/chair.png',location:'Student Union Building',description:'A comfortable chair for your study space. Campus pickup available.'},
    {id:'fridge',title:'Mini Fridge',price:90,condition:'Fair',category:'Dorm & Living',image:'images/fridge.png',location:'Rec Center',description:'Compact fridge for a dorm room. Some cosmetic wear; inspect at pickup.'},
    {id:'hoodie',title:'TTU Hoodie',price:30,condition:'Like New',category:'Clothing',image:'images/hoodie.png',location:'Student Union Building',description:'Show your Red Raider spirit with a comfortable TTU hoodie.'},
    {id:'calculator',title:'Graphing Calculator',price:60,condition:'Good',category:'Electronics',image:'images/calculator.png',location:'Library Entrance',description:'Graphing calculator for your next math or engineering class.'},
    {id:'lamp',title:'Desk Lamp',price:18,condition:'Good',category:'Dorm & Living',image:'images/desklamp.png',location:'Rec Center',description:'A compact lamp for late-night study sessions.'},
    {id:'bookshelf',title:'Bookshelf',price:40,condition:'Good',category:'Furniture',image:'',location:'Student Union Building',description:'A small bookshelf for books, supplies, and dorm essentials.'}
  ];
  const ownIds = ['macbook','textbook','chair'];
  let custom = read('listings', []);
  if (!Array.isArray(custom)) custom = [];
  let status = read('status', {});
  let favorites = read('saved', ['hoodie','calculator','lamp','bookshelf']);
  if (!Array.isArray(favorites)) favorites = [];
  const allItems = () => [...samples.filter(item => !custom.some(c => c.id === item.id)), ...custom];
  const items = () => allItems().filter(item => status[item.id] !== 'deleted');
  const money = value => new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:2}).format(value);
  const url = (page, id) => page + '.html?id=' + encodeURIComponent(id);
  function picture(item, className='card-image') {
    const src = item.image || '';
    if (!/^(images\/[^"<>]+|data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+)$/.test(src)) return '<div class="image-placeholder">Photo not provided</div>';
    return `<img class="${className}" src="${esc(src)}" alt="${esc(item.title)}" loading="lazy">`;
  }
  function card(item, manage=false) {
    const saved = favorites.includes(item.id);
    const sold = status[item.id] === 'sold';
    return `<article class="market-card">${picture(item)}<div class="card-body"><span class="badge">${esc(sold ? 'Sold' : item.condition)}</span><h3><a href="${url('listing-details',item.id)}">${esc(item.title)}</a></h3><p class="price">${money(item.price)}</p><p class="muted">${esc(item.location)}</p><div class="action-row"><a class="button secondary" href="${url(manage ? 'manage-listing' : 'listing-details',item.id)}">${manage ? 'Manage' : 'View listing'}</a>${manage ? '' : `<button type="button" class="button secondary" data-save="${esc(item.id)}" aria-pressed="${saved}" aria-label="${saved ? 'Unsave' : 'Save'} ${esc(item.title)}">${saved ? 'Saved' : 'Save'}</button>`}</div></div></article>`;
  }
  function renderCards(selector, collection, manage=false) {
    const el = $(selector);
    if (el) el.innerHTML = collection.map(item => card(item,manage)).join('');
  }
  function renderSaved() {
    const saved = items().filter(item => favorites.includes(item.id));
    renderCards('#saved-grid',saved);
    if ($('#saved-count')) $('#saved-count').textContent = `${saved.length} saved ${saved.length === 1 ? 'item' : 'items'}`;
    if ($('#empty-saved')) $('#empty-saved').hidden = saved.length > 0;
    $$('[data-save]').forEach(button => {
      const on = favorites.includes(button.dataset.save);
      button.textContent = on ? 'Saved' : 'Save';
      button.setAttribute('aria-pressed',String(on));
      const item = allItems().find(i => i.id === button.dataset.save);
      button.setAttribute('aria-label',`${on ? 'Unsave' : 'Save'} ${item?.title || 'item'}`);
    });
  }
  document.addEventListener('click',event => {
    const button = event.target.closest('[data-save]');
    if (!button) return;
    const id = button.dataset.save;
    favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites,id];
    if (save('saved',favorites)) notice(favorites.includes(id) ? 'Item saved.' : 'Item removed from saved items.');
    renderSaved();
    if (path === 'saved.html') ($('#saved-grid button') || $('#empty-saved a'))?.focus();
  });
  const search = $('.site-nav input[name=q]');
  search.value = params.get('q') || '';
  function renderMarket() {
    const query = search.value.trim().toLowerCase();
    const category = $('#category-filter')?.value || '';
    let shown = items().filter(item => status[item.id] !== 'sold' && (!category || item.category === category) && (item.title + ' ' + item.category).toLowerCase().includes(query));
    const order = $('#sort-filter')?.value;
    if (order === 'low') shown.sort((a,b)=>a.price-b.price);
    if (order === 'high') shown.sort((a,b)=>b.price-a.price);
    renderCards('#market-grid', shown);
    if ($('#result-count')) $('#result-count').textContent = `${shown.length} ${shown.length === 1 ? 'listing' : 'listings'}${query ? ' matching your search' : ' on campus'}`;
  }
  if ($('#market-grid')) {
    renderMarket();
    search.addEventListener('input',renderMarket);
    $('.site-nav form').addEventListener('submit', event => { event.preventDefault(); renderMarket(); $('#listings').scrollIntoView(); });
    $('#category-filter').addEventListener('change',renderMarket);
    $('#sort-filter').addEventListener('change',renderMarket);
    $$('.category-card').forEach(link => link.addEventListener('click',event => {
      event.preventDefault();
      const category = link.textContent.trim().split('\n').pop().trim();
      const select = $('#category-filter');
      if (![...select.options].some(o => o.value === category)) select.add(new Option(category,category));
      select.value = category;
      search.value = '';
      renderMarket();
      $('#listings').scrollIntoView();
    }));
  }
  renderSaved();
  renderCards('#seller-grid',items().filter(i=>['macbook','textbook','chair','fridge'].includes(i.id)));
  renderCards('#profile-grid',items().filter(i=>ownIds.includes(i.id)||custom.some(c=>c.id===i.id)),true);
  if ($('#active-count')) $('#active-count').textContent = items().filter(i=>(ownIds.includes(i.id)||custom.some(c=>c.id===i.id))&&status[i.id]!=='sold').length;
  function nearby() { renderCards('#nearby-grid', items().filter(i=>!$('#location-filter').value||i.location===$('#location-filter').value)); }
  if ($('#nearby-grid')) { nearby(); $('#location-filter').addEventListener('change',nearby); }

  const selectedId = params.get('id') || 'macbook';
  const selected = items().find(i=>i.id===selectedId);
  if ($('#detail-view')) {
    if (!selected) $('#detail-view').innerHTML = '<section class="panel"><h1>Listing unavailable</h1><p>This listing may have been removed.</p><a href="index.html">Browse the marketplace</a></section>';
    else {
      document.title = selected.title + ' | TTU Marketplace';
      $('#detail-view').innerHTML = `<div class="two-column"><section>${picture(selected,'detail-image')}<div class="panel"><h2>About this item</h2><p>${esc(selected.description)}</p></div></section><section class="panel"><span class="badge">${esc(status[selected.id]==='sold'?'Sold':selected.condition)}</span><h1>${esc(selected.title)}</h1><p class="detail-price">${money(selected.price)}</p><p>Campus pickup · ${esc(selected.location)}</p><div class="action-row"><a class="button" href="messages.html">Message seller</a><button type="button" class="button secondary" data-save="${esc(selected.id)}">Save</button></div><p><a href="campus-pickup.html">Arrange campus pickup</a></p><hr><h2>About the seller</h2><p><a href="seller-profile.html">Jeffery_price67</a></p><p class="muted">Demo seller · 300 past sales</p></section></div>`;
      renderSaved();
    }
  }
  let profile = read('profile',{name:'Pete Peterson',major:'',location:'Student Union Building'});
  $$('[data-profile-name]').forEach(el=>{ el.textContent=profile.name; });
  for (const selector of ['#demo-signin','#demo-account','#settings-form']) {
    const form = $(selector);
    if (!form) continue;
    if (selector === '#settings-form') for (const [key,value] of Object.entries(profile)) { if (form.elements.namedItem(key)) form.elements.namedItem(key).value=value; }
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const data=Object.fromEntries(new FormData(form));
      if (!String(data.name).trim()) { form.elements.name.setCustomValidity('Enter a display name.'); form.reportValidity(); return; }
      profile={...profile,...data,name:String(data.name).trim()};
      if (!save('profile',profile)) return;
      if (selector==='#settings-form') notice('Profile saved in this browser.'); else location.href='profile.html';
    });
    form.elements.name.addEventListener('input',()=>form.elements.name.setCustomValidity(''));
  }
  const pickupForm=$('#pickup-form');
  if (pickupForm) {
    const today=new Date();
    const localDate=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
    pickupForm.elements.date.min=localDate;
    const previous=read('pickup',{});
    for (const [key,value] of Object.entries(previous)) if (pickupForm.elements.namedItem(key)) pickupForm.elements.namedItem(key).value=value;
    pickupForm.addEventListener('submit',event=>{
      event.preventDefault();
      const data=Object.fromEntries(new FormData(pickupForm));
      if (new Date(data.date+'T'+data.time)<=new Date()) { notice('Choose a future date and time.'); return; }
      if (save('pickup',data)) location.href='meetup-confirmation.html';
    });
  }
  if ($('#meetup-summary')) {
    const pickup=read('pickup',null);
    if (!pickup) {
      $('.confirmation h1').textContent='Plan your campus meetup.';
      $('.confirmation > p').textContent='Choose a location, date, and time to create a demo request.';
      $('#meetup-summary').innerHTML='<a href="campus-pickup.html">Arrange campus pickup</a>';
    } else $('#meetup-summary').innerHTML=`<h2>${esc(pickup.location)}</h2><p>${esc(pickup.date)} · ${esc(pickup.time)}</p><p>${esc(pickup.note)}</p>`;
  }

  const listingForm=$('#listing-form');
  if (listingForm) {
    const editing=params.get('edit');
    const original=editing ? items().find(i=>i.id===editing) : null;
    if (original) {
      $('#listing-form-title').textContent='Edit listing';
      for (const key of ['title','price','category','condition','description','location']) listingForm.elements.namedItem(key).value=original[key];
    }
    listingForm.addEventListener('submit',async event=>{
      event.preventDefault();
      const error=$('#listing-error'); error.textContent='';
      const data=Object.fromEntries(new FormData(listingForm));
      const file=data.photo;
      let image=original?.image || '';
      if (file.size) {
        if (!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>1024*1024) { error.textContent='Choose a JPG, PNG, or WebP image no larger than 1 MB.'; return; }
        try {
          image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});
        } catch { error.textContent='The photo could not be read. Please choose it again.'; return; }
      }
      const title=String(data.title).trim(), description=String(data.description).trim();
      if (!title||!description) { error.textContent='Enter an item title and description.'; return; }
      const id=original?.id || 'local-'+Date.now();
      const item={id,title,description,price:Number(data.price),category:data.category,condition:data.condition,location:data.location,image};
      const updated=[...custom.filter(i=>i.id!==id),item];
      if (!save('listings',updated)) { error.textContent='The listing could not be saved. Try a smaller photo or enable browser storage.'; return; }
      location.href='listing-published.html?id='+encodeURIComponent(id);
    });
  }
  if (path==='listing-published.html') {
    if (params.has('id')&&selected) {
      $('.published-item h2').textContent=selected.title;
      $('.published-item p').textContent=money(selected.price)+' · '+selected.condition;
      $('.published-view').href=url('listing-details',selected.id);
      $('.published-manage').href=url('manage-listing',selected.id);
    } else {
      $('#published-title').textContent='Ready to list something?';
      $('.published-description').textContent='Create a demo listing to see your confirmation here.';
      $('.published-item').hidden=true;
      $('.published-view').href='create-listing.html';
      $('.published-view').textContent='Create listing';
    }
  }
  if (path==='manage-listing.html') {
    const manager=$('.listing-manager');
    if (!selected) manager.innerHTML='<p>Listing unavailable. <a href="profile.html">Return to your profile</a>.</p>';
    else {
      $('.manager-details h2').textContent=selected.title;
      $('.manager-price').textContent=money(selected.price);
      $('.manager-image').innerHTML=picture(selected);
      $('.listing-status').textContent=status[selected.id]==='sold'?'SOLD':'ACTIVE';
      $('.manager-edit').href='create-listing.html?edit='+encodeURIComponent(selected.id);
      $('.manager-sold').disabled=status[selected.id]==='sold';
      $('.manager-sold').addEventListener('click',()=>{
        status[selected.id]='sold';
        if(save('status',status)) { $('.listing-status').textContent='SOLD';$('.manager-sold').disabled=true;notice('Listing marked as sold.'); }
      });
      $('.manager-delete').addEventListener('click',()=>{
        if(!confirm('Remove this demo listing from this browser?')) return;
        status[selected.id]='deleted';
        if(save('status',status)) location.href='profile.html';
      });
    }
  }
  if (path==='messages.html') {
    const history=$('.message-history');
    const baseHistory=history.innerHTML;
    let conversation='Sarah Thompson';
    function restoreMessages() {
      history.innerHTML=conversation==='Sarah Thompson'?baseHistory:'';
      const saved=read('messages-'+conversation,[]);
      saved.forEach(message=>{const p=document.createElement('p');p.className='message-bubble sent';p.textContent=message;history.append(p);});
    }
    restoreMessages();
    const composer=$('.message-composer');
    const input=$('input',composer);
    input.maxLength=1000;
    $('.send-btn').addEventListener('click',()=>{
      const message=input.value.trim();if(!message)return;
      const saved=read('messages-'+conversation,[]);
      if(!save('messages-'+conversation,[...saved,message]))return;
      restoreMessages();input.value='';history.scrollTop=history.scrollHeight;notice('Message saved to this browser’s demo conversation.');
    });
    input.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();$('.send-btn').click();}});
    $$('.conversation-item').forEach(link=>link.addEventListener('click',()=>{
      conversation=$('strong',link).textContent;
      $$('.conversation-item').forEach(el=>el.classList.toggle('active',el===link));
      $('.chat-header h2').textContent=conversation;
      $('.chat-panel').setAttribute('aria-label','Demo conversation with '+conversation);
      $('.chat-item-summary').hidden=conversation!=='Sarah Thompson';
      restoreMessages();
    }));
    $('.verified-label').textContent='Sample student conversation';
  }
})();
