import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";

export default function ServiceList() {
  return (
    <>
      {services.map((service) => (
        <div
          key={service.slug}
          className="rounded-2xl bg-zinc-900 p-6 flex flex-col items-start shadow-xl transition hover:scale-[1.02]"
        >
          <Image
            src={service.image}
            alt={service.title}
            width={80}
            height={80}
            className="mx-auto mb-6"
          />

          <h2 className="text-xl font-semibold mb-3">{service.title}</h2>
          <p className="text-zinc-400 mb-6">{service.short}</p>

          <Link
            href={`/services/${service.slug}`}
            className="text-blue-400 hover:text-blue-300 mt-auto"
          >
            → Read more
          </Link>
        </div>
      ))}
    </>
  );
}
