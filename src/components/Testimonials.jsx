const items = [
  {
    id: 1,
    name: "Rhea",
    text: "Lovely lasting fragrance. Compliments all day.",
    role: "Customer",
  },
  {
    id: 2,
    name: "Aman",
    text: "Perfect gifting option. Elegant packaging.",
    role: "Customer",
  },
  {
    id: 3,
    name: "Simran",
    text: "Discovery set helped me pick my favorite.",
    role: "Customer",
  },
];

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((it) => (
        <blockquote key={it.id} className="bg-white p-4 rounded shadow-sm">
          <p className="text-sm">"{it.text}"</p>
          <footer className="mt-3 text-xs text-gray-500">
            — {it.name}, {it.role}
          </footer>
        </blockquote>
      ))}
    </div>
  );
}
