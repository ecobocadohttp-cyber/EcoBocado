// ─── MENUS ───
const MENUS = {
  "🍔 Hamburguesas": [
    {emo:"🍔",name:"Hamburguesa Clásica",   desc:"Carne, lechuga, tomate, queso",      price:2800},
    {emo:"🍟",name:"Papas fritas grandes",  desc:"Crujientes y bien doradas",           price:1200},
    {emo:"🥤",name:"Bebida 500ml",          desc:"Agua, Coca-Cola, Sprite o jugo",      price:800},
    {emo:"🧁",name:"Postre del día",        desc:"Consultar disponibilidad",            price:1400},
    {emo:"🍔",name:"Combo Doble",           desc:"2 hamburguesas + papas + bebida",     price:5500},
  ],
  "🍕 Pizzas & Pastas": [
    {emo:"🍕",name:"Pizza Mozzarella",      desc:"8 porciones, masa artesanal",         price:3600},
    {emo:"🍝",name:"Pasta al Pesto",        desc:"Con albahaca fresca y nueces",        price:2900},
    {emo:"🍷",name:"Copa de vino",          desc:"Tinto o blanco de la casa",           price:1800},
    {emo:"🥗",name:"Ensalada mixta",        desc:"Verde, tomate, zanahoria",            price:1600},
    {emo:"🍰",name:"Tiramisú",             desc:"Porción individual",                  price:1900},
  ],
  "☕ Café & Infusiones": [
    {emo:"☕",name:"Cappuccino",            desc:"Espresso con leche cremosa",          price:950},
    {emo:"🍵",name:"Té de hierbas",         desc:"Manzanilla, menta o tilo",            price:750},
    {emo:"🥐",name:"Medialunas x3",         desc:"Recién horneadas, con manteca",       price:1100},
    {emo:"🧇",name:"Tostadas francesas",    desc:"Con miel y queso crema",              price:1400},
    {emo:"🍰",name:"Tarta del día",         desc:"Consultar sabor del día",             price:1600},
  ],
  "🍣 Sushi": [
    {emo:"🍣",name:"Combo 12 piezas",       desc:"Variado salmón y palta",              price:4200},
    {emo:"🍱",name:"Bento Box",             desc:"Arroz + 8 nigiris + miso",            price:5800},
    {emo:"🥢",name:"Edamame",              desc:"Con sal de mar y limón",               price:900},
    {emo:"🍶",name:"Sake frío",            desc:"Vaso 150ml",                           price:1500},
    {emo:"🥗",name:"Ensalada wakame",       desc:"Algas, sésamo, jengibre",             price:1300},
  ],
  "🥩 Parrilla": [
    {emo:"🥩",name:"Entraña simple",        desc:"400g con chimichurri casero",         price:5200},
    {emo:"🌽",name:"Choclo a la parrilla",  desc:"Con manteca de hierbas",              price:1200},
    {emo:"🥗",name:"Ensalada de campo",     desc:"Verdes, cebolla morada, tomate",      price:1800},
    {emo:"🍺",name:"Cerveza artesanal",     desc:"Rubia o negra 500ml",                 price:1600},
    {emo:"🍞",name:"Pan de campo",          desc:"Recién horneado con aceite",          price:800},
  ]
};

