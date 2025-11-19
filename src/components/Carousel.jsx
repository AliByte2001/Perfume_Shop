export default function Carousel({ items }) {
  return (
    <div className="overflow-x-auto snap-x snap-mandatory scrollbar-hide py-4">
      <div className="flex gap-4 px-4">
        {items.map((it,i) => (
          <div key={i} className="min-w-[300px] md:min-w-[600px] snap-center rounded-lg overflow-hidden shadow-lg">
            <img src={it.image} alt={it.title} className="w-full h-64 object-cover" />
            <div className="p-4 bg-white">
              <h3 className="font-semibold">{it.title}</h3>
              <p className="text-sm text-gray-600">{it.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
