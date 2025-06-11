import './Experience.css';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

export const Experience = () => {
  return (
    <main className="experience-main">
      <section>
        <h1 className="experience-title">Experiencia</h1>
        <ul className="experience-list">
          <li className="experience-item">
            <FaBriefcase className="experience-icon" />
            <div>
              <strong>Desarrollador Frontend</strong> en Empresa X (2022 - Presente)
              <br />
              Desarrollo de aplicaciones web con React, optimización de interfaces y trabajo en equipo ágil.
            </div>
          </li>
          <li className="experience-item">
            <FaGraduationCap className="experience-icon" />
            <div>
              <strong>Prácticas profesionales</strong> en Empresa Y (2021)
              <br />
              Apoyo en proyectos de desarrollo web, mantenimiento de sitios y aprendizaje de nuevas tecnologías.
            </div>
          </li>
        </ul>
      </section>
    </main>
  );
};