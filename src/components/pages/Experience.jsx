import './Experience.css';
import { FaAddressBook, FaBackspace, FaBalanceScale, FaBriefcase, FaGraduationCap } from 'react-icons/fa';

export const Experience = () => {
  return (
    <main className="experience-main">
      <section>
        <h1 className="experience-title">Experiencia</h1>
        <ul className="experience-list">
          <li className="experience-item">
            <FaBriefcase className="experience-icon" />
            <div>
              <h3 className='experience-subtitle'><strong>Plataforma escolar🏫</strong>- Proyecto personal (2023 - 2024)</h3>
              <p>
              Participé en el desarollo de una plataforma educativa orientada a la gestión de estudiantes, cursos y calificaciones. Utilicé tecnologías como <strong>React</strong> para el frontend y <strong>Express.js</strong> en el backend, con conexión a base de datos. Implementé autenticación de usuarios, navegación entre roles y formularios dinámicos. Este proyecto me permitió aplicar buenas prácticas de desarrollo web y reforzar mis habilidades en JavaScript.
              </p>
            </div>
          </li>
          <li className="experience-item">
            <FaBalanceScale className="experience-icon" />
            <div>
              <h3 className='experience-subtitle' > <strong>Software de inventario y ventas📄 </strong>- Proyecto personal (2024 - 2025)</h3>
              <p>
              Diseñé y programé un sistema para gestionar productos, inventario y ventas de una farmacia. Incluye funciones CRUD completas, protección de rutas con tokens, y estructura backend en <strong>Node.js + TypeScript</strong>. Utilicé <strong>MariaDB</strong> como base de datos relacional y desarrollé pruebas unitarias para asegurar el buen funcionamiento del sistema. Fue un proyecto clave para consolidar el patrón  <strong>    Repository</strong>  y el uso de controladores
              </p>
            </div>
          </li>
          <li className="experience-item">
            <FaAddressBook className="experience-icon" />
            <div>
              <h3 className='experience-subtitle'><strong>Portafolio web profesional </strong>- Proyecto personal proyecto en desarrollo</h3>
              <p>
              Diseñé y programé un sistema para gestionar productos, inventario y ventas de una farmacia. Incluye funciones CRUD completas, protección de rutas con tokens, y estructura backend en <strong>Node.js + TypeScript</strong>. Utilicé <strong>MariaDB</strong> como base de datos relacional y desarrollé pruebas unitarias para asegurar el buen funcionamiento del sistema. Fue un proyecto clave para consolidar el patrón  <strong>    Repository</strong>  y el uso de controladores
              </p>
            </div>
          </li>
        </ul>
      </section>
    </main>
  );
};