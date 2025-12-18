import { useDispatch } from "react-redux";
import { addToCartBackend } from "../features/cart/cartSlice";

const QuantityControl = ({ productId }) => {
  const dispatch = useDispatch();

  return (
    <button
      className="px-3 py-1 border"
      onClick={() => dispatch(addToCartBackend(productId))}
    >
      +
    </button>
  );
};

export default QuantityControl;
