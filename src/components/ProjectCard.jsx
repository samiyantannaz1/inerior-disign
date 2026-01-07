// import { Link } from "react-router-dom";

// export default function ProjectCard({ project }) {
//   return (
//     <Link to={`/project/${project.id}`}>
//       <div className="group overflow-hidden rounded-xl shadow hover:shadow-xl transition">
      
//         <div className="relative group h-80 overflow-hidden ">
//   <img src={project.cover} alt={project.title} className="rounded" />
  
//   {/* Overlay */}
//   <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-70 flex justify-center 
//   items-center transition-opacity duration-300 ">
//     <span className="text-white font-bold">View Project</span>
//   </div>
// </div>

//         {/* Content */}
//         <div className="p-5 bg-white">
//           <h3 className="text-xl font-semibold mb-1">
//             {project.title}
//           </h3>

//           <p className="text-sm text-gray-500 capitalize">
//             Style: {project.style}
//           </p>
//         </div>
//       </div>
//     </Link>
//   );
// }

// import { Link } from "react-router-dom";

// export default function ProjectCard({ project }) {

// const badgeColor = {
//   modern: "bg-black/30 border-white/30",
//   classic: "bg-amber-700/30 border-amber-200/30",
//   hybrid: "bg-emerald-700/30 border-emerald-200/30",
// };




//   return (
//     <Link to={`/project/${project.id}`}>
//       <div className="group overflow-hidden rounded-xl shadow hover:shadow-xl transition">

//         {/* Image */}
//         <div className="relative h-80 overflow-hidden">
//           <img
//             src={project.cover}
//             alt={project.title}
//             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//           />

//           {/* Badge */}
//           {/* <span
//             className={`
//               absolute top-4 left-4 px-3 py-1 text-xs font-semibold
//               rounded-full text-white
//               ${badgeColor[project.style] || "bg-gray-500"}
//             `}
//           >
//             {project.style}
//           </span> */}
//           <span
//   className={`
//     absolute top-4 left-4 px-3 py-1 text-xs font-semibold
//     rounded-full text-white backdrop-blur-md border
//     ${badgeColor[project.style] || "bg-gray-500/30 border-white/30"}
//   `}
// >
//   {project.style}
// </span>


//           {/* Overlay */}
//           <div
//             className="absolute inset-0 bg-black/50 opacity-0
//             group-hover:opacity-70 flex justify-center items-center
//             transition-opacity duration-300"
//           >
//             <span className="text-white font-semibold tracking-wide">
//               View Project
//             </span>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-5 bg-white">
//           <h3 className="text-xl font-semibold">
//             {project.title}
//           </h3>
//         </div>

//       </div>
//     </Link>
//   );
// }

import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const badgeColor = {
    modern: "bg-black/30 border-white/30",
    classic: "bg-amber-700/30 border-amber-200/30",
    hybrid: "bg-emerald-700/30 border-emerald-200/30",
  };

  return (
    <Link to={`/project/${project.id}`}>
      <div
        data-aos="fade-up"
        data-aos-duration="800"
        className="group overflow-hidden rounded-xl shadow transition-all duration-500 hover:shadow-xl"
      >
        {/* Image */}
        <div className="relative h-80 overflow-hidden">
          <img
            src={project.cover}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Glass Badge */}
          <span
            className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full text-white backdrop-blur-md border
              ${badgeColor[project.style] || "bg-gray-500/50 border-white/30"}`}
          >
            {project.style}
          </span>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-70 flex justify-center items-center transition-opacity duration-300">
            <span className="text-white font-semibold tracking-wide">
              View Project
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 bg-white">
          <h3 className="text-xl font-semibold">{project.title}</h3>
        </div>
      </div>
    </Link>
  );
}

