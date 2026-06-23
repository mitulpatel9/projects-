// ============================================================
// DATA
// ============================================================
const projects = [
    { n: "01", t: "AI Email Follow-Up Automation", d: "AI-powered Outlook system that tracks conversations, detects pending follow-ups, and generates intelligent response suggestions on a central dashboard.", tags: ["AI Lead Scoring", "Workflow", "CRM", "Dashboard"], icon: "mail-check", color: "accent", imp: ["Reduced Missed Follow-Ups", "Faster Responses", "Improved Communication", "Opportunity Tracking"], cat: "ai workflow" },
    { n: "02", t: "AI Lead Qualification & Scoring", d: "Automatically scores, segments, and prioritizes leads — delivering clear action recommendations to the sales team.", tags: ["AI Scoring", "Automation", "CRM", "Dashboard"], icon: "target", color: "sky", imp: ["Faster Prioritization", "Conversion Focus", "Reduced Manual Work", "Sales Efficiency"], cat: "ai" },
    { n: "03", t: "Vendor RFQ & Quotation Platform", d: "Centralized platform automating vendor communication, quotation collection, and side-by-side price comparison.", tags: ["Workflow", "Email", "Vendor Portal", "Auth"], icon: "file-spreadsheet", color: "violet", imp: ["Faster Procurement", "Simplified Vendor Mgmt", "Better Price Comparison", "Secure Access"], cat: "platform workflow" },
    { n: "04", t: "AI Invoice Processing Automation", d: "AI workflow that extracts, validates, and structures invoice data — pushing to Google Sheets for real-time reporting.", tags: ["Google Drive", "OCR", "Gemini AI", "N8N", "Sheets"], icon: "receipt", color: "amber", imp: ["Eliminated Manual Entry", "Increased Speed", "Improved Accuracy", "Real-Time Reports"], cat: "ai workflow" },
    { n: "05", t: "Daily Email Monitoring & Reporting", d: "Collects emails from multiple regional inboxes, tracks status, and generates daily summary reports.", tags: ["Outlook", "Reporting", "Data Processing"], icon: "mail-monitor", color: "rose", imp: ["Complete Email Visibility", "Zero Missed Follow-Ups", "Faster Response Times", "Improved Tracking"], cat: "workflow dashboard" },
    { n: "06", t: "AI Task Monitoring & Alert System", d: "Tracks pending work, assigns priorities, and sends automated alerts — critical tasks surfaced and escalated automatically.", tags: ["AI Prioritization", "Workflow", "Dashboard", "Alerts"], icon: "bell-ring", color: "cyan", imp: ["Reduced Follow-Ups", "Team Accountability", "Faster Decisions", "Workload Visibility"], cat: "ai dashboard" },
    { n: "07", t: "Automated Product Scraper & Catalog", d: "Extracts product data from websites and generates professional Word catalogs end-to-end.", tags: ["Web Scraping", "Automation", "Doc Generation"], icon: "file-down", color: "emerald", imp: ["Time Savings", "Faster Time-to-Market", "Professional Formatting", "No Manual Entry"], cat: "workflow" },
    { n: "08", t: "FlowDesk: N8N Workflow Monitor", d: "Centralized dashboard for monitoring workflow health, executions, failures, uptime, and performance.", tags: ["Health Monitor", "Failure Tracking", "Uptime", "Direct Access"], icon: "activity", color: "indigo", imp: ["Faster Issue Detection", "Reduced Downtime", "Better Maintenance", "Ops Visibility"], cat: "dashboard" },
    { n: "09", t: "AI Recruitment Automation", d: "Extracts resume data, evaluates qualifications, scores candidates, and automates scheduling.", tags: ["AI Resume", "Email & Scheduling", "HR Workflows"], icon: "user-check", color: "pink", imp: ["Faster Screening", "Reduced HR Workload", "Bias-Reduced", "Improved Efficiency"], cat: "ai workflow" },
    { n: "10", t: "AI Product Website with RAG Chatbot", d: "Responsive product website with AI RAG chatbot that answers queries, recommends products, captures leads.", tags: ["OpenAI RAG", "Web Dev", "CRM", "Email"], icon: "message-circle", color: "teal", imp: ["Customer Engagement", "Faster Responses", "Lead Generation", "Enhanced CX"], cat: "ai platform" },
    { n: "11", t: "Logistics Management Platform", d: "Centralised platform for freight operations, documentation, CRM data, and historical records.", tags: ["Shipments", "Documents", "Freight", "CRM", "Reports"], icon: "truck", color: "orange", imp: ["Logistics Visibility", "Shipment Tracking", "Centralised Data", "Faster Decisions"], cat: "platform dashboard", full: true }
];

