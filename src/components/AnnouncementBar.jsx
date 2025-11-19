export default function AnnouncementBar(){
  return (
    <div className="bg-brand-50 text-brand-500 text-sm overflow-hidden">
      <div className="whitespace-nowrap animate-marquee py-1 px-3">
        <span className="mr-8">FREE SHIPPING on orders over ₹999</span>
        <span className="mr-8">NEW: Discovery Sets — try 6 minis</span>
        <span className="mr-8">Limited Edition Attar Collection</span>
      </div>
    </div>
  );
}
