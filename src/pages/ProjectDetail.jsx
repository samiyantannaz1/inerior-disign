import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { project } from "../data/project";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // پیدا کردن پروژه بر اساس id
  const proje = project.find((p) => p.id === Number(id));

  const [currentIndex, setCurrentIndex] = useState(null);

  if (!proje) return <p className="text-center mt-20">Project not found</p>;

  // توابع اسلاید بعد و قبل
  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === proje.gallery.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? proje.gallery.length - 1 : prev - 1
    );
  };

  return (
    <section className="container mx-auto px-6 py-12 text-center">
      {/* عنوان پروژه */}
      <h1 className="text-4xl font-bold mb-6 mt-[100px]">{proje.title}</h1>

      {/* توضیحات پروژه */}
      <p className="text-gray-600 mb-8">{proje.description}</p>

      {/* گالری تصاویر */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {proje.gallery.map((item, index) => (
          <img
            key={item.id}
            src={item.src}
            loading="lazy"
            className="rounded shadow object-cover h-64 w-full cursor-pointer hover:scale-105 transition"
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      {/* دکمه بازگشت */}
      <button
        onClick={() => navigate("/project")}
        className="text-gray-600 hover:underline mt-10"
      >
        ← Back to projects
      </button>

      {/* Modal */}
      {currentIndex !== null && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setCurrentIndex(null)}
        >
          {/* بستن Modal */}
          <button
            className="absolute top-6 right-6 text-white text-3xl"
            onClick={() => setCurrentIndex(null)}
          >
            ✕
          </button>

          {/* دکمه قبلی */}
          <button
            className="absolute left-6 text-white text-4xl"
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
          >
            ‹
          </button>

          {/* تصویر فعال */}
          <img
            src={proje.gallery[currentIndex].src}
            alt={`Slide ${currentIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90%] max-h-[90%] rounded shadow-lg animate-modalZoom"
          />

          {/* دکمه بعدی */}
          <button
            className="absolute right-6 text-white text-4xl"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
          >
            ›
          </button>

          {/* شماره اسلاید */}
          <div className="absolute bottom-6 text-white text-sm">
            {currentIndex + 1} / {proje.gallery.length}
          </div>
        </div>
      )}

      {/* انیمیشن Modal */}
      <style>
        {`
          @keyframes modalZoom {
            0% { transform: scale(0.85); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
          .animate-modalZoom {
            animation: modalZoom 0.3s ease-out;
          }
        `}
      </style>
    </section>
  );
}
