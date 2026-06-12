[server.js](https://github.com/user-attachments/files/28864749/server.js)
const http = require("http");

const PORT = 3000;

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Terapias Alternativas Jireh — Ortopedia & Salud Integral</title>
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --blue:#1A3F6F;
  --blue-light:#2A5FA5;
  --blue-pale:#EBF2FB;
  --teal:#0D9488;
  --teal-light:#14B8A6;
  --teal-pale:#E0F7F5;
  --white:#FFFFFF;
  --gray-50:#F8F9FB;
  --gray-100:#EEF0F4;
  --gray-200:#D8DCE6;
  --gray-400:#8892A4;
  --gray-700:#3D4560;
  --gray-900:#1A1F36;
  --radius-sm:8px;
  --radius-md:14px;
  --radius-lg:22px;
  --shadow-sm:0 2px 12px rgba(26,63,111,0.07);
  --shadow-md:0 6px 28px rgba(26,63,111,0.12);
  --shadow-lg:0 16px 48px rgba(26,63,111,0.15);
  --font:'Segoe UI',system-ui,-apple-system,sans-serif;
}
body{font-family:var(--font);color:var(--gray-900);background:var(--white);line-height:1.6;-webkit-font-smoothing:antialiased}
a{text-decoration:none;color:inherit}

/* ── NAV ── */
nav{
  position:sticky;top:0;z-index:100;
  background:rgba(255,255,255,0.96);
  backdrop-filter:blur(12px);
  border-bottom:1px solid var(--gray-100);
  padding:0 5%;
}
.nav-inner{
  max-width:1200px;margin:0 auto;
  display:flex;align-items:center;justify-content:space-between;
  height:72px;
}
.logo{display:flex;align-items:center;gap:10px}
.logo-mark{
  width:38px;height:38px;
  background:linear-gradient(135deg,var(--blue),var(--blue-light));
  border-radius:10px;
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;
}
.logo-mark svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}
.logo-text{display:flex;flex-direction:column;line-height:1.15}
.logo-text .brand-name{font-size:15px;font-weight:700;color:var(--blue);letter-spacing:-0.3px}
.logo-text .brand-sub{font-size:10px;font-weight:500;color:var(--teal);text-transform:uppercase;letter-spacing:1.2px}
.nav-links{display:flex;align-items:center;gap:32px;list-style:none}
.nav-links a{font-size:14px;font-weight:500;color:var(--gray-700);transition:color .2s}
.nav-links a:hover{color:var(--blue)}
.btn-primary{
  background:var(--blue);color:#fff;border:none;
  padding:10px 22px;border-radius:var(--radius-sm);
  font-size:14px;font-weight:600;cursor:pointer;
  transition:background .2s,transform .15s,box-shadow .2s;
  box-shadow:var(--shadow-sm);
}
.btn-primary:hover{background:var(--blue-light);transform:translateY(-1px);box-shadow:var(--shadow-md)}
.btn-primary:active{transform:translateY(0)}
.hamburger{
  display:none;flex-direction:column;gap:5px;
  background:none;border:none;cursor:pointer;padding:4px;
}
.hamburger span{width:24px;height:2px;background:var(--gray-700);border-radius:2px;transition:.2s}

