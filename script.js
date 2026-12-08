// Añade aquí las portadas originales y enlaces DEMO autorizados.
const catalogo = [
 {nombre:'Cuento de princesas',categoria:'XV años',simbolo:'♛',tono:'#e9ddef',tinta:'#694879',imagen:'',demo:''},
 {nombre:'Un mundo mágico',categoria:'Bautizos',simbolo:'✿',tono:'#f8e1eb',tinta:'#985778',imagen:'',demo:''},
 {nombre:'Aventura jurásica',categoria:'Cumpleaños infantiles',simbolo:'❧',tono:'#dce4cc',tinta:'#34492e',imagen:'',demo:''},
 {nombre:'Fancy Flower Girl',categoria:'Cumpleaños',simbolo:'❀',tono:'#f4e3dc',tinta:'#965363',imagen:'',demo:''},
 {nombre:'Champagne Christmas',categoria:'Posadas',simbolo:'✧',tono:'#e9dfcc',tinta:'#80653d',imagen:'',demo:''},
 {nombre:'Navidad empresarial',categoria:'Eventos empresariales',simbolo:'★',tono:'#dce5df',tinta:'#345747',imagen:'',demo:''},
 {nombre:'Celebración especial',categoria:'Cumpleaños',simbolo:'♡',tono:'#f4e8d8',tinta:'#8b6048',imagen:'',demo:''},
 {nombre:'Bridal Party',categoria:'Despedidas de soltera',simbolo:'♡',tono:'#f5dce5',tinta:'#a04c70',imagen:'',demo:''},
 {nombre:'Moments of Gratitude',categoria:'Agradecimientos',simbolo:'✧',tono:'#f1e7d3',tinta:'#80653d',imagen:'',demo:''}
];
const filters=document.querySelector('#filters'), cards=document.querySelector('#cards');
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
function render(category){cards.replaceChildren();for(const item of catalogo.filter(x=>category==='Todas'||x.categoria===category)){const card=el('article','card'),cover=el('div','cover');cover.style.setProperty('--tone',item.tono);cover.style.setProperty('--ink',item.tinta);if(item.imagen){const img=el('img');img.src=item.imagen;img.alt=item.nombre;img.loading='lazy';cover.append(img);}else{const sample=el('div','sample');sample.append(el('b','',item.simbolo),el('span','',item.nombre),el('small','','PORTADA PROVISIONAL'));cover.append(sample);}const details=el('div','details');details.append(el('p','eyebrow',item.categoria),el('h3','',item.nombre));if(item.demo){const demo=el('a','btn','Ver invitación');demo.href=item.demo;demo.target='_blank';demo.rel='noopener';details.append(demo);}else details.append(el('p','muted','Demostración próximamente'));const quote=el('a','btn','Cotizar este estilo');quote.href='https://wa.me/526692481161?text='+encodeURIComponent('Hola Alara Design, me interesa una invitación estilo '+item.nombre+'.');quote.target='_blank';quote.rel='noopener';details.append(quote);card.append(cover,details);cards.append(card);}}
for(const category of ['Todas',...new Set(catalogo.map(x=>x.categoria))]){const b=el('button','',category);b.type='button';b.setAttribute('aria-pressed',String(category==='Todas'));b.addEventListener('click',()=>{for(const other of filters.children)other.setAttribute('aria-pressed',String(other===b));render(category);});filters.append(b);}render('Todas');
