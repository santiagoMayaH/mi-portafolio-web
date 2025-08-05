import { ItemNavbar } from "./ItemNavbar";
import { Navbar } from "./Navbar";

export const Header = () => {
  return (
    <header> 
      <h1>Santiago Maya's portafolio</h1>
      <Navbar>
        <ItemNavbar itemName="Home" to="/" />
        <ItemNavbar itemName="About me" to="/about" />
        <ItemNavbar itemName="Profile" to="/profile" />
        <ItemNavbar itemName="Experiencie" to="/experience" />
      </Navbar>
    </header>
  )
}