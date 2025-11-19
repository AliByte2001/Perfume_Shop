import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartDrawer() {
  const { cart } = useContext(CartContext);

  return (
    <aside className="fixed right-4 bottom-4 bg-white shadow-lg rounded-lg w-80 p-4">
      <h4 className="font-semibold">Cart</h4>

      <div className="mt-2">
        {cart.length === 0 ? (
          <div className="text-sm text-gray-500">Your cart is empty.</div>
        ) : (
          <ul className="space-y-2 text-sm">
            {cart.map((c, i) => (
              <li key={i} className="flex justify-between">
                <div>
                  <div>{c.name}</div>
                  <div className="text-xs text-gray-500">Qty: {c.qty}</div>
                </div>
                <div className="font-semibold">₹{c.price}</div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button className="w-full bg-black text-white py-2 mt-3 rounded">
        Checkout
      </button>
    </aside>
  );
}
