export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-3">
        <h3 className="text-sm font-semibold">{product.name}</h3>
        <p className="text-xs text-gray-500">{product.category}</p>
        <div className="mt-2 flex items-center justify-between">
          <div className="text-lg font-bold">₹{product.price}</div>
          <button onClick={() => onAdd(product)} className="bg-black text-white px-3 py-1 rounded text-sm">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