const COMERCIOS=[
  {id:1, nombre:"McDonald's Pilar",    cat:"Gastronomía",emoji:"🍔",lat:-34.4485,lng:-58.9060,dir:"Pilar Centro",     menu:"🍔 Hamburguesas"},
  {id:2, nombre:"Burger King Pilar",   cat:"Gastronomía",emoji:"🍔",lat:-34.4470,lng:-58.9050,dir:"Las Palmas",       menu:"🍔 Hamburguesas"},
  {id:3, nombre:"Mostaza Pilar",       cat:"Gastronomía",emoji:"🍟",lat:-34.4490,lng:-58.9070,dir:"Centro",           menu:"🍔 Hamburguesas"},
  {id:4, nombre:"KFC Pilar",           cat:"Gastronomía",emoji:"🍗",lat:-34.4465,lng:-58.9040,dir:"Las Palmas",       menu:"🍔 Hamburguesas"},
  {id:5, nombre:"Subway Pilar",        cat:"Gastronomía",emoji:"🥪",lat:-34.4478,lng:-58.9055,dir:"Paseo Champagnat", menu:"🍔 Hamburguesas"},
  {id:6, nombre:"Kansas Grill",        cat:"Gastronomía",emoji:"🥩",lat:-34.4460,lng:-58.9005,dir:"Km 50",            menu:"🥩 Parrilla"},
  {id:7, nombre:"Rock & Fellers",      cat:"Gastronomía",emoji:"🍔",lat:-34.4455,lng:-58.9008,dir:"Las Palmas",       menu:"🍔 Hamburguesas"},
  {id:8, nombre:"La Parolaccia",       cat:"Gastronomía",emoji:"🍝",lat:-34.4468,lng:-58.9015,dir:"Las Palmas",       menu:"🍕 Pizzas & Pastas"},
  {id:9, nombre:"Club Milanesa",       cat:"Gastronomía",emoji:"🍽️",lat:-34.4462,lng:-58.9010,dir:"Las Palmas",       menu:"🍔 Hamburguesas"},
  {id:10,nombre:"TGI Fridays",         cat:"Gastronomía",emoji:"🍖",lat:-34.4475,lng:-58.9025,dir:"Las Palmas",       menu:"🍔 Hamburguesas"},
  {id:11,nombre:"Fabric Sushi",        cat:"Gastronomía",emoji:"🍣",lat:-34.4465,lng:-58.9012,dir:"Las Palmas",       menu:"🍣 Sushi"},
  {id:12,nombre:"SushiClub Pilar",     cat:"Gastronomía",emoji:"🍱",lat:-34.4470,lng:-58.9020,dir:"Las Palmas",       menu:"🍣 Sushi"},
  {id:13,nombre:"Dashi Sushi",         cat:"Gastronomía",emoji:"🍣",lat:-34.4500,lng:-58.9080,dir:"Centro",           menu:"🍣 Sushi"},
  {id:14,nombre:"Starbucks Pilar",     cat:"Gastronomía",emoji:"☕",lat:-34.4475,lng:-58.9040,dir:"Las Palmas",       menu:"☕ Café & Infusiones"},
  {id:15,nombre:"Havanna Pilar",       cat:"Gastronomía",emoji:"☕",lat:-34.4472,lng:-58.9035,dir:"Las Palmas",       menu:"☕ Café & Infusiones"},
  {id:16,nombre:"Bonafide Pilar",      cat:"Gastronomía",emoji:"☕",lat:-34.4482,lng:-58.9055,dir:"Champagnat",       menu:"☕ Café & Infusiones"},
  {id:17,nombre:"Café Martínez",       cat:"Gastronomía",emoji:"☕",lat:-34.4490,lng:-58.9065,dir:"Centro",           menu:"☕ Café & Infusiones"},
  {id:18,nombre:"Tienda de Café",      cat:"Gastronomía",emoji:"☕",lat:-34.4468,lng:-58.9030,dir:"Las Palmas",       menu:"☕ Café & Infusiones"},
  {id:19,nombre:"Kentucky Pizzería",   cat:"Gastronomía",emoji:"🍕",lat:-34.4480,lng:-58.9070,dir:"Centro",           menu:"🍕 Pizzas & Pastas"},
  {id:20,nombre:"La Farola",           cat:"Gastronomía",emoji:"🍕",lat:-34.4575,lng:-58.9142,dir:"Centro",           menu:"🍕 Pizzas & Pastas"},
  {id:21,nombre:"Banchero Pilar",      cat:"Gastronomía",emoji:"🍕",lat:-34.4478,lng:-58.9052,dir:"Las Palmas",       menu:"🍕 Pizzas & Pastas"},
  {id:22,nombre:"Antares Pilar",       cat:"Gastronomía",emoji:"🍺",lat:-34.4480,lng:-58.9050,dir:"Champagnat",       menu:"🥩 Parrilla"},
  {id:23,nombre:"Temple Bar",          cat:"Gastronomía",emoji:"🍻",lat:-34.4495,lng:-58.9068,dir:"Centro",           menu:"🥩 Parrilla"},
  {id:24,nombre:"Growlers Pilar",      cat:"Gastronomía",emoji:"🍺",lat:-34.4470,lng:-58.9045,dir:"Las Palmas",       menu:"🥩 Parrilla"},
  {id:25,nombre:"Lo de Jesús",         cat:"Gastronomía",emoji:"🥩",lat:-34.4450,lng:-58.9020,dir:"Km 50",            menu:"🥩 Parrilla"},
  {id:26,nombre:"Parrilla El Rancho",  cat:"Gastronomía",emoji:"🥩",lat:-34.4520,lng:-58.9090,dir:"Centro",           menu:"🥩 Parrilla"},
  {id:27,nombre:"Don Benito",          cat:"Gastronomía",emoji:"🥩",lat:-34.4200,lng:-58.8800,dir:"Fátima",           menu:"🥩 Parrilla"},
  {id:28,nombre:"Dean & Dennys",       cat:"Gastronomía",emoji:"🍔",lat:-34.4465,lng:-58.9035,dir:"Las Palmas",       menu:"🍔 Hamburguesas"},
  {id:29,nombre:"Big Pons Pilar",      cat:"Gastronomía",emoji:"🍔",lat:-34.4505,lng:-58.9095,dir:"Centro",           menu:"🍔 Hamburguesas"},
  {id:30,nombre:"Green Eat",           cat:"Gastronomía",emoji:"🥗",lat:-34.4462,lng:-58.9022,dir:"Las Palmas",       menu:"🍕 Pizzas & Pastas"},
  {id:31,nombre:"Tea Connection",      cat:"Gastronomía",emoji:"🍵",lat:-34.4472,lng:-58.9030,dir:"Las Palmas",       menu:"☕ Café & Infusiones"},
  {id:32,nombre:"Pertutti",            cat:"Gastronomía",emoji:"🍝",lat:-34.4488,lng:-58.9062,dir:"Centro",           menu:"🍕 Pizzas & Pastas"},
  {id:33,nombre:"Parador Fátima",      cat:"Gastronomía",emoji:"☕",lat:-34.4190,lng:-58.8790,dir:"Fátima",           menu:"☕ Café & Infusiones"},
  {id:34,nombre:"Restaurante Ruta 8",  cat:"Gastronomía",emoji:"🍽️",lat:-34.4210,lng:-58.8820,dir:"Fátima",           menu:"🥩 Parrilla"}
];

