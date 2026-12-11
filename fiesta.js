const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const home=$('#inicio'), detail=$('#servico'), panel=$('#panel'), viewer=$('#viewer'), content=$('#content'), media=$('#media'), movie=$('.movie')
const whats=msg=>'https://wa.me/5511985416639?text='+encodeURIComponent(msg)
const instagram='https://www.instagram.com/fiestaeventos.sp/'
const address='Rua Bento Vieira de Castro, 341, Vila Santana, São Paulo – SP'
const services=[{name:'Início',id:'inicio'},
{name:'Buffet Corporativo',id:'corporativo',photo:'cafe',videos:[['buffet-corporativo-almoco-jantar','Almoço e jantar'],['buffet-corporativo-papo-em-dia','Fiesta Eventos no Papo em Dia'],['buffet-festas','Buffet para festas']],place:'São Paulo, ABCD e Guarulhos',
copy:'Do café de boas-vindas ao jantar de confraternização, montamos o buffet na sua empresa ou no espaço do evento.',
list:['Coffee break, almoço ou jantar','Visita técnica ao local - Identificação e personalização dos cardápios e serviços','Experiência em eventos para grande número de convidados'],cta:'Pedir proposta'},
{name:'Buffet para Festas',id:'festas',photo:'festa',videos:[['casamento-luana-jose','Casamento de Luana e José'],['buffet-corporativo-papo-em-dia','Fiesta Eventos no Papo em Dia']],place:'No seu endereço ou no nosso salão',
copy:'Aniversários, festas de 15 anos e casamentos com cardápio escolhido com você. Nossa equipe monta o buffet e serve seus convidados.',
list:['Almoço, jantar ou churrasco','Opções de recepção, saladas e pratos quentes','Atendemos São Paulo, ABCD e Guarulhos'],cta:'Pedir orçamento'},
{name:'Locação de Espaço',id:'espaco',photo:'salao',film:'salao-9x16',label:'Conheça o salão',place:'Vila Santana · São Paulo',
copy:'Receba até 150 convidados no salão da Fiesta. Consulte a data da festa e agende uma visita com nossa equipe de eventos.',
list:['Mesas e cadeiras inclusas','Cozinha com fogão e freezer','Rua Bento Vieira de Castro, 341, Vila Santana'],cta:'Consultar data'}]
const menus=[['Coffee break','lanche','Pão de queijo, lanches, bolos, frutas, sucos e café para a recepção ou o intervalo.'],['Almoço','saladas-para-almoco','Saladas, acompanhamentos e pratos quentes servidos em mesa de buffet.'],['Jantar','assado','Mesa de recepção com frios, carnes assadas e acompanhamentos.'],['Churrasco','assado','Espetos na brasa, arroz, massas e acompanhamentos.']]
const photos=[
['locacao-00','Locação de espaço Fiesta · salão e balcão',3],['locacao-01','Locação de espaço Fiesta · entrada do salão',3],['locacao-01a','Locação de espaço Fiesta · visão do salão pelas portas',3],['locacao-02','Locação de espaço Fiesta · salão vazio',3],['locacao-04','Locação de espaço Fiesta · salão amplo',3],['locacao-05','Locação de espaço Fiesta · mesas e cadeiras',3],['locacao-06','Locação de espaço Fiesta · salão e cadeiras',3],['locacao-07','Locação de espaço Fiesta · salão visto da entrada',3],['locacao-08','Locação de espaço Fiesta · sala de espera',3],['locacao-09','Locação de espaço Fiesta · sala de espera e mesa',3],['locacao-10','Locação de espaço Fiesta · sala de atendimento',3],['locacao-11','Locação de espaço Fiesta · corredor de acesso',3],['locacao-12','Locação de espaço Fiesta · banheiro',3],['locacao-13','Locação de espaço Fiesta · cozinha e balcão',3],['locacao-14','Locação de espaço Fiesta · cozinha equipada',3],['locacao-15','Locação de espaço Fiesta · salão montado para evento',3],
['empresa','Coffee break no Teatro Bandeirantes',1],['festa','Buffet de casamento',2],['salao','Salão da Vila Santana',3],
['casal-brinde-casamento','Noivos brindam durante a festa de casamento',2],['casal-bolo-casamento','Noivos ao lado do bolo de casamento',2],['mesa-talheres-evento','Mesa de evento preparada com talheres',2],['mesa-buffet-evento','Mesa de buffet montada para evento',2],['prato-jantar-especial','Prato especial servido em jantar',2],['casal-limo-casamento','Casal de noivos ao lado da limousine',2],['noivos-no-limo','Noivos dentro da limousine',2],['noivos-brinde-casamento','Noivos brindam junto à limousine',2],['buffet-pratos-quentes','Buffet com pratos quentes e acompanhamentos',2],['melancia-decorada','Melancia decorada para evento',2],['mesa-frutas-decoradas','Mesa de frutas decoradas para festa',2],['mesa-buffet-casamento','Mesa de buffet em festa de casamento',2],['noivos-no-buffet','Noivos servindo-se no buffet',2],['salao-festa-amarelo','Salão de festas montado com mesas e decoração amarela',2],
['lanche','Lanches do coffee break',1],['doces','Mesa de doces e flores',2],['assado','Assado com acompanhamentos',4],
['cafe','Café para 600 convidados',1],['quinze','Festa de 15 anos',2],['mesas','Salão com mesas redondas',3],
['camarao','Camarões servidos à mesa',4],['identificacao-dos-lanches','Identificação dos lanches',1],['aniversario','Mesa de aniversário',2],
['bolinhos','Bolinhos individuais',1],['entrada','Entrada do salão decorada para festa infantil',3],['buffet','Buffet ao ar livre',2],
['frutas','Mesa de frutas',4],['luzes','Mesa do bolo e cortina de luzes',3],['espetos-na-brasa','Espetos na brasa',4],
['sanduiches','Sanduíches para coffee break',1],['frios','Tábua de frios',4],['pao-de-queijo','Pão de queijo',1],
['almoco','Convidado no buffet',2],['saladas-para-almoco','Saladas para o almoço',4],['churrasco-e-acompanhamentos','Churrasco e acompanhamentos',4],['coffee-break-mini-sanduiches','Mini sanduíches variados para coffee break',1],['coffee-break-bolo','Bolo caseiro servido em porções',1],['buffet-corporativo-frutas','Bandeja de frutas frescas',1],['buffet-corporativo-suco-uva','Suco de uva servido em suqueira Fiesta',1],['buffet-corporativo-agua-coco','Água de coco servida em suqueira Fiesta',1],['buffet-corporativo-bebidas','Estação de bebidas com suqueiras',1],['buffet-corporativo-bebidas-quentes','Estação com chocolate cremoso e copos',1],['coffee-break-sanduiches-frios','Sanduíches variados para coffee break',1],['buffet-corporativo-chocolate','Chocolate cremoso servido em suqueira',1],['buffet-corporativo-cafe','Café preto servido em suqueira Fiesta',1]]
const corporatePhotos=[['coffee-break-mini-sanduiches','Mini sanduíches variados para coffee break'],['coffee-break-bolo','Bolo caseiro servido em porções'],['buffet-corporativo-frutas','Bandeja de frutas frescas'],['buffet-corporativo-suco-uva','Suco de uva servido em suqueira Fiesta'],['buffet-corporativo-agua-coco','Água de coco servida em suqueira Fiesta'],['buffet-corporativo-bebidas','Estação de bebidas com suqueiras'],['buffet-corporativo-bebidas-quentes','Estação com chocolate cremoso e copos'],['coffee-break-sanduiches-frios','Sanduíches variados para coffee break'],['buffet-corporativo-chocolate','Chocolate cremoso servido em suqueira'],['buffet-corporativo-cafe','Café preto servido em suqueira Fiesta']]
const corporateGallery='<section class="corp-gallery"><h3>Sabores do nosso buffet corporativo</h3><div class="corp-gallery-grid">'+corporatePhotos.map(([img,label])=>'<figure><img src="img/'+img+'.webp" alt="'+label+'" loading="lazy"><figcaption>'+label+'</figcaption></figure>').join('')+'</div></section>'