const techs = [
    { n: "N8N", d: "Workflow Automation", icon: "workflow", c: "accent" },
    { n: "Gemini AI", d: "Google AI Models", icon: "sparkles", c: "sky" },
    { n: "OpenAI", d: "GPT & RAG", icon: "bot", c: "violet" },
    { n: "Outlook", d: "Email Automation", icon: "mail", c: "amber" },
    { n: "Google Sheets", d: "Data & Reporting", icon: "table", c: "emerald" },
    { n: "OCR", d: "Document Extraction", icon: "scan-text", c: "rose" },
    { n: "Google Drive", d: "File Management", icon: "hard-drive", c: "cyan" },
    { n: "Web Scraping", d: "Data Extraction", icon: "globe", c: "indigo" },
    { n: "Dashboards", d: "Analytics & Monitoring", icon: "layout-dashboard", c: "pink" },
    { n: "CRM", d: "Integration & Sync", icon: "database", c: "orange" }
];

const processSteps = [
    { n: "Analyze", d: "Deep-dive into current processes to identify bottlenecks and automation opportunities.", icon: "search" },
    { n: "Design", d: "Map out complete workflow architecture — AI decision points, integrations, and fail-safes.", icon: "pen-tool" },
    { n: "Build", d: "Develop and integrate with rigorous testing, error handling, and logging.", icon: "code-2" },
    { n: "Deploy", d: "Launch with monitoring dashboards, documentation, and ongoing support.", icon: "rocket" }
];

const marqueeItems = [
    { label: "N8N", icon: "workflow" }, { label: "Gemini AI", icon: "sparkles" }, { label: "Outlook", icon: "mail" },
    { label: "Google Sheets", icon: "table" }, { label: "OCR", icon: "scan-text" }, { label: "Google Drive", icon: "hard-drive" },
    { label: "OpenAI RAG", icon: "bot" }, { label: "Dashboards", icon: "bar-chart-3" }, { label: "CRM", icon: "database" },
    { label: "Web Scraping", icon: "globe" }
];

const colorMap = { accent: 'accent', sky: 'sky-400', violet: 'violet-400', amber: 'amber-400', rose: 'rose-400', cyan: 'cyan-400', emerald: 'emerald-400', indigo: 'indigo-400', pink: 'pink-400', teal: 'teal-400', orange: 'orange-400' };
const bgMap = { accent: 'accent', sky: 'sky-500', violet: 'violet-500', amber: 'amber-500', rose: 'rose-500', cyan: 'cyan-500', emerald: 'emerald-500', indigo: 'indigo-500', pink: 'pink-500', teal: 'teal-500', orange: 'orange-500' };

// ============================================================
// RENDER FUNCTIONS
// ============================================================

// Marquee
(function renderMarquee() {
    const track = document.getElementById('marqueeTrack');
    const items = [...marqueeItems, ...marqueeItems];
    track.innerHTML = items.map(i => `<span class="text-sm font-medium text-neutral-600 flex items-center gap-2"><i data-lucide="${i.icon}" class="w-4 h-4 text-accent/40"></i>${i.label}</span>`).join('');
})();

