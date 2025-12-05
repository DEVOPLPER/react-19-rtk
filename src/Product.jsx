import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProducts } from "./redux/productsSlice";
import { addItem, removeItem } from "./redux/cartSlice";

const Product = () => {
  const dispatch = useDispatch();

  const { items } = useSelector((state) => state.products);
   
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const isInCart = (id) => cartItems.some((item) => item && item.id === id);

  return (
    <div className="grid">
      {items?.length > 0 ? (
        items.map((item) => (
          <div className="card" key={item.id}>
            <div className="product-image">
              <img src={item.thumbnail} alt={item.title} />
            </div>
            <div className="product-info">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p className="price">${item.price}</p>

              {isInCart(item.id) ? (
                <button
                  onClick={() => dispatch(removeItem(item))}
                  className="btn-remove"
                >
                  Remove from Cart
                </button>
              ) : (
                <button onClick={() => dispatch(addItem(item))} className="btn">
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        ))
      ) : (
        <p>Loading Products...</p>
      )}
    </div>
  );
};

export default Product;