const faq=[
['Quais regiões vocês atendem?','São Paulo capital, Guarulhos, Santo André, São Bernardo do Campo, São Caetano do Sul e Diadema.'],
['Posso contratar o buffet no meu endereço?','Sim. Levamos a equipe e montamos o buffet em casas, empresas e espaços para eventos.'],
['O que está incluso na locação?','O salão recebe até 150 pessoas. A locação inclui mesas, cadeiras e cozinha com fogão e freezer. Consulte o valor do buffet à parte.'],
['Posso visitar o salão?','Sim. Consulte a disponibilidade da data pelo WhatsApp e agende um horário para a visita.'],
['Como recebo a proposta?','Envie os dados do evento pelo WhatsApp. O Natalício fala com você para combinar o serviço, o cardápio e os valores.']]
let page=0,enabled=false,ctx,filter=0,currentPhoto=0,filtered=[]
let seed=49
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
for(let i=0;i<178;i++){
 const b=document.createElement('i'), small=i>52, size=small?random()*3.2+1:random()*56+10
 const x=Math.pow(random(),1.5)*(small?49:32)
 b.style.cssText='left:'+(i%2?x:100-x)+'%;top:'+random()*82+'%;width:'+size+'px;height:'+size+'px;opacity:'+(random()*(small?.86:.5)+.08)+';filter:blur('+(small?random()*1.2:3+size*.10)+'px);animation-delay:-'+random()*7+'s'
 $('#glows').append(b)
}
function chime(){
 if(!enabled||!ctx)return
 const t=ctx.currentTime
 ;[523.25,659.25,783.99].forEach((hz,i)=>{
 const osc=ctx.createOscillator(),vol=ctx.createGain(),start=t+i*.062
 osc.frequency.value=hz;vol.gain.setValueAtTime(.0001,start);vol.gain.exponentialRampToValueAtTime(.028,start+.02);vol.gain.exponentialRampToValueAtTime(.0001,start+.58)
 osc.connect(vol);vol.connect(ctx.destination);osc.start(start);osc.stop(start+.6)
 })
}
$('#audio').onclick=async()=>{
 try{
 if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)()
 await ctx.resume();enabled=!enabled
 $('#audio').setAttribute('aria-pressed',String(enabled))
 $('#audio').innerHTML='<span>Som '+(enabled?'ligado':'desligado')+'</span><span class="circle">'+icon(enabled?'sound':'mute')+'</span>'
 $('#audio').setAttribute('aria-label',enabled?'Desligar efeitos sonoros':'Ligar efeitos sonoros')
 chime()
 }catch{$('#audio').textContent='Som indisponível'}
}
$('#audio').setAttribute('aria-label','Ligar efeitos sonoros')
$('#dots').innerHTML=services.map((s,i)=>`<button data-page="${i}" aria-label="${s.name}"></button>`).join('')
function displayPage(n,dir=0,save=true){
 if(panel.open)panel.close()
 if(viewer.open)viewer.close()
 n=(n+4)%4
 let s=services[n],old=page
 page=n
 movie.hidden=n!==3
 movie.dataset.film='salao-9x16'
 movie.setAttribute('aria-label','Ver vídeo do salão')
 if(save&&location.hash!=='#'+s.id){
 try{history.pushState(null,'','#'+s.id)}catch{location.hash=s.id}
 }
 home.hidden=!!n;detail.hidden=!n
 if(n){
 const hero=n===1?`<figure class="corp-carousel"><img class="corp-motion" src="img/corporativo-gamaro-17.webp" alt="Buffet corporativo no Teatro Gamaro, com mesa de doces e convidados"></figure>`:`<figure><img src="img/${s.photo}.webp" alt="${s.name}">${s.film?'<button data-film="'+s.film+'">'+icon('play')+s.label+'</button>':''}</figure>`
 detail.innerHTML=`${hero}
 <div><button class="back" data-page="0">Todos os serviços</button>
 <div class="eyebrow">${s.place}</div><h2 tabindex="-1">${s.name}</h2><p>${s.copy}</p><ul>${s.list.map(x=>'<li>'+x+'</li>').join('')}</ul>
 <div class="actions"><button class="gold quote">${icon('whatsapp')}${s.cta}</button><button class="ghost" data-open="${n===3?'galeria':'menu'}">${n===3?'Ver fotos':'Ver cardápios'}</button></div>${s.videos?'<div class="service-videos"><div class="video-heading">Conheça o nosso trabalho</div><div class="video-options">'+s.videos.map(([id,title])=>'<button class="video-option" data-film="'+id+'"><img src="img/'+id+'.webp" alt=""><span>'+icon('play')+'<span>Assistir ao vídeo<small>'+title+'</small></span></span></button>').join('')+'</div></div>':''}</div>${n===1?corporateGallery:''}`
 }
 all('nav [data-page], #dots button').forEach(b=>{
 let active=Number(b.dataset.page)===page;b.classList.toggle('active',active)
 active?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')
 })
 if(old!==page){
 chime();window.scrollTo(0,0)
 const target=n?detail:home
 if(!reduced.matches)target.animate([{transform:'translateX('+((dir||Math.sign(n-old))*38)+'vw)',opacity:.05},{transform:'translateX(0)',opacity:1}],{duration:520,easing:'cubic-bezier(.18,.75,.2,1)'})
 const heading=target.querySelector('h1,h2')
 heading.tabIndex=-1;heading.focus({preventScroll:true})
 }
}
function fromURL(){displayPage(Math.max(0,services.findIndex(s=>s.id===location.hash.slice(1))),0,false)}
window.addEventListener('popstate',fromURL)
fromURL()
function swipe(el,cb){
 let start
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 el.addEventListener('touchend',e=>{
 if(!start||e.touches.length)return
 const dx=start.clientX-e.changedTouches[0].clientX,dy=start.clientY-e.changedTouches[0].clientY
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)cb(Math.sign(dx))
 start=null
 },{passive:true})
}
swipe($('main'),d=>displayPage(page+d,d))
swipe(media,d=>{if($('#media img'))photo(currentPhoto+d)})
let wheel=0,last=0
$('main').addEventListener('wheel',e=>{
 if(Math.abs(e.deltaX)<Math.abs(e.deltaY)||e.ctrlKey||panel.open||viewer.open)return
 e.preventDefault()
 if(Date.now()-last<750)return
 wheel+=e.deltaX
 if(Math.abs(wheel)>55){let d=Math.sign(wheel);wheel=0;last=Date.now();displayPage(page+d,d)}
},{passive:false})
document.addEventListener('keydown',e=>{
 const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(!d||e.altKey||e.ctrlKey||e.metaKey)return
 if(viewer.open){if($('#media img'))photo(currentPhoto+d)}
 else if(!panel.open)displayPage(page+d,d)
})
function modal(title,html){
 content.innerHTML='<h2 id="topic">'+title+'</h2>'+html
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 panel.querySelector('.close').focus({preventScroll:true})
}
function gallery(k){
 filter=k;filtered=photos.filter(x=>!k||x[2]===k)
 content.querySelector('.grid').innerHTML=filtered.map(([p,label],i)=>`<button class="thumb" data-photo="${i}"><img src="img/${p}.webp" alt="${label}" loading="lazy"></button>`).join('')
 all('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===filter)))
}
function photo(n){
 currentPhoto=(n+filtered.length)%filtered.length
 const [img,label]=filtered[currentPhoto]
 media.innerHTML=`<figure><img src="img/${img}.webp" alt="${label}"><figcaption><button class="circle" data-turn="-1" aria-label="Foto anterior">${icon('prev')}</button>${label}<button class="circle" data-turn="1" aria-label="Próxima foto">${icon('next')}</button></figcaption></figure>`
 if(!viewer.open)viewer.showModal()
}
function poster(id){
 media.innerHTML=`<figure><img src="img/${id}.webp" alt="Arte do depoimento da cliente Mariana"><figcaption>Depoimento de cliente · Evento de 10 anos de escritório</figcaption></figure>`
 viewer.showModal()
}
function film(id){
 media.innerHTML=`<video playsinline controls autoplay aria-label="Vídeo da Fiesta Eventos" src="video/${id}.mp4"></video>`
 viewer.showModal()
}
viewer.addEventListener('close',()=>{media.replaceChildren()})
for (const el of [panel,viewer])el.addEventListener('click',e=>{if(e.target===el)el.close()})
const budgetButton='<button class="gold quote">'+icon('whatsapp')+'Pedir orçamento</button>'
function openPanel(key){

 if(key==='nav')modal('Fiesta Eventos','<div class="navlist">'+$('nav').innerHTML.replace('Contato','Contato e dúvidas')+'</div>')
 if(key==='menu')modal('Cardápios','<div class="menus">'+menus.map(([title,img,text])=>`<div class="dish"><img src="img/${img}.webp" alt=""><div><h3>${title}</h3><p>${text}</p></div></div>`).join('')+'</div>'+budgetButton)
 if(key==='galeria'){
 modal('Galeria','<div class="filters">'+['Todas','Empresas','Festas','Espaço','Cardápios'].map((x,i)=>`<button data-filter="${i}">${x}</button>`).join('')+'</div><div class="grid"></div><a href="'+instagram+'" target="_blank" rel="noopener">Mais fotos no Instagram @fiestaeventos.sp</a>'+budgetButton)
 gallery(page)
 }
 if(key==='relatos')modal('Depoimentos',`<div class="eyebrow testimonial-heading">Depoimento por escrito</div><article class="mariana-review">
 <div class="review-copy"><div class="eyebrow">Evento de 10 anos de escritório · Teatro Gamaro</div>
 <h3>Uma parceria que fez a diferença</h3>
 <p>“Desde o pré-evento, a experiência foi muito positiva. A equipe sempre se mostrou extremamente solícita e atenta às nossas necessidades, com respostas rápidas e objetivas.”</p>
 <p>Mariana também destacou a visita técnica, a organização da equipe, a qualidade e a quantidade da comida, além da flexibilidade para acompanhar o evento até o encerramento.</p>
 <details class="full-review"><summary>Ler o depoimento completo</summary>
 <blockquote>Gostaríamos de agradecer pela parceria na realização do evento de 10 anos do escritório.<br><br>
 Desde o início, no pré-evento, a experiência foi muito positiva. A equipe sempre se mostrou extremamente solícita e atenta às nossas necessidades, com respostas rápidas e objetivas. Destacamos também o cuidado em realizar a visita técnica com antecedência, o que trouxe ainda mais segurança para a execução, além de uma proposta com excelente custo-benefício.<br><br>
 No dia do evento, a organização e o profissionalismo ficaram ainda mais evidentes. A equipe chegou cedo, realizou toda a montagem com cuidado e capricho, e esteve durante todo o tempo com uma postura atenciosa e muito simpática com os convidados.<br><br>
 Em relação ao buffet, a comida estava muito gostosa, com ótima qualidade e em quantidade mais do que suficiente para todos os convidados.<br><br>
 Um ponto que nos surpreendeu positivamente foi a flexibilidade e o comprometimento com a experiência do evento. Havíamos combinado a permanência até às 10h30, mas, diante do nosso atraso e da extensão do evento, vocês mantiveram toda a estrutura até o encerramento, o que fez muita diferença para nós.<br><br>
 Agradecemos pela dedicação e pelo excelente trabalho. Foi, sem dúvida, uma parceria que contribuiu diretamente para o sucesso do nosso evento.</blockquote>
 </details>
 <cite>Mariana · Cliente Fiesta Eventos</cite>
 <button class="ghost" data-poster="depoimento-mariana-arte">Ver arte do depoimento</button></div>
 <button class="review-poster" data-poster="depoimento-mariana-arte" aria-label="Ampliar arte do depoimento da Mariana"><img src="img/depoimento-mariana-arte.webp" alt="Depoimento de Mariana sobre o evento de 10 anos do escritório no Teatro Gamaro"></button>
 </article>
 <div class="eyebrow video-heading">Depoimentos em vídeo</div>
 <div class="films testimonial-films">${[['depoimento-isabela','Depoimento da Isabela'],['celebracao-aniversario','Celebração de aniversário'],['depoimento-alexandre','Alexandre · Evento na General Motos'],['cha-revelacao','Chá revelação'],['aniversario-12-anos','Aniversário em família'],['depoimento-salao-festas','Depoimento no salão de festas']].map(([id,t])=>`<button class="film" data-film="${id}"><img src="img/${id}.webp" alt=""><span>${icon('play')}${t}</span></button>`).join('')}</div>${budgetButton} `)
 if(key==='contato')modal('Fale com a Fiesta',`
 <div class="person"><img src="img/natalicio-alves.webp" alt="Natalício Alves"><div><h3>Natalício Alves</h3><p>Gestor do Buffet Fiesta</p></div></div>
 <div class="contacts"><a target="_blank" rel="noopener" href="${whats('Olá, Natalício! Vim pelo site da Fiesta Eventos e gostaria de tirar uma dúvida.')}">WhatsApp (11) 98541-6639</a>
 <a href="mailto:fiestaeventos.contato@gmail.com">fiestaeventos.contato@gmail.com</a><a target="_blank" rel="noopener" href="${instagram}">Instagram @fiestaeventos.sp</a>
 <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}" target="_blank" rel="noopener">${address}, 08240-150</a><p>Visitas com horário agendado.</p></div>
 <h3>Dúvidas frequentes</h3>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
 <a href="politica-de-privacidade.html">Política de privacidade</a>${budgetButton}`)
}
function budget(){
 const choice=(label,values,area)=>`<label data-for="${area}">${label}<select name="${label}"><option value="">A decidir</option>${values.map(v=>'<option>'+v+'</option>').join('')}</select></label>`
 modal('Peça seu orçamento',`<form>
 <label class="full">Serviço<select name="servico" required><option value="">Escolha o serviço</option>${services.slice(1).map((s,i)=>`<option value="${i+1}">${s.name}</option>`).join('')}</select></label>
 <label class="full">Seu nome<input name="Nome" autocomplete="name" placeholder="Como podemos chamar você?" maxlength="70"></label>
 <label>Data do evento<input type="date" name="Data"></label><label>Convidados<input type="number" min="1" name="Convidados" placeholder="Quantidade" inputmode="numeric"></label>
 <label data-for="1" class="full">Empresa ou entidade<input name="Empresa" maxlength="80"></label>
 ${choice('Tipo de festa',['Aniversário','15 anos','Casamento','Confraternização','Outra'],'23')}
 ${choice('Local',['Salão da Fiesta','Outro endereço'],'2')}
 ${choice('Refeição',['Coffee break','Almoço','Jantar','Churrasco'],'12')}
 <label>Horário<input type="time" name="Horário"></label>
 <label class="full" data-for="12" id="cidade">Bairro e cidade<input name="Bairro e cidade" maxlength="100"></label>
 <label class="full">Outros detalhes<textarea name="Observações" placeholder="Conte o que imagina para o evento" rows="2" maxlength="500"></textarea></label>
 <button class="gold full" type="submit">${icon('whatsapp')}Continuar no WhatsApp</button>
 <small class="full">Preencha o que já souber. Você revisa e envia a mensagem no WhatsApp. O site não salva seus dados. <a href="politica-de-privacidade.html" target="_blank">Privacidade</a></small>
 </form>`)
 const form=$('form'),sel=form.elements.servico,where=form.elements.Local,count=form.elements.Convidados
 sel.value=page||''
 const today=new Date()
 form.elements.Data.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10)
 function update(){
 all('[data-for]').forEach(l=>{
 const visible=!!sel.value&&l.dataset.for.includes(sel.value)&&!(l.id==='cidade'&&sel.value==='2'&&where.value==='Salão da Fiesta')
 l.hidden=!visible;l.querySelector('select,input').disabled=!visible
 })
 const limited=sel.value==='3'||(sel.value==='2'&&where.value==='Salão da Fiesta')
 if(limited)count.max=150
 else count.removeAttribute('max')
 count.placeholder=limited?'Até 150':'Quantidade'
 }
 sel.onchange=where.onchange=update;update()
 form.onsubmit=e=>{
 e.preventDefault()
 let lines=['Olá, Natalício! Vim pelo site da Fiesta Eventos e gostaria de '+(sel.value==='3'?'consultar a disponibilidade e o valor da locação do salão.':'um orçamento de '+services[sel.value].name+'.')]
 for(let [k,v] of new FormData(form)){
 if(k==='servico'||!v.trim())continue
 if(k==='Data')v=v.split('-').reverse().join('/')
 lines.push(k+': '+v.trim())
 }
 const msg=lines.join('\n'),url=whats(msg)
 let a=document.createElement('a');a.href=url;a.rel='noopener';a.target='_blank';document.body.append(a);a.click();a.remove()
 form.hidden=true
 $('#topic').textContent='Mensagem pronta'
 const done=document.createElement('div')
 done.innerHTML=`<p>Confirme o envio no WhatsApp para falar com Natalício.</p><textarea rows="6" aria-label="Mensagem do orçamento" readonly></textarea><div class="actions"><button class="ghost" id="edit">Editar</button><button class="ghost" id="copy">Copiar mensagem</button></div><a class="gold" target="_blank" rel="noopener" href="${url}">${icon('whatsapp')}Abrir WhatsApp</a>`
 content.append(done);done.querySelector('textarea').value=msg;panel.scrollTop=0
 $('#edit').onclick=()=>{done.remove();form.hidden=false;$('#topic').textContent='Peça seu orçamento'}
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(msg);$('#copy').textContent='Copiada'}catch{done.querySelector('textarea').select();$('#copy').textContent='Selecione e copie o texto'}}
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if('close' in d)b.closest('dialog').close()
 else if('page' in d)displayPage(+d.page)
 else if(d.move)displayPage(page+(+d.move),+d.move)
 else if(d.film)film(d.film)
 else if(d.poster)poster(d.poster)
 else if(d.open){chime();openPanel(d.open)}
 else if('filter' in d)gallery(+d.filter)
 else if('photo' in d)photo(+d.photo)
 else if(d.turn)photo(currentPhoto+Number(d.turn))
 else if(b.classList.contains('quote')){chime();budget()}
})

