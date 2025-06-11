import './itemNavbar.css';
import { Link } from "react-router-dom";

export const ItemNavbar = ({ itemName = "Cualquier cosa", to }) => (
  <Link to={to} style={{ textDecoration: "none" }}>
    <button className="navbar-btn">{itemName}</button>
  </Link>
);