/* ── HERO ── */
.hero{
  background:linear-gradient(160deg,var(--blue-pale) 0%,var(--white) 55%,var(--teal-pale) 100%);
  padding:90px 5% 80px;
  min-height:88vh;
  display:flex;align-items:center;
}
.hero-inner{
  max-width:1200px;margin:0 auto;
  display:grid;grid-template-columns:1fr 1fr;
  gap:60px;align-items:center;
}
.hero-tag{
  display:inline-flex;align-items:center;gap:8px;
  background:var(--teal-pale);color:var(--teal);
  border:1px solid rgba(13,148,136,.15);
  padding:6px 14px;border-radius:20px;
  font-size:12px;font-weight:600;letter-spacing:.6px;
  text-transform:uppercase;margin-bottom:20px;
}
.hero-tag::before{
  content:'';width:8px;height:8px;
  background:var(--teal-light);border-radius:50%;display:block;
}
h1.hero-title{
  font-size:clamp(32px,4vw,52px);font-weight:800;
  line-height:1.15;color:var(--blue);
  letter-spacing:-1px;margin-bottom:18px;
}
h1.hero-title em{font-style:normal;color:var(--teal)}
.hero-sub{
  font-size:17px;color:var(--gray-400);
  line-height:1.75;max-width:480px;margin-bottom:36px;
}
.hero-actions{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.btn-hero{
  background:var(--teal);color:#fff;border:none;
  padding:14px 30px;border-radius:var(--radius-md);
  font-size:15px;font-weight:700;cursor:pointer;
  transition:background .2s,transform .15s,box-shadow .2s;
  box-shadow:0 8px 24px rgba(13,148,136,.3);
}
.btn-hero:hover{background:var(--teal-light);transform:translateY(-2px);box-shadow:0 12px 32px rgba(13,148,136,.38)}
.btn-outline{
  background:transparent;color:var(--blue);
  border:1.5px solid var(--blue);
  padding:13px 26px;border-radius:var(--radius-md);
  font-size:15px;font-weight:600;cursor:pointer;transition:.2s;
}
.btn-outline:hover{background:var(--blue-pale)}
.hero-visual{position:relative;display:flex;justify-content:center}
.hero-card{
  background:var(--white);border-radius:var(--radius-lg);
  box-shadow:var(--shadow-lg);padding:32px;
  width:100%;max-width:360px;
  border:1px solid var(--gray-100);
}
.doctor-badge{
  display:flex;align-items:center;gap:14px;
  margin-bottom:24px;padding-bottom:20px;
  border-bottom:1px solid var(--gray-100);
}
.doc-avatar{
  width:56px;height:56px;border-radius:50%;
  background:linear-gradient(135deg,var(--blue),var(--teal));
  display:flex;align-items:center;justify-content:center;
  font-size:18px;font-weight:800;color:#fff;flex-shrink:0;
}
.doc-info .doc-name{display:block;font-size:15px;font-weight:700;color:var(--gray-900)}
.doc-info .doc-role{font-size:12px;color:var(--teal);font-weight:600}
.hero-stats{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.stat-item{background:var(--gray-50);border-radius:var(--radius-sm);padding:14px;text-align:center}
.stat-num{font-size:24px;font-weight:800;color:var(--blue);display:block}
.stat-lbl{font-size:11px;color:var(--gray-400);font-weight:500}
.float-badge{
  position:absolute;bottom:-18px;right:-14px;
  background:var(--teal);color:#fff;
  padding:10px 16px;border-radius:var(--radius-sm);
  font-size:12px;font-weight:700;
  box-shadow:var(--shadow-md);
  display:flex;align-items:center;gap:6px;
}
.float-badge::before{
  content:'✓';
  background:rgba(255,255,255,.2);border-radius:50%;
  width:20px;height:20px;
  display:flex;align-items:center;justify-content:center;
  font-size:11px;
}

/* ── SECTIONS ── */
.section{padding:90px 5%}
.section-alt{background:var(--gray-50)}
.section-inner{max-width:1200px;margin:0 auto}
.section-header{text-align:center;margin-bottom:56px}
.section-eyebrow{
  display:inline-block;font-size:12px;font-weight:700;
  letter-spacing:1.5px;text-transform:uppercase;
  color:var(--teal);margin-bottom:12px;
}
h2.section-title{
  font-size:clamp(26px,3vw,40px);font-weight:800;
  color:var(--blue);letter-spacing:-0.5px;margin-bottom:14px;
}
.section-desc{
  font-size:16px;color:var(--gray-400);
  max-width:560px;margin:0 auto;
}

/* ── SERVICE CARDS ── */
.cards-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px}
.service-card{
  background:var(--white);border:1px solid var(--gray-100);
  border-radius:var(--radius-lg);padding:36px 32px;
  transition:transform .25s,box-shadow .25s;
  cursor:default;position:relative;overflow:hidden;
}
.service-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:4px;
  background:linear-gradient(90deg,var(--blue),var(--teal));
  transform:scaleX(0);transition:transform .3s;transform-origin:left;
}
.service-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-lg)}
.service-card:hover::before{transform:scaleX(1)}
.card-icon{
  width:56px;height:56px;border-radius:var(--radius-sm);
  display:flex;align-items:center;justify-content:center;
  font-size:26px;margin-bottom:22px;
}
.icon-blue{background:var(--blue-pale)}
.icon-teal{background:var(--teal-pale)}
.icon-mixed{background:linear-gradient(135deg,var(--blue-pale),var(--teal-pale))}
.card-title{font-size:18px;font-weight:700;color:var(--blue);margin-bottom:10px}
.card-desc{font-size:14px;color:var(--gray-400);line-height:1.7;margin-bottom:20px}
.card-link{
  font-size:13px;font-weight:700;color:var(--teal);
  display:flex;align-items:center;gap:4px;
  transition:gap .2s;
}
.service-card:hover .card-link{gap:8px}