// ─── STATE ───
// cart: { [comercioId]: { comercio, items: { [itemIdx]: qty } } }
let cart = {};
let promoApplied = false;

const fmt = n => '$' + n.toLocaleString('es-AR');

function cartTotals() {
  let items=0, subtotal=0;
  Object.values(cart).forEach(g => {
    const menu = MENUS[g.comercio.menu] || MENUS["🍔 Hamburguesas"];
    Object.entries(g.items).forEach(([i,q]) => { subtotal += menu[i].price * q; items += q; });
  });
  return {items, subtotal};
}

function refreshBadge() {
  const {items} = cartTotals();
  const el = document.getElementById('cartBadge');
  el.textContent = items;
  el.classList.remove('pop'); void el.offsetWidth; if(items>0) el.classList.add('pop');
}

// ─── MAP ───
const BOUNDS = L.latLngBounds(L.latLng(-34.530,-59.050),L.latLng(-34.390,-58.820));
const map = L.map('map',{center:[-34.4580,-58.9145],zoom:14,minZoom:12,maxZoom:18,maxBounds:BOUNDS,maxBoundsViscosity:0.9});
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',{attribution:'© OpenStreetMap © CARTO',subdomains:'abcd',maxZoom:20}).addTo(map);

let markers={}, activeId=null, userMarker=null, radiusCircle=null, userLatLng=null, activeCat='Todos', searchQuery='';

function mkIcon(c, active=false) {
  return L.divIcon({html:`<div class="mk-pin${active?' mk-active':''}"><span>${c.emoji}</span></div>`,className:'',iconSize:[40,40],iconAnchor:[20,40],popupAnchor:[0,-44]});
}
COMERCIOS.forEach(c => {
  const m = L.marker([c.lat,c.lng],{icon:mkIcon(c)}).addTo(map)
    .bindPopup(`<div class="pop-body"><div class="pop-name">${c.emoji} ${c.nombre}</div><div class="pop-cat">${c.cat}</div><div class="pop-addr">📍 ${c.dir}</div></div><button class="pop-btn" onclick="openModal(${c.id})">🛒 Ver menú y pedir</button>`);
  m.on('click',()=>activateComercio(c.id));
  markers[c.id]=m;
});

// ─── CATEGORIES ───
['Todos',...new Set(COMERCIOS.map(c=>c.cat))].forEach(cat => {
  const p=document.createElement('button');
  p.className='cat-pill'+(cat==='Todos'?' active':'');
  p.textContent=cat;
  p.onclick=()=>{ activeCat=cat; document.querySelectorAll('.cat-pill').forEach(x=>x.classList.remove('active')); p.classList.add('active'); renderList(); };
  document.getElementById('catContainer').appendChild(p);
});

