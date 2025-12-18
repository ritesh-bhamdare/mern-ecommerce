import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);

  return (
    <div className="p-6 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        {items.map((item) => (
          <CartItem key={item._id} item={item} />
        ))}
      </div>
      <CartSummary items={items} />
    </div>
  );
};

export default Cart;
