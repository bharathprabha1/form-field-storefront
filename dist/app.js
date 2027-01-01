/* VELORA — catalog, filters and persistent demo shopping bag. */
'use strict';
import {loadCatalog,escapeHTML,money} from './catalog.js';
const $ = window.jQuery;
let PRODUCTS = [];
const KEY='form-field-bag-v1', SAVED_KEY='form-field-saved-v1';
const FREE_DELIVERY=100, DELIVERY_FEE=6.95;
const findProduct = id => PRODUCTS.find(p=>p.id===id);
function loadBag(){
  try {
    const raw=JSON.parse(localStorage.getItem(KEY)||'{}');
    if(!raw||typeof raw!=='object'||Array.isArray(raw)) return {};
    return Object.fromEntries(Object.entries(raw).filter(([id,n])=>findProduct(id)&&Number.isInteger(n)&&n>0&&n<=99));
  } catch {return {};}
}
let bag={},saved=new Set(),savedOnly=false,category='All',toastTimer,catalogReady=false,quickId=null,quickTrigger=null;
function loadSaved(){
 try {const rows=JSON.parse(localStorage.getItem(SAVED_KEY)||'[]');return new Set(Array.isArray(rows)?rows.filter(id=>findProduct(id)):[]);}
 catch{return new Set();}
}
function saveSaved(){try{localStorage.setItem(SAVED_KEY,JSON.stringify([...saved]));}catch{/* memory-only fallback */}}
function toggleSaved(id){
 if(!findProduct(id))return;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 saveSaved();renderProducts();updateQuickSaved();
}
function updateQuickSaved(){
 if(!quickId)return;
 $('#quick-save').attr('aria-pressed',String(saved.has(quickId))).text(saved.has(quickId)?'Remove from saved':'Save item');
}
function setSavedFilter(value){
 savedOnly=value;$('#saved-filter').attr('aria-pressed',String(value));renderProducts();
}
function saveBag(){try{localStorage.setItem(KEY,JSON.stringify(bag));}catch{/* shopping remains usable in memory */}}
function renderProducts(){
 if(!catalogReady)return;
 const q=$('#search').val().trim().toLowerCase(), sort=$('#sort').val();
 let items=PRODUCTS.filter(p=>(!savedOnly||saved.has(p.id))&&(category==='All'||(category==='New'?p.tag==='New':p.category===category))&&[p.name,p.category,p.detail].join(' ').toLowerCase().includes(q));
 if(sort==='low')items.sort((a,b)=>a.price-b.price);
 if(sort==='high')items.sort((a,b)=>b.price-a.price);
 if(sort==='name')items.sort((a,b)=>a.name.localeCompare(b.name));
 $('#saved-count').text(saved.size);
 $('#result-count').text(items.length+' '+(items.length===1?'product':'products'));
 // Catalog IDs are validated; dynamic text is escaped before HTML interpolation.
 $('#products').html(items.map((p,i)=>`<div class="col-6 col-lg-3 product-enter" style="--item-order:${Math.min(i,7)}"><article class="product-card"><div class="product-image photo"><img src="assets/${p.id}.webp" alt="${escapeHTML(p.alt)}" width="620" height="620" loading="lazy" decoding="async">${p.tag?'<span class="tag">'+escapeHTML(p.tag)+'</span>':''}<button class="save-product" type="button" data-id="${p.id}" aria-label="Save ${escapeHTML(p.name)}" aria-pressed="${saved.has(p.id)}"><span aria-hidden="true">${saved.has(p.id)?'♥':'♡'}</span></button></div><div class="product-info"><div><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.detail)}</p></div><span class="price">${money(p.price)}</span></div><button class="detail-link" type="button" data-id="${p.id}" aria-label="View details for ${escapeHTML(p.name)}">View details</button><button class="outline-btn add" data-id="${p.id}" type="button" aria-label="Add ${escapeHTML(p.name)} to bag">Add to bag</button></article></div>`).join(''));
 $('#empty').prop('hidden',items.length!==0);
 $('#empty-message').text(savedOnly?'No saved items match these filters.':'Try another search or category.');
}
function notify(message){clearTimeout(toastTimer);$('#toast').text(message).addClass('visible');toastTimer=setTimeout(()=>$('#toast').removeClass('visible').text(''),2600);}
function renderBag(){
 const entries=Object.entries(bag), count=entries.reduce((n,[,q])=>n+q,0);
 $('#bag-count').text(count);
 $('#open-bag').attr('aria-label',`Open shopping bag, ${count} items`);
 const subtotal=entries.reduce((n,[id,q])=>n+findProduct(id).price*q,0);
 const fee=count&&subtotal<FREE_DELIVERY?DELIVERY_FEE:0;
 $('#subtotal').text(money(subtotal));
 $('#delivery').text(count?(fee?money(fee):'Free'):'—');
 $('#grand-total').text(money(subtotal+fee));
 $('#shipping-panel').prop('hidden',!count);
 $('#shipping-progress').val(Math.min(FREE_DELIVERY,subtotal));
 $('#shipping-message').text(subtotal>=FREE_DELIVERY?'Your bag qualifies for complimentary delivery.':`Add ${money(FREE_DELIVERY-subtotal)} more for complimentary delivery.`);
 $('#checkout').prop('disabled',!count);
 $('#checkout-message').prop('hidden',true).text('');
 $('#bag-items').html(entries.length?entries.map(([id,q])=>{
  const p=findProduct(id);
  return `<article class="bag-row"><div class="photo"><img src="assets/${id}.webp" alt="${escapeHTML(p.alt)}" width="620" height="620" loading="lazy" decoding="async"></div><div><h3>${escapeHTML(p.name)}</h3><p>${money(p.price)} each</p><div class="qty"><button data-id="${id}" data-change="-1" aria-label="Decrease ${escapeHTML(p.name)} quantity">−</button><span aria-label="Quantity">${q}</span><button data-id="${id}" data-change="1" aria-label="Increase ${escapeHTML(p.name)} quantity">+</button><button class="remove" data-id="${id}" data-change="remove" aria-label="Remove ${escapeHTML(p.name)}">Remove</button></div></div><strong>${money(p.price*q)}</strong></article>`;
 }).join(''):'<p class="muted py-4">Your bag is empty. Add an essential to get started.</p>');
}
function updateBag(id,change){
 if(!findProduct(id))return;
 const next=change==='remove'?0:Math.max(0,Math.min(99,(bag[id]||0)+Number(change)));
 if(next)bag[id]=next;else delete bag[id];
 saveBag();renderBag();
}
async function initializeCatalog() {
 $('#catalog-error').prop('hidden',true);
 $('#catalog-loading').prop('hidden',false);
 $('#collection').attr('aria-busy','true');
 try {
   PRODUCTS=await loadCatalog();
   bag=loadBag();saved=loadSaved();catalogReady=true;renderProducts();renderBag();
 } catch (err) {
   console.error('Catalog request failed:',err);
   $('#catalog-error').prop('hidden',false);
 } finally {
   $('#catalog-loading').prop('hidden',true);
   $('#collection').attr('aria-busy','false');
 }
}
$(function(){
 initializeCatalog();
 $('#retry-catalog').on('click',initializeCatalog);
 $('.filter').on('click',function(){category=$(this).data('category');$('.filter').removeClass('active').attr('aria-pressed','false');$(this).addClass('active').attr('aria-pressed','true');renderProducts();});
 $('#search').on('input',renderProducts);$('#sort').on('change',renderProducts);
 $('#saved-filter').on('click',()=>setSavedFilter(!savedOnly));
 $('#clear').on('click',()=>{setSavedFilter(false);$('#search').val('');$('#sort').val('featured');$('.filter[data-category="All"]').trigger('click').focus();});
 $('#products').on('click','.save-product',function(){
 const id=$(this).data('id');toggleSaved(id);
 const control=document.querySelector(`.save-product[data-id="${id}"]`);
 (control||document.getElementById('saved-filter')).focus();
 });
 const quick=document.getElementById('quick-view');
 function openQuick(id,trigger){
  const p=findProduct(id);if(!p){notify('The collection is still loading. Please try again.');return;}
  quickId=p.id;quickTrigger=trigger;
  $('#quick-image').attr({src:`assets/${p.id}.webp`,alt:p.alt});
  $('#quick-category').text(p.category);$('#quick-title').text(p.name);
  $('#quick-price').text(money(p.price));$('#quick-detail').text(p.detail);
  $('#quick-description').text(p.description);$('#quick-quantity').val(1);
  $('#quick-message').prop('hidden',true).text('');updateQuickSaved();
  quick.showModal();$('#close-quick').focus();
 }
 $('#products').on('click','.detail-link',function(){openQuick($(this).data('id'),this);});
 $('#featured-detail').on('click',function(){openQuick('tote',this);});
 $('[data-launch-id]').on('click',function(){openQuick($(this).data('launch-id'),this);});
 $('#shop-new').on('click',function(e){e.preventDefault();setSavedFilter(false);$('#search').val('');$('.filter[data-category="New"]').trigger('click');document.getElementById('collection-title').focus({preventScroll:true});document.getElementById('collection').scrollIntoView({block:'start'});});
 $('[data-collection-category],#view-all-essentials').on('click',function(e){
  e.preventDefault();const selected=$(this).attr('data-collection-category')||'All';
  setSavedFilter(false);$('#search').val('');$('.filter').filter(function(){return $(this).data('category')===selected;}).trigger('click');
  document.getElementById('collection-title').focus({preventScroll:true});document.getElementById('collection').scrollIntoView({block:'start'});
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&!e.repeat&&!document.querySelector('dialog[open]')&&!e.target.closest?.('input,textarea,select,[contenteditable]')){e.preventDefault();document.getElementById('search').focus();}
 });
 $('#close-quick').on('click',()=>quick.close());
 quick.addEventListener('close',()=>{
  const fallback=document.querySelector(`.detail-link[data-id="${quickId}"]`)||document.getElementById('saved-filter');
  (quickTrigger?.isConnected?quickTrigger:fallback).focus();quickId=null;quickTrigger=null;
 });
 $('#quick-save').on('click',()=>{if(quickId)toggleSaved(quickId);});
 $('#quick-add').on('click',()=>{
  const n=Number($('#quick-quantity').val()),p=findProduct(quickId);
  if(!p)return;
  if(!Number.isInteger(n)||n<1||n>99||(bag[quickId]||0)+n>99){
   $('#quick-message').prop('hidden',false).text('Choose a whole quantity from 1 to 99, within your bag limit.');
   $('#quick-quantity').focus();return;
  }
  updateBag(quickId,n);
  $('#quick-message').prop('hidden',false).text(`Added ${n} ${n===1?'item':'items'} to your bag.`);
 });
 $('#products').on('click','.add',function(){const id=$(this).data('id');if((bag[id]||0)>=99){notify('Maximum quantity reached.');return;}updateBag(id,1);notify(findProduct(id).name+' added to bag');});
 const dialog=document.getElementById('bag');
 $('#open-bag').on('click',()=>{renderBag();dialog.showModal();$('#close-bag').focus();});
 $('#close-bag').on('click',()=>dialog.close());
 dialog.addEventListener('close',()=>document.getElementById('open-bag').focus());
 dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 $('#bag-items').on('click','[data-change]',function(){const id=$(this).data('id'),change=$(this).attr('data-change');updateBag(id,change);const target=document.querySelector(`[data-id="${id}"][data-change="${change}"]`);(target||document.getElementById('close-bag')).focus();});
 $('#checkout').on('click',()=>$('#checkout-message').prop('hidden',false).text('Demo order reviewed successfully. No order or payment was submitted.'));
});
