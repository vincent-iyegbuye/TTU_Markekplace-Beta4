/* Browser-local class demonstration. No credentials or messages are sent to a server. */
(() => {
  'use strict';
  const M = window.Marketplace;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const params = new URLSearchParams(location.search);
  const path = location.pathname.split('/').pop() || 'index.html';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = value => new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:2, minimumFractionDigits:0}).format(value);
  const link = (page, values = {}) => page+'.html'+(Object.keys(values).length ? '?'+new URLSearchParams(values) : '');
  const initials = value => String(value).split(/[ _]+/).filter(Boolean).map(p=>p[0]).slice(0,2).join('').toUpperCase();
  function read(key, fallback) {
    try { const value = JSON.parse(localStorage.getItem('ttu-demo-'+key)); return value ?? fallback; }
    catch { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem('ttu-demo-'+key, JSON.stringify(value)); return true; }
    catch { notice('Browser storage is unavailable or full. Your change could not be saved. Try smaller photos or enable storage.'); return false; }
  }
  let noticeTimer;
  function notice(message) {
    const el = $('#notice');
    el.textContent = message;
    el.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(()=>{ el.hidden = true; }, 6500);
  }
  function showInfo(title, message) {
    $('#info-title').textContent = title;
    $('#info-content').textContent = message;
    $('#info-dialog').showModal();
  }
  $$('[data-close-dialog]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
  let custom = read('listings', []);
  if (!Array.isArray(custom)) custom = [];
  let status = read('status', {});
  if (!status || typeof status !== 'object' || Array.isArray(status)) status = {};
  let favorites = read('saved', ['hoodie','calculator','lamp','bookshelf']);
  if (!Array.isArray(favorites)) favorites = [];
  const defaultProfile = {name:'Pete Peterson', email:'pete.peterson@ttu.edu', major:'', location:M.locations[0]};
  let profile = {...defaultProfile, ...read('profile', {})};
  if (typeof profile.name !== 'string' || !profile.name.trim()) profile.name = defaultProfile.name;
  if (!M.locations.includes(profile.location)) profile.location = M.locations[0];
  let preferences = {messages:true, meetups:true, listings:true, location:M.locations[0], ...read('preferences', {})};
  if (!M.locations.includes(preferences.location)) preferences.location = M.locations[0];
  const allItems = () => M.combineListings(custom);
  const items = () => allItems().filter(i=>status[i.id] !== 'deleted');
  const owned = item => item.seller === 'self';
  const sellerOf = item => item?.seller === 'self'
    ? {name:profile.name, initials:initials(profile.name), rating:'4.9', reviews:27, sales:18, since:'Aug 2024'}
    : (M.sellers[item?.seller] || M.sellers.jeffery);
  function imagesOf(item) {
    return (Array.isArray(item.images) ? item.images : [item.image]).filter(M.safeImage).slice(0,4);
  }
  function picture(item, className = 'card-image') {
    const src = imagesOf(item)[0];
    return src ? `<img class="${className}" src="${esc(src)}" alt="${esc(item.title)}" loading="lazy">`
      : `<div class="image-placeholder" role="img" aria-label="Photo not provided for ${esc(item.title)}">${esc(initials(item.title))}</div>`;
  }
  function badge(condition) { return `<span class="badge ${condition.toLowerCase().replace(/\s/g,'-')}">${esc(condition)}</span>`; }
  function card(item, mode = 'browse') {
    const sold = status[item.id] === 'sold';
    const saved = favorites.includes(item.id);
    const manage = mode === 'manage';
    const detail = link('listing-details', {id:item.id});
    return `<article class="market-card"><a class="card-photo" href="${detail}" tabindex="-1" aria-hidden="true">${picture(item)}</a>
      ${manage ? `<span class="card-status ${sold ? 'sold' : ''}">${sold ? 'Sold' : 'Active'}</span>` : `<button type="button" class="save-button" data-save="${esc(item.id)}" aria-pressed="${saved}" aria-label="${saved ? 'Unsave' : 'Save'} ${esc(item.title)}">${saved ? '♥' : '♡'}</button>`}
      <div class="card-body"><h3><a href="${detail}">${esc(item.title)}</a></h3><div class="price-row"><p class="price">${money(item.price)}</p>${badge(sold ? 'Sold' : item.condition)}</div>
      ${mode === 'saved' ? `<p class="card-meta">${esc(sellerOf(item).name)} · Demo student<br>${esc(item.location)}</p><a class="button" href="${detail}">View Listing</a>` : ''}
      ${manage ? `<p class="card-meta">${sold ? 'Marked as sold' : 'Available for campus pickup'}</p><div class="card-actions"><a class="button secondary" href="${link('create-listing',{edit:item.id})}">Edit</a><button type="button" class="button secondary" data-sold="${esc(item.id)}">${sold ? 'Relist' : 'Mark as Sold'}</button></div><a class="button secondary" href="${link('manage-listing',{id:item.id})}">Manage</a>` : ''}</div></article>`;
  }
  function renderCards(selector, collection, mode = 'browse') {
    const el = $(selector);
    if (el) el.innerHTML = collection.map(item=>card(item,mode)).join('');
  }
  function syncSaveButtons() {
    $$('[data-save]').forEach(button=>{
      const on = favorites.includes(button.dataset.save);
      const item = allItems().find(i=>i.id === button.dataset.save);
      button.textContent = button.classList.contains('save-button') ? (on ? '♥' : '♡') : (on ? 'Saved' : 'Save Item');
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', `${on ? 'Unsave' : 'Save'} ${item?.title || 'item'}`);
    });
  }
  function renderSaved() {
    const saved = items().filter(i=>favorites.includes(i.id));
    renderCards('#saved-grid',saved,'saved');
    if ($('#saved-count')) $('#saved-count').textContent = `${saved.length} ${saved.length === 1 ? 'item you’ve' : 'items you’ve'} favorited`;
    if ($('#empty-saved')) $('#empty-saved').hidden = saved.length > 0;
    syncSaveButtons();
  }
  document.addEventListener('click',event=>{
    const button = event.target.closest('[data-save]');
    if (!button) return;
    const id = button.dataset.save;
    const updated = favorites.includes(id) ? favorites.filter(x=>x !== id) : [...favorites,id];
    if (!save('saved',updated)) return;
    favorites = updated;
    renderSaved();
    notice(favorites.includes(id) ? 'Item saved.' : 'Item removed from saved items.');
    if (path === 'saved.html') ($('#saved-grid button') || $('#empty-saved a'))?.focus();
  });
  renderSaved();

  // Search and filters work together; category links also work from a new tab.
  const search = $('.site-nav input[name=q]');
  if (search) search.value = params.get('q') || '';
  function renderMarket() {
    const shown = M.filterListings(allItems(),status,{q:search.value, category:$('#category-filter').value, condition:$('#condition-filter').value, price:$('#price-filter').value, sort:$('#sort-filter').value});
    renderCards('#market-grid',shown);
    $('#result-count').textContent = `${shown.length} ${shown.length === 1 ? 'listing' : 'listings'} on campus`;
    $('#empty-market').hidden = shown.length > 0;
  }
  if ($('#market-grid')) {
    if (M.categories.includes(params.get('category'))) $('#category-filter').value = params.get('category');
    renderMarket();
    search.addEventListener('input',renderMarket);
    $('.site-nav form').addEventListener('submit',event=>{ event.preventDefault(); renderMarket(); $('#listings').scrollIntoView(); });
    $$('.listing-filters select').forEach(select=>select.addEventListener('change',renderMarket));
    $$('.category-card').forEach(anchor=>anchor.addEventListener('click',event=>{
      event.preventDefault(); $('#category-filter').value = anchor.dataset.category; search.value = ''; renderMarket(); $('#listings').scrollIntoView();
    }));
    $('#clear-filters').addEventListener('click',()=>{
      search.value = ''; $$('.listing-filters select').forEach(select=>{ select.selectedIndex = 0; }); renderMarket(); search.focus();
    });
  }
  function syncProfile() {
    $$('[data-profile-name]').forEach(el=>{ el.textContent = profile.name; });
    $$('[data-profile-initials]').forEach(el=>{ el.textContent = initials(profile.name); });
    $$('[data-profile-email]').forEach(el=>{ el.textContent = profile.email || defaultProfile.email; });
    $$('[data-profile-location]').forEach(el=>{ el.textContent = profile.location; });
  }
  syncProfile();
  function renderProfile() {
    if (!$('#profile-grid')) return;
    const inventory = items().filter(owned);
    const filter = $('#profile-filter').value;
    const shown = inventory.filter(i=>filter === 'all' || (status[i.id] === 'sold' ? filter === 'sold' : filter === 'active'));
    renderCards('#profile-grid',shown,'manage');
    $('#profile-grid').insertAdjacentHTML('beforeend','<a href="create-listing.html" class="create-card"><span aria-hidden="true">+</span>Create Listing</a>');
    $('#active-count').textContent = inventory.filter(i=>status[i.id] !== 'sold').length;
    $('#sold-count').textContent = inventory.filter(i=>status[i.id] === 'sold').length;
  }
  if ($('#profile-filter')) { renderProfile(); $('#profile-filter').addEventListener('change',renderProfile); }
  document.addEventListener('click',event=>{
    const button = event.target.closest('[data-sold]');
    if (!button) return;
    const id = button.dataset.sold;
    const updated = {...status,[id]:status[id] === 'sold' ? 'active' : 'sold'};
    if (save('status',updated)) { status = updated; renderProfile(); notice(status[id] === 'sold' ? 'Listing marked as sold.' : 'Listing is available again.'); }
  });

  // Public listing and seller screens.
  const selectedId = params.get('id') || 'macbook';
  const selected = items().find(i=>i.id === selectedId);
  const unavailable = '<section class="panel"><h1>Listing unavailable</h1><p>This listing may have been removed.</p><a class="button" href="index.html">Browse Marketplace</a></section>';
  if ($('#detail-view')) {
    if (!selected) $('#detail-view').innerHTML = unavailable;
    else {
      const seller = sellerOf(selected), sellerId = selected.seller || 'jeffery';
      const sold = status[selected.id] === 'sold';
      const photos = imagesOf(selected);
      document.title = selected.title+' | TTU Marketplace';
      $('#detail-breadcrumb').textContent = selected.category+' / '+selected.title;
      $('#detail-view').innerHTML = `<div class="detail-layout"><div class="detail-gallery"><div class="gallery-thumbs">${photos.map((src,index)=>`<button type="button" data-gallery="${index}" aria-label="View photo ${index+1}" aria-pressed="${index===0}"><img src="${esc(src)}" alt=""></button>`).join('')}</div>${picture(selected,'detail-image')}</div><section class="detail-copy"><span class="badge like-new">Demo TTU student</span><h1>${esc(selected.title)}</h1><p><span class="stars">★★★★★</span> <a href="${link('seller-profile',{seller:sellerId})}">${seller.reviews} sample reviews</a></p><p class="detail-price">${money(selected.price)} ${badge(selected.condition)}</p><p class="muted">Campus pickup only. No shipping fees.</p><h2>Pickup spot</h2><p>${esc(selected.location)}</p><h2>About this item</h2><p class="detail-description">${esc(selected.description)}</p></section><aside class="panel detail-actions"><p class="detail-price">${money(selected.price)}</p><p class="muted">Campus pickup, no shipping</p><p class="student-label">${sold ? 'Sold' : 'Available'}</p><a class="button" href="${link('messages',{seller:sellerId,id:selected.id})}">Message Seller</a>${sold ? '<p class="field-help">Pickup is unavailable for a sold item.</p>' : `<a class="button secondary" href="${link('campus-pickup',{id:selected.id,seller:sellerId})}">Arrange Campus Pickup</a>`}<button class="button secondary" type="button" data-save="${esc(selected.id)}">Save Item</button><a class="mini-seller" href="${link('seller-profile',{seller:sellerId})}"><span class="conversation-avatar">${esc(seller.initials)}</span><span><strong>${esc(seller.name)}</strong><span class="student-label">Demo student profile</span></span></a></aside></div><section class="more-listings"><h2>More from this seller</h2><div class="product-grid" id="more-grid"></div></section>`;
      const more = M.filterListings(allItems(),status).filter(i=>i.id !== selected.id && (i.seller || 'jeffery') === sellerId).slice(0,4);
      renderCards('#more-grid',more);
      if (!more.length) $('.more-listings').hidden = true;
      syncSaveButtons();
      $$('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{
        $('.detail-image').src = photos[Number(button.dataset.gallery)];
        $$('[data-gallery]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      }));
    }
  }
  if ($('#seller-grid')) {
    const sellerId = params.get('seller') || 'self';
    const seller = sellerId === 'self' ? sellerOf({seller:'self'}) : M.sellers[sellerId];
    if (!seller) { $('#main').innerHTML = '<h1>Seller unavailable</h1><p><a href="index.html">Browse the marketplace</a></p>'; }
    else {
      $('#seller-name').textContent = $('#seller-breadcrumb').textContent = seller.name;
      $('#seller-initials').textContent = seller.initials;
      $('#seller-rating').textContent = `${seller.rating} (${seller.reviews} sample reviews)`;
      $('#seller-info').textContent = 'Usual meetup: '+(sellerId === 'self' ? profile.location : M.locations[0])+' · Member since '+seller.since;
      $('#seller-sales').textContent = seller.sales;
      $('#seller-message').href = link('messages',{seller:sellerId});
      const collection = M.filterListings(allItems(),status).filter(i=>(i.seller || 'jeffery')===sellerId);
      renderCards('#seller-grid',collection);
      $('#seller-active-count').textContent = collection.length;
      if (!collection.length) $('#seller-grid').innerHTML = '<p class="muted">No active listings right now.</p>';
      $('#share-profile').addEventListener('click',async()=>{
        try { await navigator.clipboard.writeText(location.href); notice('Profile link copied.'); }
        catch { showInfo('Share this profile',location.href); }
      });
    }
  }

  // Full account UI, intentionally without saving any password.
  $$('[data-password]').forEach(button=>button.addEventListener('click',()=>{
    const input = document.getElementById(button.dataset.password);
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    button.setAttribute('aria-pressed',String(visible));
    button.setAttribute('aria-label',(visible ? 'Hide ' : 'Show ')+(input.id === 'confirmPassword' ? 'confirm password' : 'password'));
  }));
  $('#use-demo-account')?.addEventListener('click',()=>{ $('#email').value = 'pete.peterson@ttu.edu'; $('#password').value = 'DemoPass2026!'; $('#password').focus(); });
  $('#forgot-password')?.addEventListener('click',()=>showInfo('Demo account access','This classroom demo has no password account or email service. Select “Use sample details” to try the sign-in form.'));
  for (const selector of ['#demo-signin','#demo-account']) {
    const form = $(selector);
    if (!form) continue;
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      const password = $('#password',form).value;
      const error = $('#auth-error'); error.textContent = '';
      if (!/^[^\s@]+@ttu\.edu$/i.test(data.email)) { error.textContent = 'Use a demo student email ending in @ttu.edu.'; return; }
      if (password.length < 8) { error.textContent = 'Use a made-up password with at least 8 characters.'; return; }
      if (selector === '#demo-account' && password !== $('#confirmPassword',form).value) { error.textContent = 'The passwords do not match.'; return; }
      if (selector === '#demo-account' && !data.name.trim()) { error.textContent = 'Enter a display name.'; return; }
      const next = {...profile, email:data.email.trim(), ...(data.name ? {name:data.name.trim()} : {})};
      if (!save('profile',next) || !save('session',{signedIn:true})) return;
      form.reset(); location.href = 'profile.html';
    });
    // Enable only after the preventDefault handler is attached. Password inputs
    // have no name, so native form serialization cannot include their values.
    $('button[type=submit]',form).disabled = false;
  }
  if ($('#settings-form')) {
    const form = $('#settings-form');
    function editProfile() {
      ['name','email','major','location'].forEach(key=>{ form.elements.namedItem(key).value = profile[key] || ''; });
      $('#profile-error').textContent = '';
      $('#profile-dialog').showModal();
    }
    $('#edit-profile').addEventListener('click',editProfile);
    if (params.get('edit') === 'profile') editProfile();
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (!data.name.trim()) { $('#profile-error').textContent = 'Enter a display name.'; return; }
      const next = {...profile,...data,name:data.name.trim()};
      if (save('profile',next)) { profile = next; syncProfile(); $('#profile-dialog').close(); notice('Profile saved in this browser.'); }
    });
    $$('[data-preference]').forEach(input=>{
      input.checked = Boolean(preferences[input.dataset.preference]);
      input.addEventListener('change',()=>{
        const next = {...preferences,[input.dataset.preference]:input.checked};
        if (save('preferences',next)) { preferences = next; notice('Notification preference saved.'); }
        else input.checked = Boolean(preferences[input.dataset.preference]);
      });
    });
    $('#default-pickup').value = preferences.location;
    $('#default-pickup').addEventListener('change',event=>{
      const next = {...preferences,location:event.target.value};
      if (save('preferences',next)) { preferences = next; notice('Default pickup location saved.'); }
      else event.target.value = preferences.location;
    });
    const info = {blocked:['Blocked users','Your demo block list is empty. This prototype does not connect to real users.'],reported:['Reported listings','There are no reports in this demo. No report has been sent to a moderator.'],security:['Account security','This is a static class demonstration. No password is saved or sent, and no real account is created. Do not enter a real password.']};
    $$('[data-info]').forEach(button=>button.addEventListener('click',()=>showInfo(...info[button.dataset.info])));
    $('#logout').addEventListener('click',()=>{ if (save('session',{signedIn:false})) location.href = 'sign-in.html'; });
  }

  // Review dashboard: both tabs and expansion are keyboard accessible.
  if ($('#reviews-panel')) {
    const reviews = {
      received:[['Jayden D.','Quick pickup and easy to work with. Would trade again.'],['Alyssa S.','Item was exactly as described. Thanks!'],['Ryan T.','Good communication and a smooth meetup.'],['Kayla L.','Friendly seller. The textbook was in great condition.'],['Sarah T.','Arrived on time and answered my questions.'],['David K.','Easy exchange at the library.'],['Emily C.','Everything worked as expected.'],['Alex R.','Helpful and flexible with the pickup time.']],
      given:[['Alyssa S.','Item was exactly as described.'],['Jayden D.','Quick responses and an easy campus pickup.'],['Ryan T.','Friendly buyer and on time.'],['Kayla L.','Great communication. Would trade again.']]
    };
    let tab = 'received', expanded = false;
    function renderReviews() {
      const rows = expanded ? reviews[tab] : reviews[tab].slice(0,4);
      $('#reviews-panel').innerHTML = rows.map(([name,message],index)=>`<article class="panel review-card"><div class="review-top"><h3>${esc(name)}</h3><span class="stars" aria-label="${index===2 ? 4 : 5} out of 5 stars">${index===2 ? '★★★★☆' : '★★★★★'}</span></div><p>${esc(message)}</p><p class="muted">${tab==='received' ? 'Received' : 'Given'} · Sample review</p></article>`).join('');
      $('#more-reviews').hidden = reviews[tab].length <= 4;
      $('#more-reviews').textContent = expanded ? 'Show fewer reviews' : 'Show all reviews';
      $('#reviews-panel').setAttribute('aria-labelledby',tab+'-tab');
      $$('[data-review-tab]').forEach(button=>{ const active = button.dataset.reviewTab===tab; button.setAttribute('aria-selected',String(active)); button.tabIndex = active ? 0 : -1; });
    }
    $$('[data-review-tab]').forEach(button=>{
      button.addEventListener('click',()=>{ tab = button.dataset.reviewTab; expanded = false; renderReviews(); });
      button.addEventListener('keydown',event=>{
        if (['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) { event.preventDefault(); const next = event.key==='Home' ? $('#received-tab') : event.key==='End' ? $('#given-tab') : $(`[data-review-tab="${tab==='received' ? 'given' : 'received'}"]`); next.click(); next.focus(); }
      });
    });
    $('#more-reviews').addEventListener('click',()=>{ expanded = !expanded; renderReviews(); });
    renderReviews();
  }

  // Map positions represent sample listings, not live location tracking.
  if ($('#nearby-grid')) {
    function nearby() {
      const collection = M.filterListings(allItems(),status,{location:$('#location-filter').value});
      renderCards('#nearby-grid',collection);
      $('#nearby-empty').hidden = collection.length > 0;
    }
    nearby(); $('#location-filter').addEventListener('change',nearby);
    $('#map-pins').innerHTML = ['macbook','calculator','lamp','mattress','fridge'].map(id=>items().find(i=>i.id===id)).filter(i=>i && status[i.id]!=='sold').map(item=>`<a class="map-pin" href="${link('listing-details',{id:item.id})}" aria-label="View ${esc(item.title)}, ${money(item.price)}"><img src="images/figma/map-star.svg" alt=""><span class="map-popup">${picture(item.mapImage ? {...item,image:item.mapImage,images:undefined} : item)}<span><strong>${esc(item.title)}</strong><span class="map-price">${money(item.price)}</span><br>${esc(item.condition)} · Campus pickup</span></span></a>`).join('');
  }
  const pickupForm = $('#pickup-form');
  if (pickupForm) {
    const now = new Date();
    pickupForm.elements.date.min = new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
    const previous = params.get('edit') === '1' ? read('pickup',{}) : {};
    pickupForm.elements.location.value = previous.location || (params.has('id') && selected ? selected.location : preferences.location);
    ['date','time','note'].forEach(key=>{ if (previous[key]) pickupForm.elements.namedItem(key).value = previous[key]; });
    if (params.has('id')) {
      $('#pickup-item').hidden = false;
      $('#pickup-item').textContent = selected ? 'Pickup for '+selected.title : 'This listing is no longer available.';
      if (!selected || status[selected.id]==='sold') { $('button[type=submit]',pickupForm).disabled = true; $('#pickup-error').textContent = 'Choose an available listing before arranging pickup.'; }
    }
    function locationPreview() {
      $('#location-title').textContent = pickupForm.elements.location.value;
      $('#location-description').textContent = {'Student Union Building':'Central campus · public location','Library Entrance':'Main library entrance · public location','Rec Center':'Recreation center entrance · public location'}[pickupForm.elements.location.value];
    }
    locationPreview(); pickupForm.elements.location.addEventListener('change',locationPreview);
    pickupForm.addEventListener('submit',event=>{
      event.preventDefault();
      const data = Object.fromEntries(new FormData(pickupForm));
      if (!M.isFuturePickup(data.date,data.time)) { $('#pickup-error').textContent = 'Choose a future date and time.'; return; }
      data.id = params.get('id') || previous.id || '';
      data.seller = params.get('seller') || previous.seller || selected?.seller || 'sarah';
      if (save('pickup',data)) location.href = 'meetup-confirmation.html';
    });
  }
  if ($('#meetup-summary')) {
    const pickup = read('pickup',null);
    if (!pickup?.date || !pickup?.time || !M.locations.includes(pickup.location)) {
      $('.confirmation h1').textContent = 'Plan your campus meetup';
      $('.confirmation-description').textContent = 'Choose a location, date, and time to create a demo request.';
      $('#meetup-summary').innerHTML = '<a href="campus-pickup.html">Arrange Campus Pickup</a>';
      $('#edit-meetup').hidden = true;
    } else {
      const date = new Date(pickup.date+'T'+pickup.time);
      $('#meetup-summary').innerHTML = `<h2>${esc(pickup.location)}</h2><p>${esc(date.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}))}</p><p>${esc(date.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}))}</p>${pickup.note ? `<p>${esc(pickup.note)}</p>` : ''}`;
      $('#meetup-message').href = link('messages',{seller:pickup.seller || 'sarah',...(pickup.id ? {id:pickup.id} : {})});
      $('#edit-meetup').href = link('campus-pickup',{edit:'1',...(pickup.id ? {id:pickup.id} : {}),seller:pickup.seller || 'sarah'});
    }
  }

  // Four photo slots, image decoding, preview, and persisted create/edit flow.
  const listingForm = $('#listing-form');
  if (listingForm) {
    const editing = params.get('edit');
    const original = editing ? items().find(i=>i.id===editing) : null;
    const photos = original ? imagesOf(original) : [];
    const generations = [0,0,0,0];
    const pending = new Set();
    listingForm.elements.location.value = preferences.location;
    if (editing && (!original || !owned(original))) {
      listingForm.innerHTML = '<p>This listing is unavailable to edit. <a href="profile.html">Return to your listings</a>.</p>';
    } else {
      if (original) {
        $('#listing-form-title').textContent = 'Edit Listing';
        $('#post-listing').textContent = 'Save Changes';
        ['title','price','category','condition','description','location'].forEach(key=>{ listingForm.elements.namedItem(key).value = original[key]; });
      }
      function syncPhotos() {
        $$('.photo-slot').forEach((slot,index)=>{
          const image = $('img',slot), exists = Boolean(photos[index]);
          image.hidden = !exists;
          if (exists) image.src = photos[index]; else image.removeAttribute('src');
          $('.photo-label',slot).hidden = exists;
          $('.remove-photo',slot).hidden = !exists;
        });
      }
      function busy() { $('#post-listing').disabled = $('#preview-listing').disabled = pending.size > 0; }
      $$('.photo-slot input').forEach((input,index)=>input.addEventListener('change',async()=>{
        const file = input.files[0]; if (!file) return;
        const generation = ++generations[index];
        const task = Symbol(); pending.add(task); busy();
        $('#listing-error').textContent = '';
        try {
          if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>1024*1024) throw new Error('Choose a JPG, PNG, or WebP photo no larger than 1 MB.');
          const source = await new Promise((resolve,reject)=>{ const reader = new FileReader(); reader.onload=()=>resolve(reader.result); reader.onerror=()=>reject(new Error('This photo could not be read.')); reader.readAsDataURL(file); });
          await new Promise((resolve,reject)=>{ const image = new Image(); image.onload=resolve; image.onerror=()=>reject(new Error('This file is not a readable image. Choose a different photo.')); image.src=source; });
          if (generation === generations[index]) photos[index] = source;
        } catch (error) { $('#listing-error').textContent = error.message; input.value = ''; }
        finally { pending.delete(task); busy(); syncPhotos(); }
      }));
      $$('[data-remove-photo]').forEach(button=>button.addEventListener('click',()=>{
        const index = Number(button.dataset.removePhoto); generations[index]++; photos[index] = ''; $('#photo'+index).value = ''; syncPhotos();
      }));
      syncPhotos();
      function draft() {
        const data = Object.fromEntries(new FormData(listingForm));
        const error = M.validateListing(data); $('#listing-error').textContent = error;
        if (error) return null;
        const images = photos.filter(Boolean);
        return {id:original?.id || 'local-'+Date.now(),title:data.title.trim(),description:data.description.trim(),price:Number(data.price),category:data.category,condition:data.condition,location:data.location,image:images[0] || '',images,seller:original?.seller || 'self',createdAt:original?.createdAt || Date.now()};
      }
      $('#preview-listing').addEventListener('click',()=>{
        if (!listingForm.reportValidity() || pending.size) return;
        const item = draft(); if (!item) return;
        $('#listing-preview').innerHTML = `${picture(item)}<h3>${esc(item.title)}</h3><p class="detail-price">${money(item.price)} ${badge(item.condition)}</p><p>${esc(item.description)}</p><p class="muted">${esc(item.category)} · ${esc(item.location)}</p>`;
        $('#preview-dialog').showModal();
      });
      listingForm.addEventListener('submit',event=>{
        event.preventDefault(); if (pending.size) return;
        const item = draft(); if (!item) return;
        const updated = [...custom.filter(i=>i.id!==item.id),item];
        if (!save('listings',updated)) { $('#listing-error').textContent = 'Your listing could not be saved. Try smaller photos or enable browser storage.'; return; }
        location.href = link('listing-published',{id:item.id,mode:original ? 'updated' : 'created'});
      });
    }
  }
  if (path === 'listing-published.html') {
    if (params.has('id') && selected) {
      if (params.get('mode') === 'updated') $('#published-title').textContent = 'Your listing is updated!';
      $('.published-item h2').textContent = selected.title;
      $('.published-item p').textContent = money(selected.price)+' · '+(status[selected.id]==='sold' ? 'Sold' : selected.condition);
      $('.published-view').href = link('listing-details',{id:selected.id});
      $('.published-manage').href = link('manage-listing',{id:selected.id});
    } else {
      $('#published-title').textContent = 'Ready to list something?';
      $('.published-description').textContent = 'Create a demo listing to see your confirmation here.';
      $('.published-item').hidden = true;
      $('.published-view').href = 'create-listing.html'; $('.published-view').textContent = 'Create Listing';
      $('.published-manage').href = 'profile.html'; $('.published-manage').textContent = 'My Profile';
    }
  }
  if (path === 'manage-listing.html') {
    if (!selected || !owned(selected)) $('.listing-manager').innerHTML = '<p>Listing unavailable to manage. <a href="profile.html">Return to your profile</a>.</p>';
    else {
      $('.manager-details h2').textContent = selected.title;
      $('.manager-price').textContent = money(selected.price);
      $('.manager-image').innerHTML = picture(selected);
      $('.manager-edit').href = link('create-listing',{edit:selected.id});
      $('.manager-view').href = link('listing-details',{id:selected.id});
      $('#listing-engagement').textContent = selected.id.startsWith('local-') ? 'Your browser-local listing · '+selected.location : '42 views · 5 saves · 3 messages (sample activity)';
      function syncStatus() { const sold = status[selected.id]==='sold'; $('.listing-status').textContent = sold ? 'SOLD' : 'ACTIVE'; $('.manager-sold').textContent = sold ? 'Relist Item' : 'Mark as Sold'; }
      syncStatus();
      $('.manager-sold').addEventListener('click',()=>{
        const next = {...status,[selected.id]:status[selected.id]==='sold' ? 'active' : 'sold'};
        if (save('status',next)) { status=next; syncStatus(); notice(status[selected.id]==='sold' ? 'Listing marked as sold.' : 'Listing is available again.'); }
      });
      $('.manager-delete').addEventListener('click',()=>{
        if (!confirm('Remove this demo listing from this browser?')) return;
        const next = {...status,[selected.id]:'deleted'};
        if (save('status',next)) location.href = 'profile.html';
      });
    }
  }

  // Local conversations keep the selected listing and seller through pickup.
  if (path === 'messages.html') {
    const requested = params.get('seller');
    let conversation = requested && (M.sellers[requested] || requested==='self') ? requested : 'sarah';
    const conversationItems = {sarah:'macbook',david:'textbook',alex:'mattress',emily:'chair'};
    function currentItem() { return params.has('id') && conversation===requested ? selected : items().find(i=>i.id===conversationItems[conversation]); }
    if (!$(`[data-conversation="${conversation}"]`)) {
      const person = conversation==='self' ? sellerOf({seller:'self'}) : M.sellers[conversation];
      $('#conversation-list').insertAdjacentHTML('beforeend',`<button type="button" class="conversation-item" data-conversation="${conversation}" aria-pressed="false"><span class="conversation-avatar">${esc(person.initials)}</span><span><strong>${esc(person.name)}</strong><small>Marketplace message</small></span></button>`);
    }
    function renderConversation() {
      const person = conversation==='self' ? sellerOf({seller:'self'}) : M.sellers[conversation];
      $('.chat-header h2').textContent = person.name;
      $('.chat-panel').setAttribute('aria-label','Demo conversation with '+person.name);
      const item = currentItem();
      $('.chat-item-summary').hidden = !item;
      if (item) { $('.chat-item-summary').textContent=item.title+' · '+money(item.price); $('.chat-item-summary').href=link('listing-details',{id:item.id}); }
      $('#message-pickup').href=link('campus-pickup',{seller:conversation,...(item ? {id:item.id} : {})});
      $$('.conversation-item').forEach(button=>{ const on=button.dataset.conversation===conversation; button.classList.toggle('active',on); button.setAttribute('aria-pressed',String(on)); });
      const history = $('.message-history'); history.replaceChildren();
      const sample = conversation==='sarah' ? [['Hi! Is this still available?',false],['Yes, it is!',true],['Can I inspect it before buying?',false],['Of course. We can meet on campus.',true]] : [];
      let saved = read('messages-'+conversation,[]); if (!Array.isArray(saved)) saved=[];
      [...sample,...saved.filter(m=>typeof m==='string').map(m=>[m,true])].forEach(([message,sent])=>{ const p=document.createElement('p'); p.className='message-bubble'+(sent ? ' sent' : ''); p.textContent=message; history.append(p); });
      if (!history.children.length) { const p=document.createElement('p'); p.className='muted'; p.textContent='Start a demo conversation. Messages stay in this browser.'; history.append(p); }
      history.scrollTop=history.scrollHeight;
    }
    renderConversation();
    $$('.conversation-item').forEach(button=>button.addEventListener('click',()=>{ conversation=button.dataset.conversation; renderConversation(); }));
    $('.message-composer').addEventListener('submit',event=>{
      event.preventDefault(); const input=$('#message-input'); const message=input.value.trim(); if (!message) return;
      let saved=read('messages-'+conversation,[]); if (!Array.isArray(saved)) saved=[];
      if (save('messages-'+conversation,[...saved,message])) { input.value=''; renderConversation(); input.focus(); notice('Message saved to this browser’s demo conversation.'); }
    });
  }
})();
