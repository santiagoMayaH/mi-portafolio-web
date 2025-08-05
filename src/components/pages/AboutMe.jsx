import './AboutMe.css';

export const AboutMe = () => {
  return (
    <main className="about-main">
      <section>
        <h1 className="about-title">Sobre mí</h1>
        <p className="about-desc">
          Soy estudiante de Análisis y Desarrollo de Software apasionado por la programación y el aprendizaje continuo. Me interesa, especialmente, el desarrollo backend y la inteligencia artificial. Disfruto trabajar en proyectos personales donde puedo aplicar lo que aprendo, explorar nuevas tecnologías y resolver problemas reales o para practicar.
          <br /><br />
          Actualmente estoy construyendo mi portafolio y aprendiendo tecnologías como React, Node.js y bases de datos relacionales y no relacionales. Me motiva seguir creciendo como desarrollador, aportar en diferentes proyectos y aprender continuamente.
        </p>
        
        <div className="cards-container">
          <div className="info-card">
            <h2 className="card-title">🛠 Tecnologías favoritas</h2>
            <p className="card-content">
              React, Express.js, JavaScript, MariaDB
            </p>
          </div>
          <div className="info-card">
            <h2 className="card-title">🎯 Objetivo</h2>
            <p className="card-content">
              Convertirme en desarrollador backend con enfoque en IA
            </p>
          </div>
          <div className="info-card">
            <h2 className="card-title">💡 Habilidades personales</h2>
            <p className="card-content">
              Autodidacta, perseverante, buen manejo del tiempo
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};