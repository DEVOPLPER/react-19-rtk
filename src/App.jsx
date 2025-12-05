import CartList from "./CartList";
import Header from "./Header";
import Product from "./Product";
import { useDispatch } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom"

function App() {
  // const dispatch = useDispatch();

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={ <Product />}></Route>
            <Route path="/cart" element={ <CartList/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