/* ── BENEFITS ── */
.benefits-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px}
.benefit-item{text-align:center;padding:36px 24px}
.benefit-icon{font-size:38px;margin-bottom:16px;display:block}
.benefit-title{font-size:16px;font-weight:700;color:var(--blue);margin-bottom:8px}
.benefit-desc{font-size:14px;color:var(--gray-400);line-height:1.65}

/* ── TESTIMONIALS ── */
.testi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px}
.testi-card{
  background:var(--white);border:1px solid var(--gray-100);
  border-radius:var(--radius-lg);padding:30px;
  box-shadow:var(--shadow-sm);
}
.testi-stars{color:#FBBF24;font-size:14px;margin-bottom:14px;letter-spacing:2px}
.testi-text{
  font-size:14px;color:var(--gray-700);
  line-height:1.75;margin-bottom:20px;font-style:italic;
}
.testi-author{
  display:flex;align-items:center;gap:12px;
  padding-top:16px;border-top:1px solid var(--gray-100);
}
.testi-avatar{
  width:40px;height:40px;border-radius:50%;
  background:var(--blue-pale);
  display:flex;align-items:center;justify-content:center;
  font-size:13px;font-weight:700;color:var(--blue);
}
.testi-name{font-size:13px;font-weight:700;color:var(--gray-900)}
.testi-role{font-size:11px;color:var(--gray-400)}

/* ── CTA BANNER ── */
.cta-section{
  background:linear-gradient(135deg,var(--blue) 0%,var(--blue-light) 50%,var(--teal) 100%);
  padding:80px 5%;text-align:center;
}
.cta-section h2{
  font-size:clamp(24px,3vw,38px);font-weight:800;
  color:#fff;margin-bottom:14px;letter-spacing:-0.5px;
}
.cta-section p{
  font-size:16px;color:rgba(255,255,255,.75);
  margin-bottom:36px;max-width:520px;
  margin-left:auto;margin-right:auto;
}
.btn-cta-white{
  background:#fff;color:var(--blue);border:none;
  padding:14px 34px;border-radius:var(--radius-md);
  font-size:15px;font-weight:700;cursor:pointer;
  transition:transform .2s,box-shadow .2s;
  box-shadow:0 8px 24px rgba(0,0,0,.2);
}
.btn-cta-white:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(0,0,0,.28)}

/* ── FOOTER ── */
footer{background:var(--gray-900);color:rgba(255,255,255,.65);padding:60px 5% 32px}
.footer-inner{max-width:1200px;margin:0 auto}
.footer-top{
  display:grid;
  grid-template-columns:2fr 1fr 1fr 1.2fr;
  gap:48px;margin-bottom:48px;
}
.footer-brand-desc{
  font-size:13px;line-height:1.7;
  margin-top:16px;color:rgba(255,255,255,.5);max-width:260px;
}
.footer-col h4{
  font-size:13px;font-weight:700;color:#fff;
  letter-spacing:.8px;text-transform:uppercase;margin-bottom:18px;
}
.footer-col ul{list-style:none;display:flex;flex-direction:column;gap:10px}
.footer-col ul a{font-size:13px;color:rgba(255,255,255,.5);transition:color .2s}
.footer-col ul a:hover{color:var(--teal-light)}
.social-links{display:flex;gap:10px;margin-top:18px}
.social-btn{
  width:36px;height:36px;border-radius:8px;
  background:rgba(255,255,255,.06);
  border:1px solid rgba(255,255,255,.1);
  display:flex;align-items:center;justify-content:center;
  font-size:14px;font-weight:700;color:rgba(255,255,255,.6);
  cursor:pointer;transition:background .2s,border-color .2s;
  text-decoration:none;
}
.social-btn:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.2);color:#fff}
.footer-bottom{
  border-top:1px solid rgba(255,255,255,.08);
  padding-top:28px;
  display:flex;justify-content:space-between;
  align-items:center;flex-wrap:wrap;gap:12px;
}
.footer-bottom p{font-size:12px;color:rgba(255,255,255,.35)}
.footer-bottom-links{display:flex;gap:20px}
.footer-bottom-links a{font-size:12px;color:rgba(255,255,255,.35);transition:color .2s}
.footer-bottom-links a:hover{color:rgba(255,255,255,.65)}

