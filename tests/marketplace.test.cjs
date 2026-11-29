const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../js/marketplace.js');
const listing = {...M.samples[0], id:'local-test', price:25, seller:'self'};

test('edits replace an existing sample instead of duplicating it', () => {
  const edited = {...M.samples[0],price:500};
  const combined = M.combineListings([edited,listing]);
  assert.equal(combined.filter(i=>i.id==='macbook').length,1);
  assert.equal(combined.find(i=>i.id==='macbook').price,500);
  assert.equal(combined.length,M.samples.length+1);
  assert.equal(M.samples[0].price,650);
});
test('malformed stored listings do not break the marketplace', () => {
  assert.equal(M.combineListings(null).length,M.samples.length);
  assert.equal(M.combineListings([null,{}, {...listing,price:'invalid'}]).length,M.samples.length);
});
test('managed sample items and legacy edits keep the current profile as seller', () => {
  for (const id of ['macbook','textbook','chair','fridge']) assert.equal(M.samples.find(i=>i.id===id).seller,'self');
  const legacy = {...M.samples[0],price:500}; delete legacy.seller;
  assert.equal(M.combineListings([legacy]).find(i=>i.id==='macbook').seller,'self');
  assert.notEqual(M.samples.find(i=>i.id==='hoodie').seller,'self');
});
test('sold/deleted listings stay out of search and map results', () => {
  const result = M.filterListings(M.samples,{macbook:'sold',textbook:'deleted'});
  assert.ok(!result.some(i=>['macbook','textbook'].includes(i.id)));
});
test('search, category, condition, price, and location filters compose', () => {
  const result = M.filterListings(M.samples,{}, {q:'calculator',category:'Electronics',condition:'Good',price:100,location:'Library Entrance'});
  assert.deepEqual(result.map(i=>i.id),['calculator']);
  assert.equal(M.filterListings(M.samples,{}, {q:'calculator',price:25}).length,0);
});
test('price ordering and newest ordering do not mutate source data', () => {
  const source = [M.samples[0],{...listing,createdAt:100},M.samples[1]];
  assert.equal(M.filterListings(source,{}, {sort:'newest'})[0].id,'local-test');
  assert.deepEqual(M.filterListings(source,{}, {sort:'low'}).map(i=>i.price),[25,35,650]);
  assert.equal(source[0].id,'macbook');
});
test('listing validation accepts free items and rejects invalid prices or whitespace', () => {
  assert.equal(M.validateListing({...listing,price:0}),'');
  for (const price of ['',-1,Infinity,NaN,100001]) assert.ok(M.validateListing({...listing,price}));
  assert.ok(M.validateListing({...listing,title:'   '}));
  assert.ok(M.validateListing({...listing,description:'   '}));
  assert.ok(M.validateListing({...listing,category:'Unknown'}));
});
test('only local and supported uploaded image sources are accepted', () => {
  assert.ok(M.safeImage('images/figma/macbook.png'));
  assert.ok(M.safeImage('data:image/png;base64,YWJj'));
  for (const value of ['javascript:alert(1)','https://example.com/x.png','images/../../secret.png','data:image/svg+xml,<svg>',null]) assert.equal(M.safeImage(value),false);
});
test('pickup time must be valid and strictly in the future', () => {
  const now = new Date('2026-11-28T15:00');
  assert.ok(M.isFuturePickup('2026-11-29','10:30',now));
  assert.equal(M.isFuturePickup('2026-11-28','15:00',now),false);
  assert.equal(M.isFuturePickup('2026-11-27','10:30',now),false);
  assert.equal(M.isFuturePickup('2026-11-29','25:00',now),false);
  assert.equal(M.isFuturePickup('invalid','10:30',now),false);
  assert.equal(M.isFuturePickup('2027-02-30','10:30',now),false);
});
