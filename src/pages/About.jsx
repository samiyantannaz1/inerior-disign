// import React from "react";
// import myImage from '../assets/myimage/1759315861558.jpg'
// export default function About() {
//   return (
//     <section className="container mx-auto px-6 py-20 max-w-5xl">
//       {/* Heading */}
//       <h1 className="text-4xl md:text-5xl font-serif text-center mb-8">
//         About Me
//       </h1>

//       {/* Content */}
//       <div className="flex flex-col md:flex-row items-center gap-10">
//         {/* Image */}
//         <div className="md:w-1/2">
//           <img
//             src={myImage}
//             alt="About Interior"
//             className="rounded shadow-lg object-cover w-full h-150"
//           />
//         </div>

//         {/* Text */}
//         <div className="md:w-1/2 text-center md:text-left">
//           <p className="text-gray-700 mb-4">
//             I am a front-end developer focused on creating modern and classic interior design
//             portfolios. I combine clean modern layouts with elegant classic touches to deliver
//             a beautiful and functional user experience.
//           </p>
//           <p className="text-gray-700">
//             This portfolio demonstrates my skills in React, Tailwind CSS, and responsive design,
//             showcasing featured projects and detailed galleries for each interior project.
//           </p>
//         </div>
//       </div>

//       {/* CTA */}
//       <div className="mt-12 text-center">
//         <a
//           href="/projects"
//           className="px-6 py-3 bg-black text-white rounded font-semibold hover:bg-gray-800 transition"
//         >
//           View Projects
//         </a>
//       </div>
//     </section>
  

//   );
// }

import myImage from "../assets/myimage/1759315861558.jpg";

export default function About() {
  return (
    <section className="container mx-auto px-6 py-20 max-w-5xl">
      <h1 className="text-4xl md:text-5xl font-serif text-center mb-12">
        About Me
      </h1>

      <div className="flex flex-col md:flex-row items-center gap-12">
        
        {/* Text */}
        <div className="md:w-1/2 md:order-1 text-center md:text-left">
          <p className="text-gray-700 mb-4 leading-relaxed">
            I am a front-end developer with a strong passion for creating visually refined
            and user-focused interior design portfolios.
          </p>

          <p className="text-gray-700 mb-4 leading-relaxed">
            I specialize in building clean, responsive, and high-performance interfaces
            using React and Tailwind CSS.
          </p>

          <p className="text-gray-700 leading-relaxed">
            This portfolio reflects my approach to modern web design—minimal, elegant,
            and purpose-driven.
          </p>
        </div>

        {/* Image */}
        <div className="md:w-1/2 md:order-2">
          <img
            src={myImage}
            alt="About Interior"
            className="rounded shadow-lg object-cover w-full h-[420px]"
          />
        </div>
      </div>

      <div className="mt-14 text-center">
        <a
          href="/project"
          className="px-8 py-3 bg-black text-white rounded font-semibold hover:bg-gray-800 transition"
        >
          View Projects
        </a>
      </div>
    </section>
  );
}

