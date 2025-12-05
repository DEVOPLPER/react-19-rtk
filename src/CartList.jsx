import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem } from "./redux/cartSlice";

export default function CartList() {
  const cartSelector = useSelector((state) => state.cart.items);
  const [cartItems, setCartItems] = useState(cartSelector);

  useEffect(() => {
    setCartItems(cartSelector);
  }, [cartSelector]);

  const dispatch = useDispatch();

  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;

    const updatedItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );

    setCartItems(updatedItems);
  };

  return (
    <>
      <div className="cart-container">
        <div className="cart-header">
          <h2>Your Cart Items</h2>
          <span>{cartItems.length} items</span>
        </div>

        {cartItems.length > 0 &&
          cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-info">
                <img src={item.thumbnail} />
                <div className="item-details">
                  <h4>{item.title}</h4>
                  <p>{item.brand}</p>
                </div>
              </div>

              <div className="item-actions">
                <div style={{ display: "flex" }}>
                  <input
                    onChange={(e) => manageQuantity(item.id, e.target.value)}
                    style={{ margin: "15px" }}
                    type="number"
                    placeholder="Enter Quantity"
                  />
                  <div>
                    <span className="price">
                      $
                      {(
                        item.price * (item.quantity ? item.quantity : 1)
                      ).toFixed(2)}
                    </span>

                    {/* Remove Button */}
                    <button
                      onClick={() => dispatch(removeItem(item))}
                      className="btn"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

        <div className="cart-footer">
          Total :
          {cartItems.reduce(
            (sum, item) =>
              sum + item.price * (item.quantity ? item.quantity : 1),
            0
          )}
        </div>
        <button className="btn">Place Order</button>
      </div>
    </>
  );
}
