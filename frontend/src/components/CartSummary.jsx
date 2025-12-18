const CartSummary = ({ items }) => {
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="border p-4 rounded">
      <h3 className="text-lg font-semibold mb-2">Summary</h3>
      <p>Total: ${total}</p>
      <button className="w-full bg-green-500 text-white py-2 mt-4 rounded">
        Checkout
      </button>
    </div>
  );
};

export default CartSummary;
