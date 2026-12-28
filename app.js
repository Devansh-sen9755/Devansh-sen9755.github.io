const paths = {
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 13h18m-10 0v2h2v-2"/>',
 pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
 monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
 network:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4H5v4m7-4h7v4"/>',
 graduation:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
 linkedin:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.2m4 9.8v-7m0 3a3 3 0 0 1 6 0v4"/>',
 server:'<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.1m0 11h.1m4-11h6m-6 11h6"/>',
 shield:'<path d="M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6l-9-4Z"/><path d="m8 12 3 3 5-6"/>',
 tools:'<path d="M14 5a6 6 0 0 0-7 8L3 17l4 4 5-5a6 6 0 0 0 8-7l-4 4-4-4 4-4Z"/>',
 terminal:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3m6 0h5"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||'')+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const skills=[
 {name:'Operating systems',category:'systems',icon:'monitor',detail:'Windows 10/11, Windows Server 2016/2019/2022, Linux Mint and Ubuntu.'},
 {name:'Active Directory & GPO',category:'systems',icon:'server',detail:'Domain operations, user management, Group Policy and access configuration.'},
 {name:'Networking',category:'network',icon:'network',detail:'LAN/WAN, TCP/IP, DNS, DHCP, network drives and connectivity troubleshooting.'},
 {name:'VPN & endpoint security',category:'network',icon:'shield',detail:'FortiClient VPN, firewall rules and endpoint security support.'},
 {name:'Backup & recovery',category:'systems',icon:'layers',detail:'System monitoring, backup processes and recovery support for business continuity.'},
 {name:'Scripting & web basics',category:'support',icon:'terminal',detail:'Basic Python, SQL, HTML, CSS and JavaScript for simple technical tasks.'},
 {name:'IT support',category:'support',icon:'tools',detail:'Hardware diagnostics, system assembly, peripherals and end-user troubleshooting.'},
 {name:'Deployment & tools',category:'support',icon:'terminal',detail:'OS imaging, application setup, IT service management, ticket systems and remote support.'}
];
function renderSkills(filter){
 document.getElementById('skill-cards').innerHTML=skills.filter(s=>filter==='all'||s.category===filter).map(s=>'<article class="skill-card"><span class="skill-icon">'+icon(s.icon)+'</span><h3>'+s.name+'</h3><p>'+s.detail+'</p></article>').join('');
 document.querySelectorAll('[data-filter]').forEach(b=>{b.setAttribute('aria-selected',String(b.dataset.filter===filter));b.tabIndex=b.dataset.filter===filter?0:-1});
}
renderSkills('all');
const tabs=[...document.querySelectorAll('[data-filter]')];
tabs.forEach((b,i)=>{
 b.addEventListener('click',()=>renderSkills(b.dataset.filter));
 b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;renderSkills(tabs[n].dataset.filter);tabs[n].focus()});
});
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const sections=['home','about','skills','experience','projects','education','contact'].map(id=>document.getElementById(id));
function updateNav(){let active='home';for(const s of sections){if(s.getBoundingClientRect().top<=130)active=s.id}nav.querySelectorAll('a').forEach(a=>{let yes=a.hash==='#'+active;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',updateNav,{passive:true});updateNav();
let toastTimer;
function toast(message){const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3000)}
document.getElementById('copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('devanshsen46@gmail.com');toast('Email copied')}catch{window.location.href='mailto:devanshsen46@gmail.com'}});
document.getElementById('year').textContent=new Date().getFullYear();

const progress = document.querySelector('.reading-progress');
function updateProgress(){
 const range=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.transform='scaleX('+(range>0?Math.min(1,Math.max(0,window.scrollY/range)):0)+')';
}
window.addEventListener('scroll',updateProgress,{passive:true});
window.addEventListener('resize',updateProgress);
updateProgress();

// Reveal sections as visitors scroll. Content stays visible without JavaScript.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const revealSections = [...document.querySelectorAll('main > .section, main > .contact-section')];
 const observer = new IntersectionObserver(entries => {
   for (const entry of entries) {
     if (entry.isIntersecting) {
       entry.target.classList.remove('reveal-pending');
       observer.unobserve(entry.target);
     }
   }
 }, {threshold: 0.04});
 for (const section of revealSections) {
   section.classList.add('reveal');
   if (section.getBoundingClientRect().top > window.innerHeight) {
     section.classList.add('reveal-pending');
     observer.observe(section);
   }
 }
 document.documentElement.classList.add('motion-ready');
}