// ─── LIST ───
function filtered() {
  return COMERCIOS.filter(c=>(activeCat==='Todos'||c.cat===activeCat)&&c.nombre.toLowerCase().includes(searchQuery.toLowerCase()))
    .map(c=>userLatLng?{...c,dist:map.distance(userLatLng,[c.lat,c.lng])}:{...c,dist:null})
    .sort((a,b)=>(a.dist??Infinity)-(b.dist??Infinity));
}

function renderList() {
  const list=document.getElementById('commerceList'), empty=document.getElementById('emptyState'), data=filtered();
  [...list.children].forEach(el=>{if(!el.classList.contains('empty-state'))el.remove();});
  document.getElementById('resultsCount').textContent=`${data.length} encontrado${data.length!==1?'s':''}`;
  if(!data.length){empty.classList.add('visible');return;}
  empty.classList.remove('visible');
  COMERCIOS.forEach(c=>{data.find(d=>d.id===c.id)?markers[c.id].addTo(map):map.removeLayer(markers[c.id]);});
  data.forEach(c=>{
    const card=document.createElement('div');
    card.className='commerce-card'+(c.id===activeId?' active':'');
    card.dataset.id=c.id;
    const distHtml=c.dist!==null?`<span class="card-dist">📍 ${c.dist<1000?Math.round(c.dist)+' m':(c.dist/1000).toFixed(1)+' km'}</span>`:'';
    card.innerHTML=`<div class="card-inner"><div class="card-row"><div><div class="card-cat">${c.cat}</div><div class="card-name">${c.nombre}</div></div><div class="card-emo">${c.emoji}</div></div><div class="card-bot"><span class="card-addr">📍 ${c.dir}</span>${distHtml}</div></div><button class="btn-pedir" data-id="${c.id}">🛒 Ver menú y pedir</button>`;
    card.querySelector('.card-inner').addEventListener('click',()=>activateComercio(c.id));
    card.querySelector('.btn-pedir').addEventListener('click',e=>{e.stopPropagation();openModal(c.id);});
    list.insertBefore(card,empty);
  });
}

function activateComercio(id) {
  if(activeId&&markers[activeId]){const p=COMERCIOS.find(c=>c.id===activeId);if(p){markers[activeId].setIcon(mkIcon(p));map.closePopup();}}
  activeId=id;
  const c=COMERCIOS.find(x=>x.id===id);if(!c)return;
  markers[id].setIcon(mkIcon(c,true)); markers[id].openPopup();
  map.flyTo([c.lat,c.lng],16,{duration:.8});
  document.querySelectorAll('.commerce-card').forEach(el=>el.classList.toggle('active',parseInt(el.dataset.id)===id));
  document.querySelector(`.commerce-card[data-id="${id}"]`)?.scrollIntoView({behavior:'smooth',block:'nearest'});
}

// ─── MODAL ───
window.openModal = function(id) {
  const c=COMERCIOS.find(x=>x.id===id);if(!c)return;
  document.getElementById('mEmo').textContent=c.emoji;
  document.getElementById('mTitle').textContent=c.nombre;
  document.getElementById('mCat').textContent=c.cat;
  document.getElementById('mAddr').textContent='📍 '+c.dir;
  const menu=MENUS[c.menu]||MENUS["🍔 Hamburguesas"];
  const container=document.getElementById('menuItems');
  container.innerHTML='';
  menu.forEach((item,idx)=>{
    const qty=(cart[id]?.items[idx])||0;
    const el=document.createElement('div');
    el.className='menu-item'+(qty>0?' in-cart':'');
    el.id=`mi-${id}-${idx}`;
    el.innerHTML=`
      <div class="item-emo">${item.emo}</div>
      <div class="item-info"><div class="item-name">${item.name}</div><div class="item-desc">${item.desc}</div></div>
      <span class="item-price">${fmt(item.price)}</span>
      <div class="item-qty${qty>0?' visible':''}" id="iqty-${id}-${idx}">
        <button class="qty-btn" onclick="chQty(${id},${idx},-1)">−</button>
        <span class="qty-num" id="iqn-${id}-${idx}">${qty}</span>
        <button class="qty-btn" onclick="chQty(${id},${idx},1)">+</button>
      </div>
      ${qty===0?`<button class="item-add" id="iadd-${id}-${idx}" onclick="chQty(${id},${idx},1)">+</button>`:''}
    `;
    container.appendChild(el);
  });
  document.getElementById('overlay').classList.add('open');
};

