
// import React from 'react';

// const HeroBanner = () => {
//   return (
//     <div className="bg-gradient-to-r from-blue-400 to-blue-500 rounded-lg p-8 mb-8 text-white relative overflow-hidden">
//       <div className="relative z-10">
//         <h1 className="text-3xl font-bold mb-2">Adidas Men Running Sneakers</h1>
//         <p className="text-blue-100 mb-4">Performance and design. Taken right to the edge.</p>
//         <button className="bg-white text-blue-500 px-6 py-2 rounded font-medium hover:bg-gray-100">
//           SHOP NOW
//         </button>
//       </div>
//       <div className="absolute right-8 top-4">
//         <img 
//           // src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop"
//           src = "/src/assets/banner.png"
//           alt="Featured sneaker"
//           className="w-full h-40 object-auto"
//         />
//       </div>
//     </div>
//   );
// };

// export default HeroBanner;




import React from "react";
import bannerImg from "../../assets/banner.png"; // adjust path if needed

const HeroBanner = () => {
  return (
    <div className="bg-gradient-to-r from-blue-400 to-blue-500 rounded-lg p-0 mb-8 text-white relative overflow-hidden">
      <div className="relative z-10">
        {/* <h1 className="text-3xl font-bold mb-2">Adidas Men Running Sneakers</h1>
        <p className="text-blue-100 mb-4">
          Performance and design. Taken right to the edge.
        </p>
        <button className="bg-white text-blue-500 px-6 py-2 rounded font-medium hover:bg-gray-100">
          SHOP NOW
        </button> */}
      </div>
      <div className="h-full w-full backgroundcolor=green">
        <img
          src={bannerImg}
          alt="Featured sneaker"
          className="w-full h-full object-auto"
        />
      </div>
    </div>
  );
};

export default HeroBanner;