// Workflow Nodes
(function renderWfNodes() {
    const container = document.getElementById('wfNodes');
    const nodes = [
        { icon: 'user-plus', label: 'New Lead', badge: 'Received', color: 'accent' },
        { icon: 'brain', label: 'AI Scoring', badge: '--/100', color: 'sky-500', id: 'scoreBadge' },
        { icon: 'mail-check', label: 'Email Draft', badge: 'Queued', color: 'violet-500' },
        { icon: 'database', label: 'CRM Update', badge: 'Synced', color: 'amber-500' },
        { icon: 'layout-dashboard', label: 'Dashboard', badge: 'Live', color: 'emerald-500' }
    ];
    const ccMap = { accent: 'accent', 'sky-500': 'sky-400', 'violet-500': 'violet-400', 'amber-500': 'amber-400', 'emerald-500': 'emerald-400' };
    nodes.forEach((nd, i) => {
        if (i > 0) {
            container.innerHTML += `<div class="wf-arr hidden sm:flex items-center w-8 lg:w-12"><div class="w-full h-[2px] bg-gradient-to-r from-${nd.color}/20 to-${nd.color}/10 relative"><div class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-0 h-0 border-l-[5px] border-l-${nd.color}/20 border-y-[3px] border-y-transparent"></div></div></div>`;
            container.innerHTML += `<div class="wf-arr flex sm:hidden items-center h-6"><div class="w-[2px] h-full bg-gradient-to-b from-${nd.color}/20 to-${nd.color}/10"></div></div>`;
        }
        const cc = ccMap[nd.color] || 'accent';
        container.innerHTML += `<div class="wf-node bg-brand-700/50 rounded-xl p-3 sm:p-4 text-center w-28 sm:w-32" data-step="${i}"><div class="wfi w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-xl bg-${nd.color}/10 flex items-center justify-center mb-2"><i data-lucide="${nd.icon}" class="w-5 h-5 text-${cc}"></i></div><div class="text-[11px] sm:text-xs font-medium">${nd.label}</div><div class="wfb text-[10px] text-${cc} mt-1" ${nd.id ? `id="${nd.id}"` : ''}>${nd.badge}</div></div>`;
    });
})();

// Filter Buttons
(function renderFilters() {
    const container = document.getElementById('filterBtns');
    const filters = [{ l: 'All', f: 'all' }, { l: 'AI Powered', f: 'ai' }, { l: 'Workflow', f: 'workflow' }, { l: 'Dashboard', f: 'dashboard' }, { l: 'Platform', f: 'platform' }];
    container.innerHTML = filters.map((f, i) => `<button class="fbtn${i === 0 ? ' active' : ''} px-4 py-2 text-xs font-medium rounded-lg ${i === 0 ? 'bg-accent/10 text-accent border-accent/20' : 'bg-white/5 text-neutral-400 border-white/5 hover:bg-white/10'} border transition-all" data-filter="${f.f}">${f.l}</button>`).join('');
})();

// Projects
(function renderProjects() {
    const grid = document.getElementById('pGrid');
    grid.innerHTML = projects.map((p, i) => {
        const cc = colorMap[p.color] || 'accent';
        const bg = bgMap[p.color] || 'accent';
        return `<div class="pcard reveal${i % 2 === 1 ? ' rd1' : ''} ${p.full ? 'md:col-span-2' : ''}" data-category="${p.cat}">
            <div class="tilt-card relative rounded-2xl border border-white/5 bg-brand-800/50 overflow-hidden group hover:border-${cc}/20 transition-all duration-500" style="perspective:1000px">
                <span class="pnum">${p.n}</span>
                <div class="relative p-5 sm:p-7">
                    <div class="flex ${p.full ? 'flex-col md:flex-row' : 'items-start'} gap-3 mb-3">
                        <div class="w-11 h-11 rounded-xl bg-${bg}/10 border border-${bg}/15 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"><i data-lucide="${p.icon}" class="w-5 h-5 text-${cc}"></i></div>
                        <div class="flex-1"><h3 class="text-base font-medium tracking-tight">${p.t}</h3><p class="text-[11px] text-neutral-500 mt-0.5">${p.tags.join(' • ')}</p></div>
                    </div>
                    <p class="text-sm text-neutral-400 font-light leading-relaxed mb-3">${p.d}</p>
                    <div class="flex flex-wrap gap-1.5 mb-4">${p.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
                    <div class="grid grid-cols-2 ${p.full ? 'md:grid-cols-4' : ''} gap-2">${p.imp.map(im => `<div class="flex items-center gap-1.5 text-[11px] text-neutral-500"><i data-lucide="check-circle-2" class="w-3 h-3 text-${cc} shrink-0"></i>${im}</div>`).join('')}</div>
                </div>
            </div>
        </div>`;
    }).join('');
})();

