// import { Link } from "react-router-dom";
// import Aos from "aos";
// import 'aos/dist/aos.css';
// import { useEffect } from "react";
// import livingroom from '../assets/video/istockphoto-2211729787-640_adpp_is.mp4'

// export default function Hero() {
//  //aos
// useEffect(()=>{
//   Aos.init({ duration: 1000, once: true });
// },[])

//   return (

// <section className="relative w-full h-screen">
//   {/* Video Background */}
//   <video
//     className="absolute w-full h-full object-cover"
//     autoPlay
//     loop
//     muted
//     playsInline
//   >
//     <source src={livingroom} type="video/mp4" />
//   </video>

//   {/* Overlay + Text */}
//   <div className="absolute inset-0 bg-black/30 backdrop-blur-xs flex flex-col items-center justify-center text-center px-6">
//     <h1
//        data-aos="fade-down"
//           data-aos-delay="200"
//           data-aos-duration="1000"
//             className="text-5xl font-serif text-white mb-4 "
//     >
//       Modern + Classic Interiors
//     </h1>
//     <p 
//         data-aos="fade-down"
//           data-aos-delay="400"
//           data-aos-duration="1000"
//     className="text-white text-lg mb-6">
//       Combining elegance of classic design with modern comfort
//     </p>
//  <Link to="/project">
//   <button className="
//     relative 
//     px-6 py-3 
//     text-white font-semibold rounded 
//     bg-transparent 
//     overflow-hidden 
//     transition
//     group
//   ">
//     <span className="
//       absolute inset-0 
//       bg-white/20 backdrop-blur-md 
//       opacity-0 
//       group-hover:opacity-100 
//       transition
//       rounded
//       cursor-pointer
//     "></span>
//     <span className="relative z-10 group-hover:text-white">
//       View Projects
//     </span>
//   </button>
// </Link>

//   </div>
// </section>
//   )
// }

import { Link } from "react-router-dom";
import Aos from "aos";
import 'aos/dist/aos.css';
import { useEffect } from "react";
import livingroom from '../assets/video/istockphoto-2211729787-640_adpp_is.mp4';

export default function Hero() {
  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="relative w-full h-screen">
      {/* Video Background */}
      <video
        className="absolute w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={livingroom} type="video/mp4" />
      </video>

      {/* Overlay + Text */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex flex-col items-center justify-center text-center px-6">
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="1000"
          className="text-3xl md:text-5xl font-serif text-white mb-4"
        >
          Modern + Classic Interiors
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="400"
          data-aos-duration="1000"
          className="text-white text-lg mb-6 max-w-xl"
        >
          Combining elegance of classic design with modern comfort
        </p>
        <Link to="/project">
          <button
            data-aos="fade-up"
            data-aos-delay="600"
            data-aos-duration="1000"
            className="relative px-6 py-3 text-white font-semibold rounded bg-white/10 hover:bg-white/20 transition-all duration-300 group"
          >
            <span className="absolute inset-0 bg-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 rounded cursor-pointer transition"></span>
            <span className="relative z-10 group-hover:scale-105 transition-transform duration-300">
              View Projects
            </span>
          </button>
        </Link>
        <div className="absolute bottom-8 animate-bounce text-white text-3xl">
          ↓
        </div>
      </div>
    </section>
  );
}
