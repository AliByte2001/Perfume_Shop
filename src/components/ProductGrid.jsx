// import { useContext } from "react";
// import ProductCard from "./ProductCard";
// import { CartContext } from "../context/CartContext";

// export default function ProductGrid({ products = [] }) {
//   const { addToCart } = useContext(CartContext);

//   if (!products.length)
//     return <div className="text-sm text-gray-500">No products found.</div>;

//   return (
//     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//       {products.map((p) => (
//         <ProductCard key={p.id} product={p} onAdd={addToCart} />
//       ))}
//     </div>
//   );
// }

// src/components/ProductGrid.jsx
import React, { useContext } from "react";
import ProductCard from "./ProductCard";
import { CartContext } from "../context/CartContext.jsx"; // explicit .jsx sometimes helps the resolver

export default function ProductGrid({ products = [] }) {
  const { addToCart } = useContext(CartContext);

  if (!products || products.length === 0) {
    return <div className="text-sm text-gray-500">No products found.</div>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={addToCart} />
      ))}
    </div>
  );
}