// Tech Stack
(function renderTech() {
    const grid = document.getElementById('techGrid');
    grid.innerHTML = techs.map((t, i) => {
        const bg = bgMap[t.c] || 'accent';
        const cc = colorMap[t.c] || 'accent';
        return `<div class="reveal${i % 3 === 1 ? ' rd1' : i % 3 === 2 ? ' rd2' : ''} tech-card group p-5 rounded-2xl border border-white/5 bg-brand-800/30 hover:border-${cc}/20 hover:bg-${bg}/5 transition-all duration-300 text-center">
            <div class="w-12 h-12 mx-auto rounded-xl bg-${bg}/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"><i data-lucide="${t.icon}" class="w-5 h-5 text-${cc}"></i></div>
            <h4 class="text-sm font-medium">${t.n}</h4><p class="text-xs text-neutral-500 mt-1">${t.d}</p>
        </div>`;
    }).join('');
})();

// Process
(function renderProcess() {
    const grid = document.getElementById('processGrid');
    grid.innerHTML = processSteps.map((s, i) => `<div class="reveal rd${i} relative p-6 rounded-2xl border border-white/5 bg-brand-800/30 group hover:border-accent/20 transition-all">
        <div class="text-5xl font-bold text-accent/10 absolute top-4 right-6">${i + 1}</div>
        <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><i data-lucide="${s.icon}" class="w-5 h-5 text-accent"></i></div>
        <h4 class="text-sm font-medium mb-2">${s.n}</h4><p class="text-xs text-neutral-500 leading-relaxed">${s.d}</p>
    </div>`).join('');
})();

// ============================================================
// INIT LUCIDE
// ============================================================
lucide.createIcons();

// ============================================================
// 3D HERO CANVAS
// ============================================================
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let nodes = [], mouse = { x: -1e3, y: -1e3 };

function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
}

function makeNodes() {
    nodes = [];
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < count; i++) {
        nodes.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, z: Math.random() * 2 + 0.5, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.5 + 0.5 });
    }
}

function drawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        const dx = n.x - mouse.x, dy = n.y - mouse.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) { const f = (150 - dist) / 150 * 0.5; n.x += (dx / dist) * f; n.y += (dy / dist) * f; }
        for (let j = i + 1; j < nodes.length; j++) {
            const n2 = nodes[j], d = Math.sqrt((n.x - n2.x) ** 2 + (n.y - n2.y) ** 2);
            if (d < 120) { ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(n2.x, n2.y); ctx.strokeStyle = `rgba(16,185,129,${(1 - d / 120) * 0.15 * Math.min(n.z, n2.z)})`; ctx.lineWidth = 0.5; ctx.stroke(); }
        }
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * n.z, 0, Math.PI * 2); ctx.fillStyle = `rgba(16,185,129,${0.3 * n.z})`; ctx.fill();
    }
    requestAnimationFrame(drawCanvas);
}