window.chQty = function(cid, idx, delta) {
  const c=COMERCIOS.find(x=>x.id===cid);if(!c)return;
  if(!cart[cid]) cart[cid]={comercio:c,items:{}};
  const prev=cart[cid].items[idx]||0;
  const next=Math.max(0,prev+delta);
  if(next===0) delete cart[cid].items[idx]; else cart[cid].items[idx]=next;
  if(!Object.keys(cart[cid].items).length) delete cart[cid];
  // update modal UI
  const qEl=document.getElementById(`iqty-${cid}-${idx}`);
  const nEl=document.getElementById(`iqn-${cid}-${idx}`);
  const mEl=document.getElementById(`mi-${cid}-${idx}`);
  const aEl=document.getElementById(`iadd-${cid}-${idx}`);
  if(nEl) nEl.textContent=next;
  if(qEl) qEl.classList.toggle('visible',next>0);
  if(mEl) mEl.classList.toggle('in-cart',next>0);
  if(next>0&&aEl) aEl.remove();
  if(next===0&&mEl&&!mEl.querySelector('.item-add')){
    const btn=document.createElement('button');
    btn.className='item-add'; btn.id=`iadd-${cid}-${idx}`; btn.textContent='+';
    btn.onclick=()=>chQty(cid,idx,1); mEl.appendChild(btn);
  }
  refreshBadge();
  if(document.getElementById('cartDrawer').classList.contains('open')) renderDrawer();
};

document.getElementById('modalClose').addEventListener('click',()=>document.getElementById('overlay').classList.remove('open'));
document.getElementById('overlay').addEventListener('click',e=>{if(e.target===document.getElementById('overlay'))document.getElementById('overlay').classList.remove('open');});

// ─── DRAWER ───
function renderDrawer() {
  const body=document.getElementById('drawerBody');
  const footer=document.getElementById('drawerFooter');
  const emptyEl=document.getElementById('cartEmpty');
  const {items,subtotal}=cartTotals();
  document.getElementById('drawerSub').textContent=`${items} ítem${items!==1?'s':''} · ${fmt(subtotal)}`;
  const groups=Object.entries(cart);
  [...body.children].forEach(el=>{if(el!==emptyEl)el.remove();});
  if(!groups.length){emptyEl.style.display='flex';footer.style.display='none';return;}
  emptyEl.style.display='none'; footer.style.display='block';
  groups.forEach(([cid,group])=>{
    const c=group.comercio;
    const menu=MENUS[c.menu]||MENUS["🍔 Hamburguesas"];
    let groupSub=0;
    let rowsHTML='';
    Object.entries(group.items).forEach(([idx,qty])=>{
      const item=menu[idx]; const lineSub=item.price*qty; groupSub+=lineSub;
      rowsHTML+=`<div class="cart-item-row">
        <span class="ci-emo">${item.emo}</span>
        <div class="ci-info"><div class="ci-name">${item.name}</div><div class="ci-price">${fmt(item.price)} c/u</div></div>
        <div class="ci-qty">
          <button class="ci-q-btn" onclick="dChQty(${cid},${idx},-1)">−</button>
          <span class="ci-q-num">${qty}</span>
          <button class="ci-q-btn" onclick="dChQty(${cid},${idx},1)">+</button>
        </div>
        <span class="ci-subtotal">${fmt(lineSub)}</span>
      </div>`;
    });
    const g=document.createElement('div');
    g.className='cart-group';
    g.innerHTML=`<div class="cart-group-head"><span class="cgh-emo">${c.emoji}</span><span class="cgh-name">${c.nombre}</span><span style="font-size:.78rem;color:var(--gm);font-weight:600;margin-right:4px">${fmt(groupSub)}</span><button class="cgh-del" onclick="delGroup(${cid})">🗑 Quitar</button></div>${rowsHTML}`;
    body.insertBefore(g,emptyEl);
  });
  // summary
  const delivery=subtotal>0?500:0;
  const discount=promoApplied?Math.round(subtotal*.1):0;
  const total=subtotal+delivery-discount;
  document.getElementById('cartSummary').innerHTML=`
    <div class="summary-row"><span class="s-label">Subtotal (${items} ítems)</span><span class="s-val">${fmt(subtotal)}</span></div>
    <div class="summary-row"><span class="s-label">🛵 Costo de envío</span><span class="s-val">${fmt(delivery)}</span></div>
    ${discount?`<div class="summary-row" style="color:var(--gm)"><span class="s-label">🏷️ Descuento 10%</span><span class="s-val">- ${fmt(discount)}</span></div>`:''}
    <div class="summary-row total"><span class="s-label">Total</span><span class="s-val">${fmt(total)}</span></div>
  `;
}

