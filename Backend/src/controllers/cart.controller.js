import Cart from "../models/Cart.js";

export const addToCart = async (req, res) => {
  const { productId } = req.body;
  const userId = req.user.id;

  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [] });

  const item = cart.items.find((i) => i.product.equals(productId));
  item ? item.quantity++ : cart.items.push({ product: productId });

  await cart.save();
  res.json({ message: "Product added to cart" });
};

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate(
    "items.product"
  );
  res.json(cart);
};