resizeCanvas(); makeNodes(); drawCanvas();
window.addEventListener('resize', () => { resizeCanvas(); makeNodes(); });
canvas.parentElement.addEventListener('mousemove', e => { const r = canvas.parentElement.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
canvas.parentElement.addEventListener('mouseleave', () => { mouse.x = -1e3; mouse.y = -1e3; });

// Click burst
canvas.addEventListener('click', e => {
    const r = canvas.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top;
    for (let i = 0; i < 8; i++) { const a = Math.PI * 2 / 8 * i; nodes.push({ x: cx + Math.cos(a) * 20, y: cy + Math.sin(a) * 20, z: 2, vx: Math.cos(a) * 2, vy: Math.sin(a) * 2, r: 2 }); }
    const rip = document.createElement('div'); rip.className = 'click-ripple'; rip.style.left = e.clientX + 'px'; rip.style.top = e.clientY + 'px'; document.body.appendChild(rip); setTimeout(() => rip.remove(), 600);
});

// ============================================================
// PARTICLES
// ============================================================
(function () {
    const pc = document.getElementById('particles');
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div'); p.className = 'ptcl';
        p.style.left = Math.random() * 100 + '%'; p.style.top = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 15 + 10) + 's'; p.style.animationDelay = (Math.random() * 10) + 's';
        pc.appendChild(p);
    }
})();

// ============================================================
// CURSOR GLOW
// ============================================================
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => { cursorGlow.style.left = e.clientX + 'px'; cursorGlow.style.top = e.clientY + 'px'; });

// ============================================================
// TYPING EFFECT
// ============================================================
const phrases = ["email automation pipelines", "AI lead scoring systems", "invoice processing workflows", "RAG-powered chatbots", "recruitment automation", "logistics dashboards", "workflow monitoring tools", "vendor management platforms"];
let pi = 0, ci = 0, deleting = false;
const typeEl = document.getElementById('typingText');
function typeLoop() {
    const word = phrases[pi];
    if (!deleting) { typeEl.textContent = word.slice(0, ++ci); if (ci === word.length) { deleting = true; setTimeout(typeLoop, 2000); return; } }
    else { typeEl.textContent = word.slice(0, --ci); if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; } }
    setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

// ============================================================
// SCROLL REVEAL
// ============================================================
const rObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); }), { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => rObs.observe(el));

// ============================================================
// COUNTERS
// ============================================================
const cObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
        const el = e.target, t = +el.dataset.target; let c = 0; const inc = t / 40;
        const tm = setInterval(() => { c += inc; if (c >= t) { c = t; clearInterval(tm); } el.textContent = Math.round(c) + (el.classList.contains('text-accent') ? '%' : '+'); }, 40);
        cObs.unobserve(el);
    }
}), { threshold: 0.5 });
document.querySelectorAll('.sv').forEach(el => cObs.observe(el));

// ============================================================
// 3D TILT ON CARDS
// ============================================================
document.addEventListener('mousemove', e => {
    document.querySelectorAll('.tilt-card').forEach(card => {
        const r = card.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
            const x = e.clientX - r.left, y = e.clientY - r.top, cx = r.width / 2, cy = r.height / 2;
            card.style.transform = `perspective(1000px) rotateX(${(y - cy) / cy * -4}deg) rotateY(${(x - cx) / cx * 4}deg) scale3d(1.01,1.01,1.01)`;
        } else { card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)'; }
    });
});

// ============================================================
// MAGNETIC BUTTONS
// ============================================================
document.querySelectorAll('.mag-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => { const r = btn.getBoundingClientRect(); btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .15}px)`; });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

// ============================================================
// MOBILE MENU
// ============================================================
const mobileMenu = document.getElementById('mobileMenu');
document.getElementById('menuBtn').addEventListener('click', () => mobileMenu.classList.add('open'));
document.getElementById('closeMenu').addEventListener('click', () => mobileMenu.classList.remove('open'));
document.querySelectorAll('.mlink').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ============================================================
// PROJECT FILTERS
// ============================================================
document.querySelectorAll('.fbtn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.fbtn').forEach(b => { b.classList.remove('bg-accent/10', 'text-accent', 'border-accent/20'); b.classList.add('bg-white/5', 'text-neutral-400', 'border-white/5'); });
        btn.classList.remove('bg-white/5', 'text-neutral-400', 'border-white/5'); btn.classList.add('bg-accent/10', 'text-accent', 'border-accent/20');
        const f = btn.dataset.filter;
        document.querySelectorAll('.pcard').forEach(c => {
            if (f === 'all' || c.dataset.category.includes(f)) { c.style.display = ''; c.style.opacity = '0'; c.style.transform = 'translateY(20px)'; requestAnimationFrame(() => { c.style.transition = 'opacity .4s,transform .4s'; c.style.opacity = '1'; c.style.transform = 'translateY(0)'; }); }
            else { c.style.opacity = '0'; c.style.transform = 'translateY(20px)'; setTimeout(() => c.style.display = 'none', 400); }
        });
    });
});

