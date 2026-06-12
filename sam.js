// sam.js — Creado por ti para Terapias Alternativas Jireh
const express = require('express');
const app = express();

// Render asigna el puerto automáticamente mediante process.env.PORT
const PORT = process.env.PORT || 3000;

// Configuración de la página web principal
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Terapias Alternativas Jireh | Ortopedia Especializada</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-shadow: none;
            box-sizing: border-box;
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
        }
        body {
            background-color: #f7fafc;
            color: #2d3748;
            overflow-x: hidden;
        }
        header {
            background: linear-gradient(135deg, #1a202c, #2d3748);
            color: white;
            padding: 20px 8%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 4px 20px rgba(0,0,0,0.08);
            position: sticky;
            top: 0;
            z-index: 1000;
        }
        header h1 {
            font-size: 24px;
            font-weight: 800;
            letter-spacing: -0.5px;
        }
        header h1 span {
            color: #319795;
        }
        nav a {
            color: #e2e8f0;
            text-decoration: none;
            margin-left: 30px;
            font-weight: 600;
            font-size: 15px;
            transition: color 0.3s ease;
        }
        nav a:hover {
            color: #319795;
        }
        .hero {
            background: white;
            padding: 100px 40px;
            text-align: center;
            border-bottom: 6px solid #319795;
            box-shadow: 0 10px 30px rgba(0,0,0,0.02);
        }
        .doctor-badge {
            display: inline-flex;
            align-items: center;
            background-color: #e6fffa;
            color: #234e52;
            padding: 10px 24px;
            border-radius: 50px;
            font-weight: 700;
            margin-bottom: 30px;
            border: 1px solid #b2f5ea;
            font-size: 14px;
            letter-spacing: 0.5px;
        }
        .hero h2 {
            font-size: 48px;
            color: #1a202c;
            margin-bottom: 20px;
            font-weight: 800;
            line-height: 1.2;
            letter-spacing: -1px;
        }
        .hero p {
            font-size: 19px;
            color: #4a5568;
            max-width: 800px;
            margin: 0 auto 40px auto;
            line-height: 1.8;
        }
        .cta-btn {
            background: linear-gradient(135deg, #319795, #2b6cb0);
            color: white;
            padding: 16px 40px;
            border: none;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 8px 25px rgba(49, 151, 149, 0.35);
            transition: all 0.3s ease;
        }
        .cta-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 30px rgba(49, 151, 149, 0.5);
        }
        .services {
            padding: 100px 8%;
            max-width: 1400px;
            margin: 0 auto;
        }
        .services h3 {
            text-align: center;
            font-size: 36px;
            color: #1a202c;
            margin-bottom: 60px;
            font-weight: 800;
            letter-spacing: -0.5px;
        }
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 40px;
        }
        .card {
            background: white;
            padding: 40px;
            border-radius: 24px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.03);
            border-top: 6px solid #2b6cb0;
            transition: all 0.3s ease;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.06);
        }
        .card .icon {
            font-size: 32px;
            margin-bottom: 20px;
            display: inline-block;
        }
        .card h4 {
            font-size: 22px;
            color: #1a202c;
            margin-bottom: 15px;
            font-weight: 700;
        }
        .card p {
            color: #4a5568;
            line-height: 1.7;
            font-size: 15px;
        }
        footer {
            background-color: #1a202c;
            color: #a0aec0;
            text-align: center;
            padding: 40px;
            font-size: 14px;
            margin-top: 100px;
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
        <span class="doctor-badge">⚕️ Dra. Marisol Trujillo Hernández — Especialista</span>
        <h2>Terapias Alternativas Jireh</h2>
        <p>Especialistas en salud integral y bienestar ortopédico. Combinamos la precisión de la alineación corporal y terapias alternativas avanzadas para corregir tu postura, eliminar dolores crónicos y devolverle la movilidad natural a tu cuerpo sin necesidad de cirugías invasivas.</p>
        <button class="cta-btn" onclick="alert('¡Gracias por tu interés! Próximamente vincularemos el sistema de citas.')">Agendar Consulta Especializada</button>
    </section>

    <section class="services">
        <h3>Nuestros Servicios Especializados</h3>
        <div class="grid">
            <div class="card">
                <span class="icon">🦴</span>
                <h4>Alineación Alfa Biomecánica</h4>
                <p>Procedimiento de liberación y descompresión en la estructura de la columna vertebral, diseñado para aliviar la presión de los discos y corregir la postura inmediatamente.</p>
            </div>
            <div class="card" style="border-top-color: #319795;">
                <span class="icon">🏥</span>
                <h4>Rehabilitación Ortopédica</h4>
                <p>Tratamientos no invasivos enfocados en el cuidado de las articulaciones, prevención del desgaste y recuperación integral de lesiones musculares crónicas.</p>
            </div>
            <div class="card">
                <span class="icon">🌿</span>
                <h4>Terapias Holísticas y Dolor</h4>
                <p>Técnicas alternativas complementarias basadas en estimulación celular natural para desinflamar tejidos, acelerar la curación y erradicar dolores corporales.</p>
            </div>
        </div>
    </section>

    <footer>
        &copy; 2026 Terapias Alternativas Jireh — Especialistas en Ortopedia y Salud Integral.
    </footer>
</body>
</html>
    `);
});

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`--- SERVIDOR ONLINE CORRIENDO EN EL PUERTO ${PORT} ---`);
});
