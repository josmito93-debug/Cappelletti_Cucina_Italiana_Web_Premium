(() => {
  'use strict';
  const cfg = window.CAPPELLETTI_CONFIG;
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const money = n => new Intl.NumberFormat(cfg.restaurant.locale,{style:'currency',currency:cfg.restaurant.currency,minimumFractionDigits:2}).format(n);
  const categoryName = id => cfg.categories.find(c=>c.id===id)?.label || id;
  const productById = id => cfg.products.find(p=>p.id===id);

  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('cappelletti-cart') || '[]'); } catch { cart=[]; }
  let service = localStorage.getItem('cappelletti-service') || 'delivery';
  let activeCategory = 'todos';
  let activeProduct = null;
  let activeQty = 1;
  let toastTimer;

  const menuGrid = $('#menuGrid');
  const tabs = $('#categoryTabs');
  const search = $('#menuSearch');
  const cartDrawer = $('#cartDrawer');
  const drawerBackdrop = $('#drawerBackdrop');
  const modalBackdrop = $('#modalBackdrop');
  const productModal = $('#productModal');
  const checkoutModal = $('#checkoutModal');

  function init(){
    renderTabs(); renderMenu(); syncService(); renderCart(); bind(); updateStatus(); initReveal();
    $('#year').textContent = new Date().getFullYear();
    const reserve = `https://wa.me/${cfg.restaurant.whatsapp}?text=${encodeURIComponent('Hola, quiero reservar una mesa en Cappelletti. 🍝')}`;
    ['reservationTop','reservationHero','footerReservation'].forEach(id=>{const el=$('#'+id); if(el){el.href=reserve;el.target='_blank';el.rel='noopener';}});
  }

  function bind(){
    tabs.addEventListener('click', e=>{const b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.dataset.category;renderTabs();renderMenu();});
    search.addEventListener('input',renderMenu);
    menuGrid.addEventListener('click',e=>{const b=e.target.closest('[data-product-id]');if(b)openProduct(b.dataset.productId);});
    document.addEventListener('click',e=>{const b=e.target.closest('[data-product-id]');if(b && !menuGrid.contains(b) && !$('#cartUpsell').contains(b))openProduct(b.dataset.productId);});
    $$('.service-button').forEach(b=>b.addEventListener('click',()=>setService(b.dataset.service)));
    $('#headerOrderMode').addEventListener('click',()=>setService(service==='delivery'?'takeout':'delivery'));
    $('#openCart').addEventListener('click',openCart); $('#mobileCartBar').addEventListener('click',openCart);
    $('#closeCart').addEventListener('click',closeCart); drawerBackdrop.addEventListener('click',closeCart);
    $$('[data-cart-service]').forEach(b=>b.addEventListener('click',()=>setService(b.dataset.cartService)));
    $('#closeProduct').addEventListener('click',closeProduct); modalBackdrop.addEventListener('click',()=>{closeProduct();closeCheckout();});
    $('#productMinus').addEventListener('click',()=>{activeQty=Math.max(1,activeQty-1);updateProductTotal();});
    $('#productPlus').addEventListener('click',()=>{activeQty++;updateProductTotal();});
    $('#addProduct').addEventListener('click',addActiveProduct);
    $('#cartItems').addEventListener('click',handleCartActions);
    $('#cartUpsell').addEventListener('click',e=>{const b=e.target.closest('[data-upsell-id]');if(!b)return;quickAdd(b.dataset.upsellId);});
    $('#goCheckout').addEventListener('click',openCheckout);
    $('#closeCheckout').addEventListener('click',closeCheckout);
    $$('[data-checkout-service]').forEach(b=>b.addEventListener('click',()=>setService(b.dataset.checkoutService)));
    $('#checkoutForm').addEventListener('submit',sendOrder);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeProduct();closeCheckout();closeCart();}});
    const visual=$('#heroVisual');
    if(visual && matchMedia('(pointer:fine)').matches){visual.addEventListener('pointermove',e=>{const r=visual.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;visual.style.transform=`rotateY(${x*4}deg) rotateX(${-y*4}deg)`;});visual.addEventListener('pointerleave',()=>visual.style.transform='');}
  }

  function renderTabs(){tabs.innerHTML=cfg.categories.map(c=>`<button class="category-tab ${c.id===activeCategory?'is-active':''}" data-category="${c.id}" type="button">${c.label}</button>`).join('');}
  function renderMenu(){
    const q=search.value.trim().toLowerCase();
    const list=cfg.products.filter(p=>(activeCategory==='todos'||p.category===activeCategory)&&(!q||`${p.name} ${p.description}`.toLowerCase().includes(q)));
    menuGrid.innerHTML=list.length?list.map(p=>`<article class="menu-card reveal is-visible">
      <div class="menu-card__image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="menu-card__badge">${p.badge}</span></div>
      <div class="menu-card__body"><span class="menu-card__category">${categoryName(p.category)}</span><h3>${p.name}</h3><p>${p.description}</p>
      <div class="menu-card__bottom"><strong>${money(p.price)}</strong><button type="button" data-product-id="${p.id}" aria-label="Agregar ${p.name}">+</button></div></div></article>`).join(''):`<div class="empty-state"><strong>No encontramos ese plato.</strong><p>Prueba con otro nombre o categoría.</p></div>`;
  }

  function setService(next){service=next;localStorage.setItem('cappelletti-service',service);syncService();}
  function syncService(){
    $$('.service-button').forEach(b=>b.classList.toggle('is-active',b.dataset.service===service));
    $$('[data-cart-service]').forEach(b=>b.classList.toggle('is-active',b.dataset.cartService===service));
    $$('[data-checkout-service]').forEach(b=>b.classList.toggle('is-active',b.dataset.checkoutService===service));
    $('#headerOrderMode').textContent=service==='delivery'?'Delivery':'Retiro';
    $$('.delivery-field').forEach(f=>f.style.display=service==='delivery'?'flex':'none');
    $('#customerAddress').required=service==='delivery';
  }

  function openProduct(id){
    activeProduct=productById(id); if(!activeProduct)return; activeQty=1;
    $('#productModalImage').src=activeProduct.image;$('#productModalImage').alt=activeProduct.name;
    $('#productModalCategory').textContent=categoryName(activeProduct.category);$('#productModalTitle').textContent=activeProduct.name;
    $('#productModalDescription').textContent=activeProduct.description;$('#productModalPrice').textContent=money(activeProduct.price);$('#productNote').value='';
    updateProductTotal(); productModal.classList.add('is-open');productModal.setAttribute('aria-hidden','false');modalBackdrop.classList.add('is-open');lock();
  }
  function closeProduct(){productModal.classList.remove('is-open');productModal.setAttribute('aria-hidden','true');if(!checkoutModal.classList.contains('is-open')){modalBackdrop.classList.remove('is-open');unlock();}}
  function updateProductTotal(){$('#productQty').textContent=activeQty;$('#addProductTotal').textContent=money((activeProduct?.price||0)*activeQty);}
  function addActiveProduct(){if(!activeProduct)return;addToCart(activeProduct.id,activeQty,$('#productNote').value.trim());closeProduct();openCart();}
  function quickAdd(id){addToCart(id,1,'');toast('Agregado a tu orden');}
  function addToCart(id,qty,note){const key=`${id}|${note}`;const found=cart.find(i=>i.key===key);if(found)found.qty+=qty;else cart.push({key,id,qty,note});saveCart();renderCart();}
  function saveCart(){localStorage.setItem('cappelletti-cart',JSON.stringify(cart));}
  function subtotal(){return cart.reduce((s,i)=>s+(productById(i.id)?.price||0)*i.qty,0);}
  function count(){return cart.reduce((s,i)=>s+i.qty,0);}

  function renderCart(){
    const itemCount=count(), total=subtotal();
    $('#cartCount').textContent=itemCount;$('#mobileCartCount').textContent=itemCount;$('#mobileCartTotal').textContent=money(total);
    $('#mobileCartBar').classList.toggle('is-visible',itemCount>0);$('#cartSubtotal').textContent=money(total);$('#checkoutTotal').textContent=money(total);
    $('#goCheckout').disabled=!itemCount;$('#goCheckout').style.opacity=itemCount?'1':'.45';
    $('#cartItems').innerHTML=itemCount?cart.map((i,index)=>{const p=productById(i.id);return `<article class="cart-item"><img src="${p.image}" alt=""><div><h4>${p.name}</h4>${i.note?`<p>Nota: ${escapeHtml(i.note)}</p>`:''}<div class="cart-item__controls"><button data-action="minus" data-index="${index}" type="button">−</button><b>${i.qty}</b><button data-action="plus" data-index="${index}" type="button">+</button></div><button class="cart-item__remove" data-action="remove" data-index="${index}" type="button">Eliminar</button></div><strong class="cart-item__price">${money(p.price*i.qty)}</strong></article>`}).join(''):`<div class="empty-cart"><div class="empty-cart__icon">C</div><h3>Tu mesa está vacía.</h3><p>Agrega platos del menú y aquí podrás revisar toda la orden.</p></div>`;
    const upsellIds=['arancinni','crema-tomate','picada-caprese','polpette-sugo'].filter(id=>!cart.some(i=>i.id===id)).slice(0,3);
    $('#cartUpsell').innerHTML=itemCount&&upsellIds.length?`<h3>Un buen comienzo</h3><div class="upsell-list">${upsellIds.map(id=>{const p=productById(id);return `<div class="upsell-card"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><span>${money(p.price)}</span></div><button data-upsell-id="${id}" type="button">+</button></div>`}).join('')}</div>`:'';
  }
  function handleCartActions(e){const b=e.target.closest('[data-action]');if(!b)return;const idx=Number(b.dataset.index), item=cart[idx];if(!item)return;if(b.dataset.action==='plus')item.qty++;if(b.dataset.action==='minus'){item.qty--;if(item.qty<=0)cart.splice(idx,1);}if(b.dataset.action==='remove')cart.splice(idx,1);saveCart();renderCart();}
  function openCart(){cartDrawer.classList.add('is-open');cartDrawer.setAttribute('aria-hidden','false');drawerBackdrop.classList.add('is-open');lock();}
  function closeCart(){cartDrawer.classList.remove('is-open');cartDrawer.setAttribute('aria-hidden','true');drawerBackdrop.classList.remove('is-open');if(!productModal.classList.contains('is-open')&&!checkoutModal.classList.contains('is-open'))unlock();}
  function openCheckout(){if(!cart.length){toast('Agrega al menos un plato');return;}closeCart();syncService();checkoutModal.classList.add('is-open');checkoutModal.setAttribute('aria-hidden','false');modalBackdrop.classList.add('is-open');lock();}
  function closeCheckout(){checkoutModal.classList.remove('is-open');checkoutModal.setAttribute('aria-hidden','true');modalBackdrop.classList.remove('is-open');unlock();}

  function sendOrder(e){
    e.preventDefault();
    const name=$('#customerName').value.trim(),phone=$('#customerPhone').value.trim(),address=$('#customerAddress').value.trim(),payment=$('#paymentMethod').value;
    if(!name||!phone||!payment||(service==='delivery'&&!address)){toast('Completa los datos obligatorios');return;}
    const now=new Date();const order=`CAP-${String(now.getDate()).padStart(2,'0')}${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}`;
    const lines=cart.map((i,n)=>{const p=productById(i.id);return `${n+1}. ${i.qty} × ${p.name} — ${money(p.price*i.qty)}${i.note?`\n   ↳ Nota: ${i.note}`:''}`;}).join('\n\n');
    const message=[
      `🍝 *NUEVA ORDEN — CAPPELLETTI*`,`Orden: *${order}*`,``,
      `*TIPO DE PEDIDO*`,`${service==='delivery'?'🛵 Delivery':'🛍️ Retiro en el local'}`,
      ``,`*CLIENTE*`,`Nombre: ${name}`,`Teléfono: ${phone}`,
      ...(service==='delivery'?[``,`*ENTREGA*`,`Dirección: ${address}`,`Referencia: ${$('#customerReference').value.trim()||'Sin referencia'}`]:[]),
      ``,`*PEDIDO*`,lines,``,`Subtotal: *${money(subtotal())}*`,service==='delivery'?`Delivery: *Por confirmar*`:`Delivery: No aplica`,`TOTAL PARCIAL: *${money(subtotal())}*`,
      ``,`Pago: ${payment}`,`Hora: ${$('#customerTime').value}`,`Nota general: ${$('#generalNote').value.trim()||'Sin notas'}`,
      ``,`Por favor, confirmen disponibilidad y tiempo estimado. Gracias.`
    ].join('\n');
    window.open(`https://wa.me/${cfg.restaurant.whatsapp}?text=${encodeURIComponent(message)}`,'_blank','noopener');
  }

  function updateStatus(){const d=new Date(),mins=d.getHours()*60+d.getMinutes(),open=mins>=cfg.restaurant.hours.open&&mins<cfg.restaurant.hours.close;const el=$('.status');el.classList.toggle('is-closed',!open);$('#statusText').textContent=open?'Abierto ahora · hasta las 11:00 PM':'Cerrado ahora · abre a las 11:30 AM';}
  function initReveal(){const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('is-visible');io.unobserve(en.target);}}),{threshold:.12});$$('.reveal').forEach(el=>io.observe(el));}
  function lock(){document.body.classList.add('is-locked');}function unlock(){document.body.classList.remove('is-locked');}
  function toast(msg){clearTimeout(toastTimer);const el=$('#toast');el.textContent=msg;el.classList.add('is-visible');toastTimer=setTimeout(()=>el.classList.remove('is-visible'),2200);}
  function escapeHtml(s){return s.replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
  init();
})();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));