// ============================================================
// WORKFLOW PLAYGROUND
// ============================================================
let wfSpeed = 1, wfRunning = false;
const wfNodes = document.querySelectorAll('.wf-node');
const wfArrs = document.querySelectorAll('.wf-arr');
const logBox = document.getElementById('logBox');
const stDot = document.getElementById('stDot');
const stTxt = document.getElementById('stTxt');
const scoreBadge = document.getElementById('scoreBadge');

document.querySelectorAll('.spd-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.spd-btn').forEach(s => s.classList.remove('act')); b.classList.add('act'); wfSpeed = +b.dataset.speed;
}));

function addLog(msg, color = 'neutral-400') {
    const d = document.createElement('div'); d.className = `tline text-${color}`; d.textContent = msg; logBox.appendChild(d);
    requestAnimationFrame(() => d.classList.add('show')); logBox.scrollTop = logBox.scrollHeight;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms / wfSpeed)); }

function movePacket(from, to) {
    return new Promise(resolve => {
        const pkt = document.createElement('div'); pkt.className = 'data-pkt';
        const fR = from.getBoundingClientRect(), tR = to.getBoundingClientRect(), box = document.getElementById('wfBox').getBoundingClientRect();
        pkt.style.left = (fR.left + fR.width / 2 - box.left - 4) + 'px';
        pkt.style.top = (fR.top + fR.height / 2 - box.top - 4) + 'px';
        document.getElementById('wfBox').appendChild(pkt);
        requestAnimationFrame(() => { pkt.style.left = (tR.left + tR.width / 2 - box.left - 4) + 'px'; pkt.style.top = (tR.top + tR.height / 2 - box.top - 4) + 'px'; });
        setTimeout(() => { pkt.remove(); resolve(); }, 650 / wfSpeed);
    });
}

async function runWorkflow() {
    if (wfRunning) return; wfRunning = true;
    const btn = document.getElementById('runWf'); btn.disabled = true; btn.querySelector('span').textContent = 'Running...';
    stDot.style.background = '#10b981'; stTxt.style.color = '#10b981'; stTxt.textContent = 'RUNNING';
    logBox.innerHTML = '';
    addLog('[INIT] Starting automation pipeline...', 'accent');
    addLog('[TRIGGER] New lead received from web form', 'neutral-300');
    await sleep(300);
    const score = Math.floor(Math.random() * 30) + 70;
    const msgs = [
        ['[NODE 1] Lead captured: Sarah Johnson, sarah@acme.com', 'accent'],
        ['[AI] Analyzing lead data with Gemini AI...\n[AI] Score calculated: ' + score + '/100', 'sky-400'],
        ['[EMAIL] Generating personalized follow-up draft...\n[EMAIL] Subject: "Re: Our Discussion Tuesday"', 'violet-400'],
        ['[CRM] Updating Salesforce record LEAD-2847...\n[CRM] Status: HOT LEAD | Score: ' + score + '/100', 'amber-400'],
        ['[DASH] Real-time metrics updated on FlowDesk\n[DASH] Pipeline velocity: +23% this week', 'emerald-400']
    ];
    for (let i = 0; i < 5; i++) {
        const node = wfNodes[i]; node.classList.add('active');
        if (i > 0) { await movePacket(wfNodes[i - 1], node); wfArrs.forEach(a => a.classList.add('flow')); }
        addLog(msgs[i][0], msgs[i][1]);
        if (i === 1) scoreBadge.textContent = score + '/100';
        await sleep(600); node.classList.remove('active'); node.classList.add('done'); await sleep(200);
    }
    wfArrs.forEach(a => a.classList.remove('flow'));
    addLog('', 'neutral-600');
    addLog('[DONE] Pipeline completed successfully in ' + (3 / wfSpeed).toFixed(1) + 's', 'accent');
    stDot.style.background = '#34d399'; stTxt.textContent = 'COMPLETE';
    btn.disabled = false; btn.querySelector('span').textContent = 'Run Automation'; wfRunning = false;
}

