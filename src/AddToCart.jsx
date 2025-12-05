// src/AddToCart.jsx
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const AddToCart = () => {
  const cartItems = useSelector((state) => state.cart.items);


  return (
    <Link to="/cart">

    <div className="cart">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3144/3144456.png"
        alt="cart"
      />
      <span className="cart-count">{cartItems.length}</span>
      
    </div>
     </Link>
  );
};

export default AddToCart;