/* ── RESPONSIVE ── */
@media(max-width:900px){
  .hero-inner{grid-template-columns:1fr;gap:40px}
  .hero-visual{order:-1}
  .hero-card{max-width:100%}
  .footer-top{grid-template-columns:1fr 1fr;gap:32px}
  .nav-links,.btn-primary{display:none}
  .hamburger{display:flex}
}
@media(max-width:560px){
  .hero{padding:60px 5% 60px;min-height:auto}
  .section{padding:60px 5%}
  .footer-top{grid-template-columns:1fr}
  .footer-bottom{flex-direction:column;text-align:center}
  .hero-stats{grid-template-columns:1fr 1fr}
  .float-badge{display:none}
}
</style>
</head>
<body>

<!-- ══ NAVBAR ══ -->
<nav>
  <div class="nav-inner">
    <div class="logo">
      <div class="logo-mark">
        <svg viewBox="0 0 22 22">
          <path d="M11 3v7M7 7h8M4 15c0-2 1.5-3.5 3.5-4.5M18 15c0-2-1.5-3.5-3.5-4.5M7 19h8"/>
        </svg>
      </div>
      <div class="logo-text">
        <span class="brand-name">Terapias Alternativas Jireh</span>
        <span class="brand-sub">Ortopedia &amp; Salud Integral</span>
      </div>
    </div>

    <ul class="nav-links">
      <li><a href="#inicio">Inicio</a></li>
      <li><a href="#servicios">Servicios</a></li>
      <li><a href="#testimonios">Testimonios</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>

    <button class="btn-primary">Agendar Cita</button>

    <button class="hamburger" aria-label="Abrir menú">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>


<!-- ══ HERO ══ -->
<section class="hero" id="inicio">
  <div class="hero-inner">

    <div class="hero-content">
      <div class="hero-tag">Ortopedia Avanzada &amp; Bienestar Natural</div>
      <h1 class="hero-title">
        Recupera tu Movilidad,<br>
        Vive Sin <em>Dolor</em>
      </h1>
      <p class="hero-sub">
        Combinamos la precisión de la ortopedia clínica con terapias integrativas
        de vanguardia para devolverte una vida plena, activa y sin limitaciones.
      </p>
      <div class="hero-actions">
        <button class="btn-hero">Agendar Cita Gratis →</button>
        <button class="btn-outline">Conocer Servicios</button>
      </div>
    </div>

    <div class="hero-visual">
      <div class="hero-card">
        <div class="doctor-badge">
          <div class="doc-avatar">MT</div>
          <div class="doc-info">
            <span class="doc-name">Dra. Marisol Trujillo Hernández</span>
            <span class="doc-role">Especialista en Ortopedia</span>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-num">12+</span>
            <span class="stat-lbl">Años de experiencia</span>
          </div>
          <div class="stat-item">
            <span class="stat-num">2,400+</span>
            <span class="stat-lbl">Pacientes tratados</span>
          </div>
          <div class="stat-item">
            <span class="stat-num">98%</span>
            <span class="stat-lbl">Satisfacción</span>
          </div>
          <div class="stat-item">
            <span class="stat-num">0</span>
            <span class="stat-lbl">Cirugías innecesarias</span>
          </div>
        </div>
      </div>
      <div class="float-badge">Sin cirugía · Alta recuperación</div>
    </div>

  </div>
