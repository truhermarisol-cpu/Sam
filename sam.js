const http = require('http');

const hostname = '127.0.0.1';
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  
  res.end(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Terapias Alternativas Jireh | Ortopedia</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            }
            body {
                background-color: #f0f4f8;
                color: #2d3748;
            }
            header {
                background: linear-gradient(135deg, #1a202c, #2d3748);
                color: white;
                padding: 20px 50px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            }
            header h1 {
                font-size: 24px;
                font-weight: 700;
                letter-spacing: 0.5px;
            }
            header h1 span {
                color: #319795; /* Color turquesa médico */
            }
            nav a {
                color: #e2e8f0;
                text-decoration: none;
                margin-left: 25px;
                font-weight: 500;
                transition: color 0.3s ease;
            }
            nav a:hover {
                color: #319795;
            }
            .hero {
                background: white;
                padding: 80px 40px;
                text-align: center;
                border-bottom: 6px solid #319795;
                box-shadow: 0 2px 10px rgba(0,0,0,0.02);
            }
            .hero h2 {
                font-size: 46px;
                color: #1a202c;
                margin-bottom: 15px;
                font-weight: 800;
            }
            .doctor-badge {
                display: inline-flex;
                align-items: center;
                background-color: #e6fffa;
                color: #234e52;
                padding: 10px 24px;
                border-radius: 50px;
                font-weight: 700;
                margin-bottom: 25px;
                font-size: 16px;
                border: 1px solid #b2f5ea;
                box-shadow: 0 2px 4px rgba(0,0,0,0.05);
            }
            .hero p {
                font-size: 19px;
                color: #4a5568;
                max-width: 750px;
                margin: 0 auto 35px auto;
                line-height: 1.7;
            }
            .cta-btn {
                background: linear-gradient(135deg, #319795, #2b6cb0);
                color: white;
                padding: 14px 35px;
                border: none;
                border-radius: 30px;
                font-size: 16px;
                font-weight: 700;
                cursor: pointer;
                box-shadow: 0 5px 15px rgba(49, 151, 149, 0.4);
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }
            .cta-btn:hover {
                transform: translateY(-3px);
                box-shadow: 0 8px 25px rgba(49, 151, 149, 0.6);
            }
            .services {
                padding: 80px 40px;
                max-width: 1200px;
                margin: 0 auto;
            }
            .services h3 {
                text-align: center;
                font-size: 32px;
                color: #1a202c;
                margin-bottom: 50px;
                font-weight: 700;
                position: relative;
            }
            .services h3::after {
                content: '';
                display: block;
                width: 60px;
                height: 4px;
                background-color: #319795;
                margin: 10px auto 0 auto;
                border-radius: 2px;
            }
            .grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 30px;
            }
            .card {
                background: white;
                padding: 35px;
                border-radius: 20px;
                box-shadow: 0 10px 20px rgba(0,0,0,0.03);
                border-top: 5px solid #2b6cb0; /* Azul Ortopedia */
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            .card:hover {
                transform: translateY(-8px);
                box-shadow: 0 15px 30px rgba(0,0,0,0.08);
            }
            .card-icon {
                font-size: 30px;
                margin-bottom: 15px;
                display: inline-block;
            }
            .card h4 {
                font-size: 22px;
                color: #1a202c;
                margin-bottom: 15px;
                font-weight: 600;
            }
            .card p {
                color: #4a5568;
                line-height: 1.6;
                font-size: 15px;
            }
            footer {
                background-color: #1a202c;
                color: #a0aec0;
                text-align: center;
                padding: 30px;
                font-size: 14px;
                margin-top: 60px;
                border-top: 1px solid #2d3748;
            }
        </style>
    </head>
    <body>

        <header>
            <h1>TA <span>Jireh</span></h1>
            <nav>
                <a href="#">Inicio</a>
                <a href="#">Servicios</a>
                <a href="#">Contacto</a>
            </nav>
        </header>

        <section class="hero">
            <span class="doctor-badge">⚕️ Dra. Marisol Trujillo Hernández | Especialista</span>
            <h2>Terapias Alternativas Jireh</h2>
            <p>Especialistas en salud integral y bienestar ortopédico. Combinamos la precisión de la alineación corporal y terapias alternativas avanzadas para corregir tu postura, eliminar dolores crónicos y devolverle la movilidad natural a tu cuerpo.</p>
            <button class="cta-btn">Agendar Consulta Especializada</button>
        </section>

        <section class="services">
            <h3>Nuestros Servicios Especializados</h3>
            <div class="grid">
                <div class="card">
                    <span class="card-icon">🦴</span>
                    <h4>Alineación Alfa Biomecánica</h4>
                    <p>Procedimiento especializado de liberación en la columna vertebral. Diseñado para descomprimir los discos, corregir la postura general y aliviar el dolor de forma inmediata.</p>
                </div>
                <div class="card">
                    <span class="card-icon">🦾</span>
                    <h4>Rehabilitación Ortopédica</h4>
                    <p>Tratamientos no invasivos personalizados para el cuidado y fortalecimiento de articulaciones, recuperación de lesiones musculares y alivio del sistema óseo.</p>
                </div>
                <div class="card">
                    <span class="card-icon">🌿</span>
                    <h4>Terapias Holísticas y Dolor</h4>
                    <p>Aplicación de técnicas alternativas complementarias que estimulan la desinflamación y la regeneración celular natural del cuerpo sin depender de fármacos agresivos.</p>
                </div>
            </div>
        </section>

        <footer>
            &copy; 2026 Terapias Alternativas Jireh — Especialistas en Ortopedia. Todos los derechos reservados.
        </footer>

    </body>
    </html>
  `);
});

server.listen(port, hostname, () => {
  console.log('--- SERVIDOR [SAM.JS] ENCENDIDO ---');
  console.log('Tu web médica está lista en: http://127.0.0.1:3000/');
});