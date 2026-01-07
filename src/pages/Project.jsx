// import { project } from "../data/project";
// import ProjectCard from "../components/ProjectCard";

// export default function Projects() {
//   return (
//     <section className="container mx-auto px-6 py-24">
//       <h1 className="text-4xl font-bold text-center mb-12">
//         Our Projects
//       </h1>

//       <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 relative">
//         {project.map((item) => (
//           <ProjectCard key={item.id} project={item} />
//         ))}
//       </div>
      
//     </section>
//   );
// }

import { useState } from "react";
// import { project } from "../data/project";
// import ProjectCard from "../components/ProjectCard";

// export default function Projects() {
//   return (
//     <section className="container mx-auto px-6 py-24">
//       <h1 className="text-4xl font-bold text-center mb-12">
//         Our Projects
//       </h1>

//       <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 relative">
//         {project.map((item) => (
//           <ProjectCard key={item.id} project={item} />
//         ))}
//       </div>
      
//     </section>
//   );
// }

// import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { project } from "../data/project";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const [query, setQuery] = useState("");

  // فیلتر کردن پروژه‌ها بر اساس title یا style
  const filteredProjects = project.filter((project) =>
    project.title.toLowerCase().includes(query.toLowerCase()) ||
    project.style.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="container mx-auto px-6 py-24">
      <h1 className="text-4xl font-bold text-center mb-8">
        Our Projects
      </h1>

      {/* Search input */}
      <div className="mb-12 text-center">
      <div className="mb-12 text-center relative w-full md:w-1/2 mx-auto">
  <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
  <input
    type="text"
    placeholder="Search projects..."
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    className="w-full px-10 py-3 border border-gray-500 rounded focus:outline-none focus:ring-1 focus:ring-black shadow-xs"
  />
</div>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((proje) => (
            <ProjectCard key={proje.id} project={proje} />
          ))
        ) : (
          <p className="text-center col-span-3 text-gray-500">
            No projects found
          </p>
        )}
      </div>
    </section>
  );
}

