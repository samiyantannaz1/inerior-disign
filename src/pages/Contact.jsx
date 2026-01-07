import { TfiEmail } from "react-icons/tfi";
import { MdOutlineLocationOn } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
// import { project } from "../data/project"; // فرض بر اینه که data/project.js داری

export default function Contact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Message: "",
  });

  const sendMessageHandler = (e) => {
    e.preventDefault(); // اصلاح شد
      if (!formData.Name || !formData.Email || !formData.Message) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill all fields!",
      });
    } else {
      // می‌تونی داده‌ها رو اینجا ذخیره یا ارسال کنی
      console.log(formData);

      Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "Your message has been sent successfully.",
        showConfirmButton: false,
        timer: 2000,
      }).then(() => {
        // بعد از تایمر یا بستن alert، هدایت به صفحه پروژه‌ها
        navigate("/project");
      });
    }

  
  };

  return (
    <section className="container mx-auto px-6 py-20 max-w-6xl">
      {/* عنوان */}
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Contact Me</h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Interested in working together or have a question? Feel free to reach out.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
          <p className="text-gray-700 mb-4">
            I’m open to freelance projects, collaborations, and full-time opportunities.
          </p>

          <ul className="space-y-4 text-gray-700">
            <li className="flex items-center gap-3 text-gray-700">
              <TfiEmail className="text-xl text-gray-500" />: <span> yourname@email.com</span>
            </li>
            <li className="flex items-center gap-3 text-gray-700">
              <MdOutlineLocationOn className="text-gray-500" />: <span className="font-semibold">Remote / Worldwide</span>
            </li>
            <li className="flex items-center gap-3 text-gray-700">
              <CiLinkedin className="text-gray-500" />: 
              <span className="font-semibold">
                <a href="#" className="underline hover:text-black">linkedin.com/in/yourname</a>
              </span>
            </li>
          </ul>
        </div>

        {/* فرم تماس */}
        <form className="bg-white shadow-lg rounded-lg p-8 space-y-6" onSubmit={sendMessageHandler}>
          <div>
            <label className="block text-sm mb-2 text-gray-600">Name</label>
            <input
              type="text"
              value={formData.Name}
              placeholder="Your name"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
              onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-600">Email</label>
            <input
              type="email"
              value={formData.Email}
              placeholder="Your email"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
              onChange={(e) => setFormData({ ...formData, Email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-600">Message</label>
            <textarea
              rows="5"
              value={formData.Message}
              placeholder="Your message"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
              onChange={(e) => setFormData({ ...formData, Message: e.target.value })}
            ></textarea>
          </div>

          <button type="submit" className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
