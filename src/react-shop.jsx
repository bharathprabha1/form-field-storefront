import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';

const ids = ['tee','tote','cap','sneaker','sweatshirt','linen-shirt','desert-boot','slide','scarf','crossbody','socks','slip-on'];
const money = n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const image = id=>'../assets/'+id+'.webp';
const initialBag=()=>{try{const raw=JSON.parse(localStorage.getItem('ff-react-bag-v1')||'{}');return Object.fromEntries(ids.filter(id=>Number.isInteger(raw?.[id])&&raw[id]>0&&raw[id]<=99).map(id=>[id,raw[id]]));}catch{return {}}};
function ProductCard({p,add}) {
  return <article className="col-6 col-lg-3"><div className="product-card">
    <div className="photo product-image"><img src={image(p.id)} alt={p.alt} width="620" height="620" loading="lazy" decoding="async"/>{p.tag&&<span className="tag">{p.tag}</span>}</div>
    <div className="product-info"><div><h3>{p.name}</h3><p>{p.detail}</p></div><span className="price">{money(p.price)}</span></div>
    <button className="outline-btn" onClick={()=>add(p.id)} aria-label={'Add '+p.name+' to React bag'}>Add to bag</button>
  </div></article>;
}
function Shop(){
 const [products,setProducts]=useState([]),[status,setStatus]=useState('loading'),[attempt,setAttempt]=useState(0),[query,setQuery]=useState(''),[category,setCategory]=useState('All'),[sort,setSort]=useState('featured'),[bag,setBag]=useState(initialBag),[message,setMessage]=useState('');
 const dialog=useRef(null),openButton=useRef(null);
 useEffect(()=>{const controller=new AbortController();setStatus('loading');
 fetch('../data/products.json',{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(rows=>{
 if(!Array.isArray(rows)||!rows.length||new Set(rows.map(x=>x?.id)).size!==rows.length||rows.some(p=>!p||!ids.includes(p.id)||!Number.isFinite(p.price)||p.price<=0||!['name','alt','detail','category','tag'].every(k=>typeof p[k]==='string')))throw Error('Invalid catalogue');
 setProducts(rows);setStatus('ready');
 }).catch(e=>{if(e.name!=='AbortError')setStatus('error')});return()=>controller.abort();},[attempt]);
 useEffect(()=>{try{localStorage.setItem('ff-react-bag-v1',JSON.stringify(bag))}catch{}},[bag]);
 const visible=useMemo(()=>{let rows=products.filter(p=>(category==='All'||p.category===category)&&[p.name,p.category,p.detail].join(' ').toLowerCase().includes(query.trim().toLowerCase())); if(sort==='low')rows.sort((a,b)=>a.price-b.price); if(sort==='high')rows.sort((a,b)=>b.price-a.price);if(sort==='name')rows.sort((a,b)=>a.name.localeCompare(b.name));return rows},[products,category,query,sort]);
 const lines=products.filter(p=>bag[p.id]).map(p=>({...p,quantity:bag[p.id]}));const count=lines.reduce((a,p)=>a+p.quantity,0),subtotal=lines.reduce((a,p)=>a+p.price*p.quantity,0),shipping=subtotal===0||subtotal>=100?0:6.95;
 function change(id,delta){setBag(old=>{const next={...old};const n=Math.max(0,Math.min(99,(old[id]||0)+delta));if(n)next[id]=n;else delete next[id];return next})}
 function add(id){change(id,1);setMessage('Bag updated: '+products.find(p=>p.id===id).name)}
 return <>
 <a href="#react-products" className="skip-link">Skip to products</a>
 <header className="site-header"><div className="announcement">Complimentary delivery on orders of $100 or more · Storefront demo</div><div className="container-fluid shell nav-wrap"><a className="wordmark velora-wordmark" href="../index.html"><span className="velora-lockup"><span>VELORA<span className="dot">.</span></span><span className="brand-tagline">Elevate the everyday</span></span></a><nav aria-label="Primary navigation"><a href="../index.html">Original shop</a><a className="nav-active" href="#react-products">React shop</a></nav><button ref={openButton} className="bag-btn" aria-haspopup="dialog" onClick={()=>dialog.current.showModal()}>Bag <span className="count">{count}</span></button></div></header>
 <main className="container-fluid shell react-main"><section className="react-intro"><div><p className="eyebrow">THE EVERYDAY COLLECTION</p><h1>Elevate the everyday.</h1><p>Explore the same VELORA collection in this component-driven React storefront.</p></div><div className="photo"><img src={image('tote')} alt="Olive canvas tote" width="620" height="620" decoding="async" fetchPriority="high"/></div></section>
 <section id="react-products" aria-labelledby="react-heading" className="collection"><div className="section-top"><h2 id="react-heading">Shop essentials</h2><p role="status" className="muted">{status==='ready'?visible.length+' products':''}</p></div>
 <div className="controls"><div className="filters" role="group" aria-label="Category">{['All','Apparel','Accessories','Footwear'].map(c=><button key={c} className={'filter '+(category===c?'active':'')} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="tools"><label className="search"><span className="visually-hidden">Search products</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products"/></label><label className="sort"><span className="visually-hidden">Sort products</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name A–Z</option></select></label></div></div>
 {status==='loading'&&<p role="status">Loading collection…</p>}{status==='error'&&<div className="empty"><p role="alert">The collection could not be loaded.</p><button className="outline-btn" onClick={()=>setAttempt(a=>a+1)}>Retry</button></div>}
 {status==='ready'&&(visible.length?<div className="row g-3 g-lg-4">{visible.map(p=><ProductCard key={p.id} p={p} add={add}/>)}</div>:<div className="empty"><h3>No products found</h3><button className="outline-btn" onClick={()=>{setQuery('');setCategory('All');setSort('featured')}}>Clear filters</button></div>)}
 <p className="react-status" role="status">{message}</p></section></main>
 <footer className="container-fluid shell"><a className="wordmark velora-wordmark" href="../index.html"><span className="velora-lockup"><span>VELORA<span className="dot">.</span></span><span className="brand-tagline">Elevate the everyday</span></span></a><p>React demonstration. No actual purchases.</p><a href="../evidence/">Engineering evidence</a><a href="../index.html">Original shop</a></footer>
 <dialog ref={dialog} aria-labelledby="react-bag-title" onClose={()=>openButton.current?.focus()}><div className="dialog-top"><h2 id="react-bag-title">Your bag</h2><button className="close-btn" aria-label="Close shopping bag" onClick={()=>dialog.current.close()}>×</button></div>
 <div className="react-bag-items">{!lines.length&&<p className="empty">Your bag is empty.</p>}{lines.map(p=><div className="bag-row" key={p.id}><img width="76" height="76" src={image(p.id)} alt=""/><div><h3>{p.name}</h3><div className="qty"><button aria-label={'Decrease '+p.name} onClick={()=>change(p.id,-1)}>−</button><span aria-label={'Quantity '+p.name}>{p.quantity}</span><button aria-label={'Increase '+p.name} onClick={()=>change(p.id,1)}>+</button><button className="remove" onClick={()=>setBag(old=>{const next={...old};delete next[p.id];return next})}>Remove</button></div></div><strong>{money(p.price*p.quantity)}</strong></div>)}</div>
 <div className="bag-bottom"><div className="total"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div className="charge"><span>Estimated delivery</span><span>{money(shipping)}</span></div><div className="total grand-total"><span>Estimated total</span><strong>{money(subtotal+shipping)}</strong></div><p className="muted">Demo only. No checkout information collected.</p><button className="primary-btn w-100" onClick={()=>dialog.current.close()}>Continue shopping</button></div></dialog></>
}
createRoot(document.getElementById('root')).render(<Shop/>);
