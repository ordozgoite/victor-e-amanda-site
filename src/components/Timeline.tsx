import Image from "next/image";
import { memories } from "@/data/memories";

export default function Timeline() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-pink-600 text-center mb-12">
          Nossa Jornada 💖
        </h2>

        <div className="relative border-l-2 border-pink-200">
          {memories.map((memory, index) => (
            <div key={index} className="mb-10 ml-6 relative">
              <div className="absolute -left-3 w-6 h-6 bg-pink-500 rounded-full border-2 border-white"></div>

              <time className="block text-sm text-gray-500 mb-1">
                {memory.date}
              </time>
              <h3 className="text-xl font-semibold text-pink-700">
                {memory.title}
              </h3>
              <p className="text-gray-600 mb-2">{memory.description}</p>

              {memory.image && (
                <div className="relative w-full max-w-md mt-2">
                  <Image
                    src={memory.image}
                    alt={memory.title}
                    width={600}
                    height={400}
                    className="rounded-lg shadow-md object-cover"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}