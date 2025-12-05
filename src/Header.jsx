import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="main-header">
      <div className="logo">My Shop</div>

     <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
      </ul>
     </nav>
     
      <AddToCart />
    </header>
  );
};

export default Header;