</section>


<!-- ══ SERVICIOS ══ -->
<section class="section section-alt" id="servicios">
  <div class="section-inner">
    <div class="section-header">
      <span class="section-eyebrow">Nuestros Tratamientos</span>
      <h2 class="section-title">Servicios Especializados</h2>
      <p class="section-desc">
        Cada tratamiento es diseñado a tu medida, combinando ciencia ortopédica
        y enfoques holísticos probados.
      </p>
    </div>
    <div class="cards-grid">

      <div class="service-card">
        <div class="card-icon icon-blue">🦴</div>
        <h3 class="card-title">Alineación Alfa Biomecánica</h3>
        <p class="card-desc">
          Protocolo exclusivo para reequilibrar la estructura ósea y muscular,
          corrigiendo desalineaciones posturales crónicas sin procedimientos invasivos.
        </p>
        <span class="card-link">Conocer más →</span>
      </div>

      <div class="service-card">
        <div class="card-icon icon-teal">🏃</div>
        <h3 class="card-title">Rehabilitación Ortopédica</h3>
        <p class="card-desc">
          Programas individualizados de recuperación funcional post-lesión o
          post-quirúrgica, con seguimiento continuo por especialistas certificados.
        </p>
        <span class="card-link">Conocer más →</span>
      </div>

      <div class="service-card">
        <div class="card-icon icon-mixed">🌿</div>
        <h3 class="card-title">Terapias Holísticas para el Dolor</h3>
        <p class="card-desc">
          Integración de acupuntura terapéutica, magnetoterapia y fitoterapia
          ortomolecular para tratar el origen del dolor de forma profunda y duradera.
        </p>
        <span class="card-link">Conocer más →</span>
      </div>

    </div>
  </div>
</section>


<!-- ══ BENEFICIOS ══ -->
<section class="section" id="beneficios">
  <div class="section-inner">
    <div class="section-header">
      <span class="section-eyebrow">¿Por qué elegirnos?</span>
      <h2 class="section-title">Atención Médica de Otro Nivel</h2>
      <p class="section-desc">Tu bienestar es nuestra prioridad absoluta en cada etapa del tratamiento.</p>
    </div>
    <div class="benefits-grid">

      <div class="benefit-item">
        <span class="benefit-icon">🚫</span>
        <h3 class="benefit-title">Alivio Sin Cirugía</h3>
        <p class="benefit-desc">
          Recupera la movilidad con protocolos mínimamente invasivos que evitan
          quirófanos y largos periodos de recuperación.
        </p>
      </div>

      <div class="benefit-item">
        <span class="benefit-icon">🎯</span>
        <h3 class="benefit-title">Atención Personalizada</h3>
        <p class="benefit-desc">
          Cada paciente recibe un plan terapéutico único, diseñado específicamente
          para su condición, historial y objetivos de vida.
        </p>
      </div>

      <div class="benefit-item">
        <span class="benefit-icon">🏅</span>
        <h3 class="benefit-title">Alta Especialización</h3>
        <p class="benefit-desc">
          Más de 12 años de experiencia clínica y formación continua en las técnicas
          ortopédicas y terapéuticas más avanzadas del mundo.
        </p>
      </div>

      <div class="benefit-item">
        <span class="benefit-icon">📊</span>
        <h3 class="benefit-title">Resultados Medibles</h3>
        <p class="benefit-desc">
          Seguimiento detallado con indicadores objetivos de progreso para garantizar
          que tu recuperación avanza en la dirección correcta.
        </p>
      </div>

    </div>
  </div>
</section>