document.getElementById('runWf').addEventListener('click', runWorkflow);
document.getElementById('resetWf').addEventListener('click', () => {
    wfNodes.forEach(n => { n.classList.remove('active', 'done'); });
    wfArrs.forEach(a => a.classList.remove('flow'));
    logBox.innerHTML = '<div class="text-neutral-600">// Click "Run Automation" to start...</div>';
    stDot.style.background = '#525252'; stTxt.style.color = '#525252'; stTxt.textContent = 'IDLE';
    scoreBadge.textContent = '--/100';
});

// ============================================================
// CHAT WIDGET
// ============================================================
const chatPanel = document.getElementById('chatPanel');
const chatMsgs = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
let chatOpen = false;

document.getElementById('chatToggle').addEventListener('click', () => {
    chatOpen = !chatOpen; chatPanel.classList.toggle('open', chatOpen);
    document.getElementById('chatIconOpen').classList.toggle('hidden', chatOpen);
    document.getElementById('chatIconClose').classList.toggle('hidden', !chatOpen);
});

const chatResponses = {
    'email': 'Project 01 — AI Email Follow-Up Automation built on Outlook + N8N. It tracks conversations, detects pending follow-ups, and generates intelligent response suggestions on a central dashboard. Reduced missed follow-ups by 90%!',
    'lead': 'Project 02 — AI Lead Qualification & Scoring System. It automatically scores leads using AI, segments them, and pushes prioritized recommendations to the sales team. Consistent scoring eliminates human bias.',
    'invoice': 'Project 04 uses Google Drive + OCR + Gemini AI + N8N to automatically extract, validate, and structure invoice data, then pushes it to Google Sheets. It eliminated manual data entry completely!',
    'vendor': 'Project 03 is a Vendor RFQ & Quotation Management Platform with a centralized vendor portal, automated quotation collection, and side-by-side price comparison. Significantly reduced procurement cycle time.',
    'recruit': 'Project 09 — AI Recruitment Automation. It extracts data from resumes, evaluates qualifications with AI, scores candidates, and automates interview scheduling. Faster screening with bias-reduced evaluation!',
    'logistics': 'Project 11 is a Logistics Management Platform providing complete visibility into freight operations, documentation, CRM data, and historical records — all in one centralised system.',
    'workflow': 'I use N8N as my primary workflow automation tool. It\'s incredibly powerful for connecting APIs, building multi-step automations, and handling complex business logic without heavy coding.',
    'dashboard': 'Project 08 — FlowDesk is my custom N8N Workflow Monitoring Dashboard. It tracks workflow health, executions, failures, uptime, and response times in real-time.',
    'chatbot': 'Project 10 — I built a product website with an AI RAG chatbot using OpenAI. It answers customer queries, recommends products, and captures leads. Instant answers, no waiting!',
    'hello': 'Hey there! \ud83d\udc4b I can tell you about any of Mitul\'s 11 automation projects. Try asking about: email automation, lead scoring, invoices, vendor management, recruitment, logistics, chatbots, dashboards, or workflows!',
    'hi': 'Hi! \ud83d\udc4b Ask me about any project — email, leads, invoices, vendors, recruitment, logistics, chatbots, dashboards, or workflows!',
    'tech': 'Mitul works with: N8N, Gemini AI, OpenAI (RAG), Outlook APIs, Google Sheets, Google Drive, OCR, Web Scraping, CRM integrations, and custom dashboard development.',
    'help': 'I can answer questions about: email automation, lead scoring, invoice processing, vendor RFQ, daily reporting, task monitoring, web scraping, FlowDesk, recruitment AI, RAG chatbots, logistics platform, or tech stack.'
};

