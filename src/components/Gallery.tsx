import Image from "next/image";

export default function Gallery() {
  const images = [
    { src: "/nature1.jpg", title: "Mountain View" },
    { src: "/nature2.jpg", title: "Forest Path" },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 p-6">
      {images.map((img, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow hover:shadow-lg transition"
        >
          <Image
            src={img.src}
            alt={img.title}
            width={500}
            height={300}
            className="rounded-t-xl object-cover"
          />

          <div className="p-3">
            <p className="font-medium">{img.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}