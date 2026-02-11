import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList";
import Cart from "./components/Cart/Cart";
import Checkout from "./pages/Checkout";

const App = () => {
  return (
    <div className="app-container">
      <h1>Week 5 – Advanced E-commerce Frontend</h1>

      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/checkout">Checkout</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <ProductList />
              <hr />
              <Cart />
            </>
          }
        />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </div>
  );
};

export default App;

