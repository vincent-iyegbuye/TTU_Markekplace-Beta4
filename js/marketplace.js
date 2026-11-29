/* Shared, pure marketplace rules. Also available to the Node regression tests. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Marketplace = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const locations = ['Student Union Building', 'Library Entrance', 'Rec Center'];
  const categories = ['Books', 'Electronics', 'Furniture', 'Clothing', 'School Supplies', 'Dorm & Living', 'Other'];
  const conditions = ['Like New', 'Good', 'Fair'];
  const samples = [
    {id:'macbook', title:'MacBook Air M2', price:650, condition:'Good', category:'Electronics', image:'images/figma/macbook.png', location:locations[0], seller:'jeffery', description:'Thin and light for campus life. M2 chip, 13.6-inch Liquid Retina display, and plenty of battery life for class. Includes the charger. Inspect the laptop together before exchanging.'},
    {id:'textbook', title:'Calculus Textbook', price:35, condition:'Like New', category:'Books', image:'images/figma/textbook.png', location:locations[1], seller:'jeffery', description:'A calculus textbook ready for another semester. Clean pages and a sturdy cover. Check the edition with your course syllabus before buying.'},
    {id:'chair', title:'Desk Chair', price:45, condition:'Good', category:'Furniture', image:'images/figma/chair.png', location:locations[0], seller:'jeffery', description:'A comfortable upholstered chair for your study space. Light everyday wear. Campus pickup available.'},
    {id:'fridge', title:'Mini Fridge', price:90, condition:'Fair', category:'Dorm & Living', image:'images/figma/fridge.png', mapImage:'images/figma/mini-fridge.png', location:locations[2], seller:'jeffery', description:'Compact fridge for a dorm room. Some cosmetic wear; inspect at pickup. Please bring a friend to help carry it.'},
    {id:'hoodie', title:'TTU Hoodie', price:30, condition:'Like New', category:'Clothing', image:'images/figma/hoodie.png', location:locations[0], seller:'sarah', description:'Show your Red Raider spirit with a comfortable TTU hoodie. Clean and ready for a new home.'},
    {id:'calculator', title:'Graphing Calculator', price:60, condition:'Good', category:'Electronics', image:'images/figma/ti84.png', location:locations[1], seller:'priya', description:'Graphing calculator for your next math or engineering class. Check that this model is allowed for your course.'},
    {id:'lamp', title:'Desk Lamp', price:18, condition:'Good', category:'Dorm & Living', image:'images/figma/desk-lamp.png', location:locations[2], seller:'tyler', description:'A compact lamp for late-night study sessions. Works well and fits on a small desk.'},
    {id:'bookshelf', title:'Bookshelf', price:40, condition:'Good', category:'Furniture', image:'', location:locations[0], seller:'hannah', description:'A small bookshelf for books, supplies, and dorm essentials. Photo not provided in this sample listing.'},
    {id:'mattress', title:'Twin XL Mattress Topper', price:25, condition:'Like New', category:'Dorm & Living', image:'images/figma/mattress-topper.png', location:locations[0], seller:'alex', description:'Twin XL topper for a dorm bed. Ask about measurements and condition before pickup.'}
  ];
  const sellers = {
    jeffery:{name:'Jeffery_price67', initials:'JP', rating:'4.0', reviews:212, sales:300, since:'Aug 2023'},
    sarah:{name:'Sarah Thompson', initials:'ST', rating:'4.9', reviews:27, sales:18, since:'Aug 2024'},
    priya:{name:'Priya Shah', initials:'PS', rating:'4.8', reviews:12, sales:8, since:'Sep 2024'},
    tyler:{name:'Tyler Brooks', initials:'TB', rating:'4.8', reviews:12, sales:9, since:'Aug 2024'},
    hannah:{name:'Hannah Wilson', initials:'HW', rating:'4.9', reviews:16, sales:11, since:'Aug 2024'},
    alex:{name:'Alex Rivera', initials:'AR', rating:'4.8', reviews:12, sales:8, since:'Sep 2024'},
    david:{name:'David Kim', initials:'DK', rating:'4.8', reviews:12, sales:8, since:'Sep 2024'},
    emily:{name:'Emily Chen', initials:'EC', rating:'4.8', reviews:12, sales:8, since:'Sep 2024'}
  };
  // These four sample items belong to the current demo profile in every view.
  for (const item of samples.slice(0,4)) item.seller = 'self';
  function safeImage(value) {
    return typeof value === 'string' && /^(images\/[\w./-]+|data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+)$/.test(value) && !value.includes('..');
  }
  function validateListing(data) {
    if (!String(data.title || '').trim() || String(data.title).length > 80) return 'Enter an item title of 1–80 characters.';
    if (String(data.price).trim() === '' || !Number.isFinite(Number(data.price)) || Number(data.price) < 0 || Number(data.price) > 100000) return 'Enter a price between $0 and $100,000.';
    if (!categories.includes(data.category)) return 'Choose an item category.';
    if (!conditions.includes(data.condition)) return 'Choose an item condition.';
    if (!locations.includes(data.location)) return 'Choose a campus pickup spot.';
    if (!String(data.description || '').trim() || String(data.description).length > 2000) return 'Enter a description of 1–2,000 characters.';
    return '';
  }
  function combineListings(custom) {
    const valid = Array.isArray(custom) ? custom.filter(i => i && typeof i.id === 'string' && !validateListing(i)).map(item => {
      const original = samples.find(sample => sample.id === item.id);
      return {...original, ...item, seller:item.seller || original?.seller || 'self'};
    }) : [];
    return [...samples.filter(i => !valid.some(c => c.id === i.id)), ...valid];
  }
  function filterListings(items, status = {}, filters = {}) {
    let result = items.filter(i => !['sold','deleted'].includes(status[i.id])
      && (!filters.q || (i.title+' '+i.category+' '+i.description).toLowerCase().includes(filters.q.trim().toLowerCase()))
      && (!filters.category || i.category === filters.category)
      && (!filters.condition || i.condition === filters.condition)
      && (!filters.price || i.price <= Number(filters.price))
      && (!filters.location || i.location === filters.location));
    if (filters.sort === 'low') result.sort((a,b) => a.price-b.price);
    else if (filters.sort === 'high') result.sort((a,b) => b.price-a.price);
    else result.sort((a,b) => (b.createdAt || 0)-(a.createdAt || 0));
    return result;
  }
  function isFuturePickup(date, time, now = new Date()) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return false;
    const value = new Date(date+'T'+time);
    const [year,month,day] = date.split('-').map(Number);
    return Number.isFinite(value.getTime()) && value.getFullYear() === year && value.getMonth() === month-1 && value.getDate() === day && value > now;
  }
  return {samples, sellers, categories, conditions, locations, safeImage, validateListing, combineListings, filterListings, isFuturePickup};
});
