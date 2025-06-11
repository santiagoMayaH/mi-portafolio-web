import './Profile.css';
import fotoPerfilEjemplo from '../../assets/fotoPerfilEjemplo.png';

export const Profile = () => {
    return (
        <main className="profile-main">
            <section>
                <h1 className="profile-title">Mi Perfil</h1>
                <img
                    src={fotoPerfilEjemplo}
                    alt="Foto de perfil"
                    className="profile-img"
                />
                <p className="profile-desc">
                    ¡Hola! Soy Santiago. Aquí podrás ver mi perfil profesional y algunos datos personales relevantes.
                </p>
            </section>
        </main>
    );
};