window.dChQty = function(cid,idx,delta) {
  chQty(parseInt(cid),parseInt(idx),delta);
};
window.delGroup = function(cid) {
  delete cart[cid]; refreshBadge(); renderDrawer();
};

document.getElementById('btnCart').addEventListener('click',()=>{renderDrawer();document.getElementById('cartDrawer').classList.add('open');document.getElementById('drawerOverlay').classList.add('open');});
document.getElementById('drawerClose').addEventListener('click',()=>{document.getElementById('cartDrawer').classList.remove('open');document.getElementById('drawerOverlay').classList.remove('open');});
document.getElementById('drawerOverlay').addEventListener('click',()=>{document.getElementById('cartDrawer').classList.remove('open');document.getElementById('drawerOverlay').classList.remove('open');});

document.getElementById('promoBtn').addEventListener('click',()=>{
  const v=document.getElementById('promoInput').value.trim().toUpperCase();
  if(['ECOBOCADO','VERDE10','ECO10'].includes(v)){
    if(promoApplied){showNotif('Ya aplicaste un código',true,'⚠️');return;}
    promoApplied=true; renderDrawer(); showNotif('¡Código aplicado! 10% de descuento 🎉',false,'🏷️');
  } else { showNotif('Código inválido',true,'❌'); }
});

document.getElementById('checkoutBtn').addEventListener('click',()=>{
  if(!cartTotals().items){return;}
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('open');
  cart={}; promoApplied=false; refreshBadge();
  document.getElementById('promoInput').value='';
  renderDrawer();
  document.getElementById('successOverlay').classList.add('show');
});
document.getElementById('successBack').addEventListener('click',()=>{
  document.getElementById('successOverlay').classList.remove('show');
});

// ─── SEARCH ───
document.getElementById('searchInput').addEventListener('input',e=>{searchQuery=e.target.value;renderList();});

// ─── GEO ───
document.getElementById('btnLocate').addEventListener('click',()=>{
  if(!navigator.geolocation){showNotif('Sin soporte de geolocalización',true);return;}
  showNotif('Buscando ubicación…',false,'🔍');
  navigator.geolocation.getCurrentPosition(pos=>{
    userLatLng=L.latLng(pos.coords.latitude,pos.coords.longitude);
    if(!BOUNDS.contains(userLatLng)){showNotif('Fuera del área de Pilar',true,'⚠️');renderList();return;}
    if(userMarker)map.removeLayer(userMarker);
    userMarker=L.marker(userLatLng,{icon:L.divIcon({html:`<div style="width:18px;height:18px;background:#3D6B24;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 5px rgba(61,107,36,.25)"></div>`,className:'',iconSize:[18,18],iconAnchor:[9,9]}),zIndexOffset:1000}).addTo(map);
    if(radiusCircle)map.removeLayer(radiusCircle);
    radiusCircle=L.circle(userLatLng,{radius:1000,color:'#5A9E3A',fillColor:'#5A9E3A',fillOpacity:.06,weight:1.5,dashArray:'6 4'}).addTo(map);
    map.flyTo(userLatLng,15,{duration:1}); renderList();
    showNotif('Ubicación encontrada · ordenados por cercanía',false,'📍');
  },err=>{showNotif({1:'Permiso denegado',2:'No se pudo obtener posición',3:'Tiempo agotado'}[err.code]||'Error',true,'❌');},{enableHighAccuracy:true,timeout:10000});
});

// ─── NOTIF ───
let nTimer;
function showNotif(msg,err=false,icon='📍'){
  const el=document.getElementById('notif'); clearTimeout(nTimer); el.classList.remove('show','err');
  document.getElementById('notifMsg').textContent=msg; document.getElementById('notifIcon').textContent=icon;
  if(err)el.classList.add('err'); void el.offsetWidth; el.classList.add('show');
  nTimer=setTimeout(()=>el.classList.remove('show'),4000);
}

renderList();
