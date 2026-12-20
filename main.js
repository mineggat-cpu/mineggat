/* ===== Ajustes fáciles ===== */
const EMAIL         = "mineggat@gmail.com";
const FORM_ENDPOINT = "";   // Opcional: URL de Formspree para recibir el formulario sin abrir el correo
const URLS = {
  lanzoraWeb:     "https://www.lanzora.net/",
  lanzoraDiscord: "https://discord.gg/unMnWHZtvh",
  cifaDiscord:    "https://discord.gg/2cNKt9JVsZ",
  defensemWeb:    "https://defensem.vercel.app/"
};

const LINKS = {
  lanzora:  [{k:"visit", u:URLS.lanzoraWeb}, {k:"discord", u:URLS.lanzoraDiscord}],
  cifa:     [{k:"discord", u:URLS.cifaDiscord}],
  defensem: [{k:"visit", u:URLS.defensemWeb}]
};

const T = {
  es: {
    menu:"Menú", nav_home:"Inicio", nav_projects:"Proyectos", nav_contact:"Contacto", nav_cta:"Hablemos", close:"Cerrar",
    t_home:"Mineggat · Webs, bots y comunidades", t_projects:"Proyectos · Mineggat", t_contact:"Contacto · Mineggat",
    lab1:"01 // Inicio", lab2:"02 // Proyectos", lab3:"03 // Contacto",
    role:"CEO de Lanzora y CIFA", tagline:"Me involucro en lo que haga falta para que tu proyecto crezca.",
    cta_hire:"Contrátame", cta_projects:"Ver proyectos",
    projects_title:"Proyectos en los que estoy metido",
    p1_tag:"CEO", p1_desc:"Estudio de webs, bots de Discord, logos y videojuegos para proyectos y comunidades.",
    p2_tag:"CEO", p2_desc:"Escuela con clases gratuitas para quien no puede pagar formación. La comunidad vive en Discord.",
    p3_tag:"Diseño y desarrollo web", p3_desc:"Web de la asociación Defensem l’Empordanet. La diseñé, la programé y la publiqué yo, de principio a fin.",
    more:"Leer más", visit:"Visitar la web", discord:"Discord",
    contact_title:"¿Tienes un proyecto en mente?", contact_lead:"Escríbeme y te respondo lo antes posible.",
    email:"Correo", write_mail:"Escribir correo", copy:"Copiar usuario", copied:"Usuario copiado",
    form_title:"Envía tu propuesta", f_name:"Nombre o proyecto", f_contact:"Tu correo o usuario de Discord", f_msg:"Cuéntame qué necesitas", f_send:"Enviar mensaje",
    f_invalid:"Rellena todos los campos para enviar el mensaje.", f_mail:"Se abrirá tu aplicación de correo con el mensaje listo para enviar.",
    f_ok:"¡Mensaje enviado! Te responderé lo antes posible.", f_err:"No se pudo enviar. Escríbeme directamente a mineggat@gmail.com.",
    mail_subject:"Proyecto de {n}",
    proj:{
      lanzora:{tag:"CEO", title:"Lanzora",
        body:["Lanzora es un estudio que ayuda a lanzar proyectos y comunidades con las herramientas digitales que necesitan.","Lo que hacemos:"],
        list:["Webs a medida: páginas claras, rápidas y adaptadas al móvil.","Bots de Discord: bienvenida, moderación y tareas repetitivas automatizadas.","Logos e identidad visual coherente.","Videojuegos: desde la idea hasta un juego jugable.","Comunidades y formación: servidores, roles y clases online."]},
      cifa:{tag:"CEO", title:"CIFA",
        body:["CIFA es una escuela con clases gratuitas para quien no puede pagar formación.","Nació después de hacer una película: un grupo de personas se unió para rodarla y, después, para enseñar cine y edición de vídeo.","Lleva aproximadamente un año en marcha y el equipo y los proyectos siguen creciendo. La comunidad vive en Discord."],
        list:[]},
      defensem:{tag:"Diseño y desarrollo web", title:"Defensem l’Empordanet",
        body:["Web de la asociación Defensem l’Empordanet.","La diseñé, la programé y la publiqué yo, de principio a fin: desde la estructura y el aspecto hasta dejarla online en Vercel."],
        list:[]}
    }
  },
  en: {
    menu:"Menu", nav_home:"Home", nav_projects:"Projects", nav_contact:"Contact", nav_cta:"Let’s talk", close:"Close",
    t_home:"Mineggat · Websites, bots and communities", t_projects:"Projects · Mineggat", t_contact:"Contact · Mineggat",
    lab1:"01 // Home", lab2:"02 // Projects", lab3:"03 // Contact",
    role:"CEO of Lanzora and CIFA", tagline:"I get involved in whatever it takes to help your project grow.",
    cta_hire:"Hire me", cta_projects:"See projects",
    projects_title:"Projects I’m involved in",
    p1_tag:"CEO", p1_desc:"Studio for websites, Discord bots, logos and video games for projects and communities.",
    p2_tag:"CEO", p2_desc:"A school with free classes for people who can’t afford training. The community lives on Discord.",
    p3_tag:"Web design and development", p3_desc:"Website for the Defensem l’Empordanet association. I designed it, coded it and published it myself, end to end.",
    more:"Read more", visit:"Visit the website", discord:"Discord",
    contact_title:"Have a project in mind?", contact_lead:"Write to me and I’ll reply as soon as I can.",
    email:"Email", write_mail:"Send an email", copy:"Copy username", copied:"Username copied",
    form_title:"Send your proposal", f_name:"Name or project", f_contact:"Your email or Discord username", f_msg:"Tell me what you need", f_send:"Send message",
    f_invalid:"Please fill in every field to send the message.", f_mail:"Your email app will open with the message ready to send.",
    f_ok:"Message sent! I’ll reply as soon as I can.", f_err:"It couldn’t be sent. Write to me directly at mineggat@gmail.com.",
    mail_subject:"Project from {n}",
    proj:{
      lanzora:{tag:"CEO", title:"Lanzora",
        body:["Lanzora is a studio that helps launch projects and communities with the digital tools they need.","What we do:"],
        list:["Custom websites: clear, fast pages that work on mobile.","Discord bots: automated welcomes, moderation and repetitive tasks.","Logos and a consistent visual identity.","Video games: from the idea to a playable game.","Communities and training: servers, roles and online classes."]},
      cifa:{tag:"CEO", title:"CIFA",
        body:["CIFA is a school with free classes for people who can’t afford training.","It was born after making a film: a group of people came together to shoot it and then to teach cinema and video editing.","It has been running for about a year and the team and projects keep growing. The community lives on Discord."],
        list:[]},
      defensem:{tag:"Web design and development", title:"Defensem l’Empordanet",
        body:["Website for the Defensem l’Empordanet association.","I designed it, coded it and published it myself, end to end: from the structure and look to putting it online on Vercel."],
        list:[]}
    }
  }
};

