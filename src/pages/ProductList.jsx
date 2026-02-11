import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const products = [
  { id: 1, name: "Wireless Headphones", price: 99 },
  { id: 2, name: "Mechanical Keyboard", price: 149 },
  { id: 3, name: "Gaming Mouse", price: 59 },
];

const ProductList = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Products</h2>

      {products.map((product) => (
        <div className="product" key={product.id}>
          <p>
            {product.name} – ${product.price}
          </p>

          <button
            onClick={() =>
              dispatch(addToCart({ ...product }))
            }
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;

