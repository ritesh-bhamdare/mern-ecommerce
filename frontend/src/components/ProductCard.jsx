import { useDispatch } from "react-redux";
import { addToCartBackend } from "../features/cart/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="border rounded p-4 flex flex-col">
      <img src={product.image} className="h-40 object-contain" />
      <h3 className="mt-2 font-semibold">{product.title}</h3>
      <p className="text-red-500 font-bold">${product.price}</p>
      <button
        className="mt-auto bg-red-500 text-white py-2 rounded"
        onClick={() => dispatch(addToCartBackend(product._id))}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
