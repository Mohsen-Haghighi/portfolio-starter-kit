import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <section className="w-full">
      <h1 className="text-4xl font-bold mb-12 text-white text-center">
        AI Services
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {services.map((service) => (
          <div
            key={service.slug}
            className="rounded-3xl bg-[#0f0f0f] border border-neutral-800 p-8 shadow-lg hover:shadow-2xl transition-all"
          >
            {/* IMAGE */}
            <div className="w-full h-44 relative mb-6 rounded-xl overflow-hidden flex justify-center items-center">
              <Image
                src={service.image}
                alt={service.title}
                width={120}
                height={120}
                className="object-contain"
              />
            </div>

            {/* TITLE */}
            <h2 className="text-2xl font-semibold text-white leading-snug mb-3">
              {service.title}
            </h2>

            {/* SHORT DESCRIPTION */}
            <p className="text-neutral-400 leading-relaxed mb-6">
              {service.short}
            </p>

            {/* READ MORE */}
            <Link
              href={`/services/${service.slug}`}
              className="text-blue-400 text-sm font-medium hover:underline"
            >
              → Read more
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
