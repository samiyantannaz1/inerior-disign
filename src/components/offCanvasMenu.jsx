// // OffCanvaseMenu.jsx
// import { NavLink } from "react-router-dom";
// import { RiCloseLargeLine } from "react-icons/ri";

// export default function OffCanvaseMenu({ setShowoff, menu }) {
//   const closeHandler = () => {
//     setShowoff(false);
//   };

//   return (
//     <div className="w-64 h-screen bg-white fixed top-0 left-0 px-7 py-10 shadow-lg z-50">
//       {/* Header با دکمه Close */}
//       <div className="flex justify-end mb-10">
//         <RiCloseLargeLine
//           className="cursor-pointer text-2xl"
//           onClick={closeHandler}
//         />
//       </div>

//       {/* منو موبایل */}
//       <ul className="flex flex-col space-y-6">
//         {menu.map((item) => (
//           <li key={item.to} className="text-gray-700 hover:text-black hover:font-bold">
//             <NavLink to={item.to} onClick={closeHandler}>
//               {item.name}
//             </NavLink>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


import { NavLink } from "react-router-dom";
import { RiCloseLargeLine } from "react-icons/ri";


export default function OffCanvaseMenu({ setShowoff, menu }) {
   
  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      {/* صفحه پشت منو رو تیره می‌کنه */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => setShowoff(false)}
      ></div>

      {/* Panel */}
     
 <div className=" absolute top-0 left-0 w-64 h-full bg-white  shadow-lg px-7 py-10
      transition-transform duration-700 translate-x-0 ">
         
           {/* Close button */}
        <div className="flex justify-end mb-10">
          <RiCloseLargeLine
            className="cursor-pointer text-2xl"
            onClick={() => setShowoff(false)}
           
          />
        </div>

         
      

        <ul className="flex flex-col space-y-6">
          {menu.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={() => setShowoff(false)}
                className="text-gray-700 hover:text-black text-lg font-medium"
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


// 🔓 باز
// translate-x-0


// ⬅️ منو دیده میشه

// 🔒 بسته
// -translate-x-full

{/* <div
  className={`absolute top-0 left-0 h-full w-64 bg-white px-7 py-10 shadow-lg
  transition-transform duration-300
  ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
></div> */}