import QuantityControl from "./QuantityControl";

const CartItem = ({ item }) => {
  return (
    <div className="flex justify-between items-center border p-4 mb-4">
      <img src={item.product.image} className="h-16" />
      <p>{item.product.title}</p>
      <QuantityControl productId={item.product._id} />
      <p>${item.product.price}</p>
    </div>
  );
};

export default CartItem;
