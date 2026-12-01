// Node 22.18+ · node scripts/agent-review/build.mjs private/profile.json output-directory
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { THEME_CATALOG } from '../../apps/rcre-demo/src/lib/agent-website/types.ts'

const [profilePath, outputPath] = process.argv.slice(2)
if (!profilePath || !outputPath) throw Error('Supply a profile JSON path and output directory.')
const data = JSON.parse(readFileSync(profilePath, 'utf8'))
const source = dirname(resolve(profilePath))
const output = resolve(outputPath)
if (output === source) throw Error('Choose a separate output directory.')
const theme = THEME_CATALOG[data.theme]
if (!theme) throw Error('Unknown RCRE theme.')
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const p = Object.fromEntries(Object.entries(data).filter(([,v]) => typeof v === 'string').map(([k,v]) => [k,escape(v)]))
if (!/^\+[1-9]\d{7,14}$/.test(p.tel) || !/^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(p.email)) throw Error('Check agent contact details.')
if (p.socialUrl && !/^https:\/\//.test(p.socialUrl)) throw Error('Use an HTTPS social link.')
const colors = data.palette
for (const k of ['primary','accent','background']) if (!/^#[a-f0-9]{6}$/i.test(colors[k])) throw Error('Invalid brand color.')
const vars = {...theme.cssVars, '--color-primary':colors.primary, '--color-cta':colors.primary, '--color-bg':colors.background, '--color-accent':colors.accent}
const css = [
  readFileSync(new URL('../../apps/rcre-demo/src/components/agent-website/agent-website.css',import.meta.url),'utf8'),
  ':root{'+Object.entries(vars).map(([k,v])=>k+':'+v).join(';')+'}',
  readFileSync(new URL('site.css',import.meta.url),'utf8')
].join('\n')
mkdirSync(output, {recursive:true})
cpSync(join(source,'images'),join(output,'images'),{recursive:true})
const names = ['portrait','original','lifestyle','tour','closing','market','jeremy-mcdonald','jeremy-portrait']
for (const name of names) if (!existsSync(join(output,'images',name+'.webp'))) throw Error('Missing image: '+name)
const img = (id,alt) => '<img src="images/'+id+'.webp" alt="'+escape(alt)+'">'
const link = (href,label,cls='') => '<a class="'+cls+'" href="'+href+'">'+label+'</a>'
const pages = {home:'Home',buy:'Buy',sell:'Sell',area:'Local guide',about:'About',contact:'Contact','get-pre-approved':'Get Pre-Approved'}
const to = (key,text,cls='') => link(key==='home'?'index.html':key+'.html',text,cls)
const contact = (text,cls='pill') => to('contact',text,cls)
const tel = link('tel:'+p.tel,p.phone)
const email = link('mailto:'+p.email,p.email)
const nav = (active) => Object.entries(pages).filter(([id])=>id!=='home').map(([id,label])=>to(id,label,id==='get-pre-approved'?'pill':'').replace('<a ',id===active?'<a aria-current="page" ':'<a ')).join('')
const lenderStrip = '<aside class="lender-band"><div class="shell lender-inner">'+img('jeremy-portrait','Jeremy McDonald')+'<div><h3>Buying with a mortgage?</h3><p>Meet Jeremy McDonald at Loan Factory.</p></div>'+to('get-pre-approved','Get Pre-Approved','pill')+'</div></aside>'
const intro = (label,title,desc,image,alt,actions) => '<section class="hero"><div class="copy"><p class="eyebrow">'+label+'</p><h1>'+title+'</h1><p class="lead">'+desc+'</p><div class="actions">'+actions+'</div></div>'+img(image,alt)+'</section>'
const story = (label,title,text,actions='') => '<div class="story"><p class="eyebrow">'+label+'</p><h2>'+title+'</h2><p>'+text+'</p><div class="actions">'+actions+'</div></div>'
const split = (image,alt,copy) => '<section class="shell section feature">'+img(image,alt)+copy+'</section>'
const panel = (heading,body) => '<section class="shell section"><div class="read"><h2>'+heading+'</h2>'+body+'</div></section>'
const card = (key,image,alt,title,sub) => to(key,img(image,alt)+'<div class="agent-card-body"><h3>'+title+' ↗</h3><p>'+sub+'</p></div>','agent-card')
const faq = (q,a) => '<details class="faq"><summary>'+q+'</summary><p>'+a+'</p></details>'
const action = (href,text) => link(href,text,'pill')
const home = intro(p.market,p.hero,p.intro,'lifestyle','Illustrated local streetscape with '+data.name,contact('Talk with '+p.first)+' '+to('buy','Explore buying','secondary'))+
 '<section class="shell section"><p class="eyebrow">Work with '+p.first+'</p><h2>Where are you in your move?</h2><div class="agent-grid-3 cards">'+
 card('buy','tour','Illustrative home tour','I’m buying','Build a short list and plan your first tour.')+
 card('sell','closing','Illustrative closing meeting','I’m selling','Decide what to prepare and when to list.')+
 card('area','market','Regional scene','I’m exploring','Get to know '+p.market+'.')+'</div></section>'+
 '<div class="band">'+split('portrait','Illustrated portrait of '+data.name,story('Meet your agent',p.name,p.bio,to('about','More about '+p.first,'secondary')))+'</div>'+lenderStrip
const buy = intro('Buying in '+p.market,p.buyHeadline,p.buyerHook,'tour','Illustrative buyer tour with '+data.name,contact('Plan a home tour')+to('get-pre-approved','Get Pre-Approved','secondary'))+
 panel('From your short list to your keys.','<ol><li><b>Set the search.</b> Choose your comfortable monthly payment, move-in timeline, and the features you use every day.</li><li><b>Walk the homes.</b> Compare light, storage, layout, and travel time. Write down one reason each home stays on your list.</li><li><b>Decide what to offer.</b> Review recent comparable sales, the seller’s timeline, and the inspections you want to arrange.</li><li><b>Prepare for closing.</b> Keep your deadlines handy and confirm the final walkthrough with '+p.first+'.</li></ol>'+
 faq('Can I start looking before I have pre-approval?','Yes. You can talk with '+p.first+' about the search and speak with a lender when you are ready to compare a price range and monthly payment.'))+lenderStrip
const sell = intro('Selling in '+p.market,p.sellHeadline,p.sellerHook,'closing','Illustrative meeting at a closing table',contact('Discuss my home'))+
 panel('Build a listing plan around your move.','<ol><li><b>Start with a walkthrough.</b> Show '+p.first+' recent improvements and tell her when you hope to be settled in your next place.</li><li><b>Review comparable sales.</b> Compare location, condition, lot, and recent activity to discuss a pricing range.</li><li><b>Prepare for photography.</b> Prioritize the work buyers will notice in person, then agree on showing windows.</li><li><b>Compare the whole offer.</b> Review price, financing terms, contingencies and dates together.</li></ol>'+faq('What should I have ready for the first conversation?','A rough timeline, any recent updates, and the questions you would like answered are enough to get started.'))
const area = intro('Local guide',p.marketTitle,p.marketText,'market','Regional view for '+data.market,contact('Plan a local tour'))+
 panel('Bring these to your first conversation.','<ul>'+data.marketTips.map(v=>'<li>'+escape(v)+'</li>').join('')+'</ul>'+link('mailto:'+p.email+'?subject=Local%20tour','Email '+p.first+' about the area','secondary'))
const about = intro('Meet your real estate agent',p.name,p.bio,'original','Submitted photograph of '+data.name,contact('Get in touch'))+
 split('portrait','Editorial illustration of '+data.name,story('Working together','What to expect.',p.approach,to('buy','Buying a home','secondary')+to('sell','Selling a home','secondary')))
const contactPage = '<section class="shell section feature"><div class="story"><p class="eyebrow">'+p.market+'</p><h1>Let’s talk about your move.</h1><p style="margin-top:1rem">Call or email '+p.first+' about a home, a tour, or your timing. If you have a property in mind, include the address so you can discuss it together.</p></div><div class="contact"><h2>'+p.name+'</h2><p>'+p.broker+'<br>'+p.license+'</p><p>'+tel+'<br>'+email+'</p><p>'+(p.socialUrl?link(p.socialUrl,p.socialName):p.socialName)+'</p><div class="actions">'+action('tel:'+p.tel,'Call '+p.first)+' '+link('sms:'+p.tel,'Text '+p.first,'secondary')+'</div></div></section>'+lenderStrip
const site='https://mcdonald-mtg.com'
const lender = '<section class="hero"><div class="copy"><p class="eyebrow">Mortgage pre-approval</p><h1>Get Pre-Approved</h1><p class="lead">Know what fits your monthly budget before you fall in love with a home. Jeremy can walk you through a payment estimate and the cash you may need at closing.</p><div class="actions">'+action(site+'/en/apply','Start your application')+link('tel:+19044423213','Call Jeremy','secondary')+'</div></div>'+img('jeremy-mcdonald','Jeremy McDonald, mortgage broker and team leader')+'</section>'+
 '<section class="shell section feature"><div><p class="eyebrow">Your mortgage contact</p><p class="lender-brand">Loan Factory</p><h2 class="lender-name">Jeremy McDonald</h2><p>Mortgage Broker · Team Leader<br>The Legends Mortgage Team powered by Loan Factory</p><p>Jeremy began his mortgage career in 2003. He helps first-time buyers, relocating households, and investors compare financing options, understand closing costs, and choose a payment they can live with.</p><p>'+link(site+'/en/about/jeremy-mcdonald','Read Jeremy’s full bio')+'</p></div><div class="contact">'+img('jeremy-portrait','Jeremy McDonald in his Loan Factory shirt').replace('<img ','<img style="width:76px;height:76px;border-radius:50%;margin-bottom:1em" ')+'<h3>Contact Jeremy directly</h3><p>'+link('tel:+19044423213','(904) 442-3213')+' · '+link('sms:+19044423213','Text Jeremy')+'<br>'+link('mailto:jeremy@mcdonald-mtg.com','jeremy@mcdonald-mtg.com')+'<br>'+link(site+'/en','mcdonald-mtg.com')+'</p><p class="legal">Jeremy McDonald · NMLS 1195266<br>Loan Factory · NMLS 320841<br>Equal Housing Lender</p></div></section>'+
 panel('What happens next?', '<ol><li><b>Start the secure application.</b> Open Jeremy’s borrower portal and follow the prompts there.</li><li><b>Review your options.</b> Discuss your target payment, down payment and estimated cash to close with Jeremy.</li><li><b>Shop with a plan.</b> Ask what has been reviewed, which conditions remain, and when to update your pre-approval.</li></ol><p class="legal">You may choose any lender. Pre-approval is conditional and subject to underwriting and property review.</p><div class="actions">'+action(site+'/en/apply','Start your application')+to('contact','Back to '+p.first,'secondary')+'</div>')
const bodies={home,buy,sell,area,about,contact:contactPage,'get-pre-approved':lender}
function header(active) {
 const monogram=p.first[0]+p.name.split(' ').at(-1)[0]
 return '<header><div class="shell top">'+to('home','<span class="monogram" aria-hidden="true">'+monogram+'</span><span><b>'+p.name+'</b><small>'+p.broker+'</small></span>','brand')+'<nav class="desktop" aria-label="Main">'+nav(active)+'</nav>'+to('get-pre-approved','Get Pre-Approved','mobile-approval pill')+'<details class="mobile"><summary>Menu</summary><nav aria-label="Mobile">'+nav(active)+'</nav></details></div></header>'
}
const footer='<footer><div class="shell"><span>'+p.name+' · '+p.broker+'<br>'+p.license+'</span><span>'+tel+' · '+email+'<br>Equal Housing Opportunity · Agent campaign scenes are AI illustrations.</span></div></footer>'
function document(title,content,styles) {
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="'+p.intro+'"><title>'+title+' | '+p.name+'</title>'+styles+'</head><body class="agent-website"><a class="skip" href="#main">Skip to content</a>'+content+footer+'</body></html>'
}
writeFileSync(join(output,'site.css'),css)
for(const [id,body] of Object.entries(bodies)) {
 const filename=id==='home'?'index.html':id+'.html'
 writeFileSync(join(output,filename),document(pages[id],header(id)+'<main id="main">'+body+'</main>','<link rel="stylesheet" href="site.css">'))
}
// The review copy works from disk with images embedded once, including on nested pages.
const assetMap=Object.fromEntries(names.map(n=>[n,'data:image/webp;base64,'+readFileSync(join(output,'images',n+'.webp')).toString('base64')]))
const views=Object.entries(bodies).map(([id,body])=>'<article data-view="'+id+'"'+(id==='home'?'':' hidden')+'>'+body+'</article>').join('')
const script='<script>const images='+JSON.stringify(assetMap)+';for(const i of document.querySelectorAll("[data-img]")) i.src=images[i.dataset.img];function route(){const id=location.hash.slice(1)||"home";if(id==="main")return;const views=[...document.querySelectorAll("[data-view]")];const selected=views.find(v=>v.dataset.view===id)||views[0];for(const v of views)v.hidden=v!==selected;for(const a of document.querySelectorAll("nav a")){if(a.hash==="#"+selected.dataset.view)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");}document.querySelector(".mobile").open=false;document.title=selected.querySelector("h1").textContent+" | "+document.querySelector(".brand b").textContent;window.scrollTo(0,0)}route();addEventListener("hashchange",route);</script>'
const review=document('Website preview',header('home')+'<main id="main">'+views+'</main>', '<style>'+css+'</style>').replace(/href="(index|buy|sell|area|about|contact|get-pre-approved)\.html"/g,(_,v)=>'href="#'+(v==='index'?'home':v)+'"').replace(/src="images\/([\w-]+)\.webp"/g,'data-img="$1"').replace('</body>',script+'</body>')
writeFileSync(join(output,'Website-Preview.html'),review)
