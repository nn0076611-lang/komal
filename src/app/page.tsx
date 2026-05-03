import Gallery from "@/components/Gallery";

export default function Home() {
  return (
    <div>
      <section className="text-center p-10">
        <h1 className="text-4xl font-bold text-green-600">
          NatureLensX 🌿
        </h1>
        <p className="mt-2 text-gray-600">
          Capturing the beauty of nature through the lens.
        </p>
      </section>

      <Gallery />
    </div>
  );
}