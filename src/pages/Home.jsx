// import AnnouncementBar from '../components/AnnouncementBar';
// import Header from '../components/Header';
// import Carousel from '../components/Carousel';
// import ProductGrid from '../components/ProductGrid';
// import Footer from '../components/Footer';
// import products from '../data/products.json';

// export default function Home(){
//   return (
//     <>
//       <AnnouncementBar />
//       <Header />
//       <main className="container mx-auto px-4">
//         <Carousel items={[{image:'/assets/hero1.jpg', title:'New Launch', subtitle:'Limited edition'}]} />
//         <section className="my-8">
//           <h2 className="text-xl font-semibold mb-4">New Launches</h2>
//           <ProductGrid products={products} />
//         </section>
//       </main>
//       <Footer />
//     </>
//   );
// }


// import AnnouncementBar from "../components/AnnouncementBar";
// import Header from "../components/Header";
// import Carousel from "../components/Carousel";
// import VideoScroller from "../components/VideoScroller";
// import ProductGrid from "../components/ProductGrid";
// import Testimonials from "../components/Testimonials";
// import Footer from "../components/Footer";
// import products from "../data/products.json";
// import brandLogos from "../data/brands.json";

// export default function Home() {
//   return (
//     <>
//       <AnnouncementBar />
//       <Header />

//       <main className="container mx-auto px-4 py-6">
//         {/* 3. Banner */}
//         <section className="mb-8">
//           <Carousel
//             items={[
//               {
//                 image: "/assets/hero1.jpg",
//                 title: "Limited Edition",
//                 subtitle: "Explore Oud & Attars",
//               },
//               {
//                 image: "/assets/hero2.jpg",
//                 title: "New Arrivals",
//                 subtitle: "Fresh fragrances",
//               },
//             ]}
//           />
//         </section>

//         {/* 4. Watch & Buy */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold mb-3">Watch & Buy</h2>
//           <VideoScroller
//             videos={[
//               { src: "/assets/videos/vid1.mp4", title: "How to apply Attar" },
//               { src: "/assets/videos/vid2.mp4", title: "Unboxing Premium Set" },
//             ]}
//           />
//         </section>

//         {/* 5. New Launches */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold mb-3">New Launches</h2>
//           <ProductGrid products={products.filter((p) => p.tags.includes("new"))} />
//         </section>

//         {/* 6. Best Seller */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold mb-3">Best Seller</h2>
//           <ProductGrid
//             products={products.filter((p) => p.tags.includes("bestseller"))}
//           />
//         </section>

//         {/* 7. Brand Logos */}
//         <section className="mb-8">
//           <div className="bg-white rounded-lg p-4 shadow-sm">
//             <div className="flex gap-6 overflow-x-auto scrollbar-hide py-2">
//               {brandLogos.map((b, i) => (
//                 <div key={i} className="min-w-[120px] flex items-center">
//                   <img src={b.logo} alt={b.name} className="h-12 object-contain" />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* 8. HIM */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold mb-3">HIM</h2>
//           <ProductGrid products={products.filter((p) => p.category === "HIM")} />
//         </section>

//         {/* 9. HER */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold mb-3">HER</h2>
//           <ProductGrid products={products.filter((p) => p.category === "HER")} />
//         </section>

//         {/* 10. Testimonials */}
//         <section className="mb-8">
//           <h2 className="text-xl font-semibold mb-3">Testimonials</h2>
//           <Testimonials />
//         </section>
//       </main>

//       {/* Footer */}
//       <Footer />
//     </>
//   );
// }


// src/pages/Home.jsx
import React from "react";
import AnnouncementBar from "../components/AnnouncementBar.jsx";
import Header from "../components/Header.jsx";
import Carousel from "../components/Carousel.jsx";
import VideoScroller from "../components/VideoScroller.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Footer from "../components/Footer.jsx";
import products from "../data/products.json";
import brandLogos from "../data/brands.json";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="container mx-auto px-4 py-6">
        <section className="mb-8">
          <Carousel
            items={[
              { image: "/assets/hero1.jpg", title: "Limited Edition", subtitle: "Explore Oud & Attars" },
              { image: "/assets/hero2.jpg", title: "New Arrivals", subtitle: "Fresh fragrances" }
            ]}
          />
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Watch & Buy</h2>
          <VideoScroller videos={[
            { src: "/assets/videos/vid1.mp4", title: "How to apply Attar" },
            { src: "/assets/videos/vid2.mp4", title: "Unboxing Premium Set" }
          ]} />
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">New Launches</h2>
          <ProductGrid products={products.filter(p => p.tags && p.tags.includes("new"))} />
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Best Seller</h2>
          <ProductGrid products={products.filter(p => p.tags && p.tags.includes("bestseller"))} />
        </section>

        <section className="mb-8">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex gap-6 overflow-x-auto scrollbar-hide py-2">
              {brandLogos.map((b, i) => (
                <div key={i} className="min-w-[120px] flex items-center">
                  <img src={b.logo} alt={b.name} className="h-12 object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">HIM</h2>
          <ProductGrid products={products.filter(p => p.category === "HIM")} />
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">HER</h2>
          <ProductGrid products={products.filter(p => p.category === "HER")} />
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Testimonials</h2>
          <Testimonials />
        </section>
      </main>

      <Footer />
    </>
  );
}
