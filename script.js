const D=[
["rice","basmati","Basmati Rice","Aromatic long-grain rice for everyday and premium use."],
["rice","jasmine","Jasmine Rice","Soft, fragrant rice popular for Asian cooking."],
["rice","parboiled","Parboiled Rice","Firm-textured grains that stay separate when cooked."],
["rice","brown-rice","Brown Rice","A wholegrain staple for retail and foodservice."],
["nuts","cashew","Cashew Nuts","Creamy kernels for snacking, cooking and confectionery."],
["nuts","almond","Almonds","Versatile nuts for snacks, baking and ingredients."],
["nuts","peanut","Peanuts","A widely used nut for snacks and food manufacturing."],
["nuts","pistachio","Pistachios","Rich green kernels for snacks and desserts."],
["spices","cardamom","Cardamom","Fragrant pods for sweet and savoury dishes."],
["spices","cumin","Cumin Seeds","Warm, earthy seeds for curries and spice blends."],
["spices","turmeric","Turmeric","Golden spice for colour and flavour."],
["spices","pepper","Black Pepper","A kitchen essential, whole or ground."],
["spices","cloves","Cloves","Intensely aromatic buds for cooking and blends."],
["spices","coriander","Coriander Seeds","Citrusy seeds used whole or ground."],
["spices","chilli","Dried Chillies","Heat and colour for sauces and spice mixes."],
["spices","cinnamon","Cinnamon","Sweet, warm bark for cooking and baking."],
["spices","mustard","Mustard Seeds","Sharp, earthy seeds for tempering and pickling."],
["spices","paprika","Paprika","Mild, sweet ground pepper for colour and flavour."],
["spices","fennel","Fennel Seeds","Sweet, aniseed-like seeds for spice blends and baking."],
["spices","anise","Star Anise","Warm, liquorice-like spice for slow-cooked dishes."]
];
const nav=document.querySelector('nav'),mt=document.querySelector('.mt');mt&&mt.addEventListener('click',()=>{const o=nav.classList.toggle('o');mt.setAttribute('aria-expanded',o)});
const io='IntersectionObserver' in window?new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1}):null;
document.querySelectorAll('.rv').forEach(e=>io?io.observe(e):e.classList.add('in'));
const g=document.getElementById('grid');
if(g){const T=document.getElementById('tabs'),C=['all','rice','nuts','spices'],L={all:'All',rice:'Rice',nuts:'Nuts',spices:'Spices'};
 const draw=f=>{g.innerHTML=D.filter(p=>f=='all'||p[0]==f).map(p=>`<article class="pc"><div class="a"><img src="assets/images/products/${p[1]}.jpg" alt="${p[2]}" loading="lazy"></div><div class="b"><small>${L[p[0]]}</small><h3>${p[2]}</h3><p>${p[3]}</p><a href="contact.html?product=${encodeURIComponent(p[2])}">Enquire &rarr;</a></div></article>`).join('');
  T.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.f==f))};
 T.innerHTML=C.map(c=>`<button data-f="${c}">${L[c]}<em>${c=='all'?D.length:D.filter(p=>p[0]==c).length}</em></button>`).join('');
 T.onclick=e=>{const b=e.target.closest('button');b&&draw(b.dataset.f)};const q=new URLSearchParams(location.search).get('cat');draw(C.includes(q)?q:'all')}
const f=document.getElementById('enq');
if(f){const p=new URLSearchParams(location.search).get('product');if(p)f.product.value=p;
 f.addEventListener('submit',e=>{e.preventDefault();const v=n=>f[n].value.trim();
  const b=['Name: '+v('name'),'Company: '+v('company'),'Email: '+v('email'),'Country: '+v('country'),'Product / grade: '+v('product'),'Quantity: '+v('qty'),'Interested in: '+v('route'),'','Message:',v('msg')].join('\n');
  location.href='mailto:enquiries@bigfoot.com.sg?subject='+encodeURIComponent('Enquiry: '+(v('product')||'Bigfoot Tradehub'))+'&body='+encodeURIComponent(b)})}