const PAGE = document.body.dataset.page;
let lang = "es";
try { const s = localStorage.getItem("lang"); if (s === "en" || s === "es") lang = s; else if ((navigator.language||"").toLowerCase().startsWith("en")) lang = "en"; } catch(e){}

const modal = document.getElementById("modal");
let current = null, lastTrigger = null;

function renderModal(){
  if (!modal || !current) return;
  const d = T[lang].proj[current];
  document.getElementById("mTag").textContent = d.tag;
  document.getElementById("mTitle").textContent = d.title;
  const body = document.getElementById("mBody");
  body.textContent = "";
  d.body.forEach(t => { const p = document.createElement("p"); p.textContent = t; body.appendChild(p); });
  if (d.list.length) { const ul = document.createElement("ul"); d.list.forEach(t => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); }); body.appendChild(ul); }
  const box = document.getElementById("mLinks");
  box.textContent = "";
  LINKS[current].filter(l => l.u).forEach((l, i) => {
    const a = document.createElement("a");
    a.className = "btn btn-sm " + (i === 0 ? "btn-primary" : "btn-line");
    a.href = l.u; a.target = "_blank"; a.rel = "noopener";
    a.textContent = T[lang][l.k];
    box.appendChild(a);
  });
}

function apply(l){
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = T[l][el.dataset.i18n]; if (v) el.textContent = v; });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { const v = T[l][el.dataset.i18nAria]; if (v) el.setAttribute("aria-label", v); });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  if (T[l]["t_" + PAGE]) document.title = T[l]["t_" + PAGE];
  renderModal();
  try { localStorage.setItem("lang", l); } catch(e){}
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => apply(b.dataset.lang)));

/* Enlaces externos de las tarjetas */
document.querySelectorAll("[data-link]").forEach(a => { if (URLS[a.dataset.link]) a.href = URLS[a.dataset.link]; });

apply(lang);
document.getElementById("year").textContent = new Date().getFullYear();

/* Menú móvil */
const menuBtn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => { const open = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(open)); });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded","false"); }));

/* Ventana "Leer más" (página de proyectos) */
if (modal) {
  document.querySelectorAll("[data-open]").forEach(btn => btn.addEventListener("click", () => {
    if (typeof modal.showModal !== "function") return;
    current = btn.dataset.open; lastTrigger = btn;
    renderModal();
    modal.showModal();
    document.body.style.overflow = "hidden";
  }));
  document.getElementById("mClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => { document.body.style.overflow = ""; current = null; if (lastTrigger) lastTrigger.focus(); });
}

/* Copiar Discord (página de contacto) */
const copyBtn = document.getElementById("copyBtn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const user = document.getElementById("discordUser").textContent.trim();
    try { await navigator.clipboard.writeText(user); } catch(e){}
    document.getElementById("copyStatus").textContent = T[lang].copied;
    copyBtn.textContent = T[lang].copied;
    setTimeout(() => { copyBtn.textContent = T[lang].copy; }, 2000);
  });
}

/* Formulario (página de contacto) */
const form = document.getElementById("contactForm");
if (form) {
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const name = document.getElementById("fName").value.trim(), contact = document.getElementById("fContact").value.trim(), message = document.getElementById("fMsg").value.trim();
    if (!name || !contact || !message) { status.textContent = T[lang].f_invalid; return; }
    if (FORM_ENDPOINT) {
      try {
        const r = await fetch(FORM_ENDPOINT, { method:"POST", headers:{ "Accept":"application/json", "Content-Type":"application/json" }, body: JSON.stringify({ name, contact, message }) });
        if (r.ok) { form.reset(); status.textContent = T[lang].f_ok; return; }
      } catch(err){}
      status.textContent = T[lang].f_err; return;
    }
    const subject = T[lang].mail_subject.replace("{n}", name);
    status.textContent = T[lang].f_mail;
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message + "\n\n— " + name + " (" + contact + ")");
  });
}

/* Aparición al hacer scroll */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
  reveals.forEach(el => io.observe(el));
} else { reveals.forEach(el => el.classList.add("in")); }

/* Inclinación 3D de los logos de la portada */
if (window.matchMedia("(hover:hover)").matches && !window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
  document.querySelectorAll(".tilt").forEach(tile => {
    tile.addEventListener("pointermove", e => {
      const r = tile.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      tile.style.transform = "perspective(700px) rotateY(" + (x * 18).toFixed(1) + "deg) rotateX(" + (-y * 18).toFixed(1) + "deg) scale(1.04)";
    });
    tile.addEventListener("pointerleave", () => { tile.style.transform = ""; });
  });
}
