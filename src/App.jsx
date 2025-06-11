import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header.jsx';
import { Main } from './components/Main.jsx';
import { Footer } from './components/Footer.jsx';
import { Home } from './components/pages/Home.jsx';
import { AboutMe } from './components/pages/AboutMe.jsx';
import { Profile } from './components/pages/Profile.jsx';
import { Experience } from './components/pages/Experience.jsx';

export const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/experience" element={<Experience />} />
      </Routes>
      <Footer />
    </Router>
  );
};