<!-- ══ TESTIMONIOS ══ -->
<section class="section section-alt" id="testimonios">
  <div class="section-inner">
    <div class="section-header">
      <span class="section-eyebrow">Testimonios</span>
      <h2 class="section-title">Lo Que Dicen Nuestros Pacientes</h2>
      <p class="section-desc">Historias reales de personas que recuperaron su calidad de vida.</p>
    </div>
    <div class="testi-grid">

      <div class="testi-card">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">
          "Llevaba tres años con dolor de rodilla crónico y ya había resignado.
          La Dra. Marisol diseñó un plan que en 8 semanas me devolvió al ejercicio. Increíble."
        </p>
        <div class="testi-author">
          <div class="testi-avatar">RL</div>
          <div>
            <p class="testi-name">Roberto Lara</p>
            <p class="testi-role">Maestro de primaria, 52 años</p>
          </div>
        </div>
      </div>

      <div class="testi-card">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">
          "Me dijeron que necesitaba cirugía de columna. Aquí encontré una alternativa real:
          terapia biomecánica que resolvió mi hernia sin pasar por el quirófano."
        </p>
        <div class="testi-author">
          <div class="testi-avatar">GV</div>
          <div>
            <p class="testi-name">Gabriela Vásquez</p>
            <p class="testi-role">Contadora, 38 años</p>
          </div>
        </div>
      </div>

      <div class="testi-card">
        <div class="testi-stars">★★★★★</div>
        <p class="testi-text">
          "El enfoque holístico marca la diferencia. La Dra. no solo trató mi hombro;
          trató todo mi estilo de vida. Hoy corro 5km diarios a mis 61 años."
        </p>
        <div class="testi-author">
          <div class="testi-avatar">MR</div>
          <div>
            <p class="testi-name">Miguel Ríos</p>
            <p class="testi-role">Empresario retirado, 61 años</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


<!-- ══ CTA BANNER ══ -->
<section class="cta-section">
  <h2>¿Listo para Vivir Sin Dolor?</h2>
  <p>
    Agenda una consulta inicial gratuita con la Dra. Marisol Trujillo Hernández
    y descubre el plan de tratamiento ideal para ti.
  </p>
  <button class="btn-cta-white">Agendar Mi Consulta Gratis →</button>
</section>


<!-- ══ FOOTER ══ -->
<footer id="contacto">
  <div class="footer-inner">
    <div class="footer-top">

      <div>
        <div class="logo">
          <div class="logo-mark">
            <svg viewBox="0 0 22 22">
              <path d="M11 3v7M7 7h8M4 15c0-2 1.5-3.5 3.5-4.5M18 15c0-2-1.5-3.5-3.5-4.5M7 19h8"/>
            </svg>
          </div>
          <div class="logo-text">
            <span class="brand-name" style="color:#fff">Terapias Alternativas Jireh</span>
            <span class="brand-sub">Ortopedia &amp; Salud Integral</span>
          </div>
        </div>
        <p class="footer-brand-desc">
          Brindamos atención médica ortopédica integral, combinando ciencia clínica
          avanzada con terapias naturales para tu bienestar total.
        </p>
      </div>

      <div class="footer-col">
        <h4>Navegación</h4>
        <ul>
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#beneficios">Beneficios</a></li>
          <li><a href="#testimonios">Testimonios</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Servicios</h4>
        <ul>
          <li><a href="#">Alineación Alfa</a></li>
          <li><a href="#">Rehabilitación</a></li>
          <li><a href="#">Terapias Holísticas</a></li>
          <li><a href="#">Consulta Inicial</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Contacto</h4>
        <ul>
          <li><a href="#">📍 Puebla, México</a></li>
          <li><a href="#">📞 (222) 123-4567</a></li>
          <li><a href="#">✉️ info@jirehortopedia.mx</a></li>
        </ul>
        <div class="social-links">
          <a class="social-btn" href="#" aria-label="Facebook">f</a>
          <a class="social-btn" href="#" aria-label="Instagram">◎</a>
          <a class="social-btn" href="#" aria-label="WhatsApp">✆</a>
        </div>
      </div>

    </div>

    <div class="footer-bottom">
      <p>© 2025 Terapias Alternativas Jireh — Dra. Marisol Trujillo Hernández. Todos los derechos reservados.</p>
      <div class="footer-bottom-links">
        <a href="#">Aviso de Privacidad</a>
        <a href="#">Términos de Uso</a>
      </div>
    </div>

  </div>
</footer>

</body>
</html>`;

// ── Servidor HTTP ──────────────────────────────────────────────
const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-cache",
  });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`✅  Servidor corriendo en http://localhost:${PORT}`);
});