function addChatMsg(text, isUser) {
    const div = document.createElement('div'); div.className = 'chat-msg flex gap-2' + (isUser ? ' flex-row-reverse' : '');
    if (isUser) div.innerHTML = `<div class="bg-accent/20 rounded-xl rounded-tr-sm px-3.5 py-2.5 text-sm text-neutral-200 max-w-[80%]">${text}</div><div class="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center shrink-0 mt-0.5"><i data-lucide="user" class="w-3 h-3 text-neutral-400"></i></div>`;
    else div.innerHTML = `<div class="w-6 h-6 rounded-md bg-accent/10 flex items-center justify-center shrink-0 mt-0.5"><i data-lucide="bot" class="w-3 h-3 text-accent"></i></div><div class="bg-white/5 rounded-xl rounded-tl-sm px-3.5 py-2.5 text-sm text-neutral-300 max-w-[80%]" style="white-space:pre-line">${text}</div>`;
    chatMsgs.appendChild(div); lucide.createIcons(); chatMsgs.scrollTop = chatMsgs.scrollHeight;
}

function showTyping() {
    const d = document.createElement('div'); d.className = 'chat-msg flex gap-2'; d.id = 'typingInd';
    d.innerHTML = '<div class="w-6 h-6 rounded-md bg-accent/10 flex items-center justify-center shrink-0 mt-0.5"><i data-lucide="bot" class="w-3 h-3 text-accent"></i></div><div class="bg-white/5 rounded-xl rounded-tl-sm px-4 py-3 typing-dots"><span></span><span></span><span></span></div>';
    chatMsgs.appendChild(d); lucide.createIcons(); chatMsgs.scrollTop = chatMsgs.scrollHeight;
}

function getResponse(input) {
    const l = input.toLowerCase();
    for (const [key, val] of Object.entries(chatResponses)) { if (l.includes(key)) return val; }
    if (l.includes('project') || l.includes('work') || l.includes('portfolio')) return 'Mitul has built 11 automation projects covering email, leads, invoices, vendors, reporting, task monitoring, scraping, dashboards, recruitment, chatbots, and logistics. Which one interests you?';
    if (l.includes('mitul') || l.includes('who') || l.includes('about')) return 'Mitul Patel is an AI automation expert who builds intelligent workflow systems using N8N, Gemini AI, OpenAI, and more. He turns repetitive business processes into automated, production-grade systems.';
    if (l.includes('n8n')) return 'N8N is Mitul\'s go-to workflow automation platform. He uses it to orchestrate complex multi-step automations connecting APIs, AI models, databases, and email systems.';
    if (l.includes('ai') || l.includes('artificial')) return 'Mitul integrates AI in multiple ways: Gemini AI for invoice OCR and lead scoring, OpenAI for RAG chatbots and resume analysis, and custom AI logic for task prioritization and email suggestions.';
    return 'Great question! I can tell you about email automation, lead scoring, invoices, vendors, recruitment, logistics, chatbots, dashboards, or Mitul\'s tech stack. What would you like to know?';
}

function sendChat() {
    const text = chatInput.value.trim(); if (!text) return; chatInput.value = '';
    addChatMsg(text, true); showTyping();
    setTimeout(() => { const t = document.getElementById('typingInd'); if (t) t.remove(); addChatMsg(getResponse(text), false); }, 800 + Math.random() * 600);
}

document.getElementById('chatSend').addEventListener('click', sendChat);
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });

// ============================================================
// CONTACT FORM
// ============================================================
document.getElementById('cForm').addEventListener('submit', function (e) {
    e.preventDefault(); const b = this.querySelector('button'); b.disabled = true; document.getElementById('btnTxt').textContent = 'Sending...';
    setTimeout(() => { this.style.display = 'none'; document.getElementById('formOk').classList.remove('hidden'); lucide.createIcons(); }, 1200);
});

// ============================================================
// NAV SCROLL EFFECT
// ============================================================
window.addEventListener('scroll', () => { document.querySelector('nav').style.borderBottomColor = window.pageYOffset > 100 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.03)'; });