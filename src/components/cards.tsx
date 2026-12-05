import { FadeImage } from "@/components/FadeImage";
import { Reveal } from "@/components/Reveal";
import Link from "next/link";
import type { Category, Product, Project } from "@/lib/data";
import { ImagePlaceholder } from "./ui";
import { RatingStars } from "./RatingStars";
import { ImageCarousel } from "./ImageCarousel";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Reveal>
    <Link href={`/colecciones/${category.slug}`} className="group block">
      <div className="overflow-hidden">
        {category.cover ? (
          <div className="relative aspect-[4/5] bg-arena">
            <FadeImage
              src={category.cover.url}
              alt={category.cover.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <ImagePlaceholder
            label={category.name}
            ratio="aspect-[4/5]"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <h3 className="mt-4 font-heading text-xl group-hover:underline">{category.name}</h3>
    </Link>
    </Reveal>
  );
}

export function ProductCard({
  product,
  categoryName,
}: {
  product: Product;
  categoryName?: string;
}) {
  const image = product.images?.[0];
  const hasPrice = product.showPrice && product.price !== undefined;
  const longText = product.shortDescription.length > 90;
  return (
    <Reveal className="h-full">
    <div className="group flex h-full flex-col">
      <div className="overflow-hidden bg-white">
        {image ? (
          <ImageCarousel
            images={product.images ?? []}
            href={`/productos/${product.slug}`}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
            label={`Fotos de ${product.name}`}
          />
        ) : (
          <Link href={`/productos/${product.slug}`} className="block">
            <ImagePlaceholder
              label="Foto próximamente"
              ratio="aspect-square"
              tone="bg-white"
              className="transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
        )}
      </div>
      <Link href={`/productos/${product.slug}`} className="mt-4 block">
        <p className="min-h-4 text-xs uppercase tracking-[0.15em] text-madera-oscuro">{categoryName ?? ""}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[3.1rem] font-heading text-lg leading-snug group-hover:underline">
          {product.name}
        </h3>
        <p className="mt-1 min-h-5 text-sm text-carbon/70">{product.brand ?? ""}</p>
        {/* Descripción limitada a 3 líneas; la completa está en la ficha. */}
        <p className="mt-2 line-clamp-3 min-h-[4.3rem] text-sm leading-relaxed text-carbon/80">
          {product.shortDescription}
        </p>
        <span className="mt-1 block h-5 text-xs font-medium text-madera-oscuro underline-offset-2 group-hover:underline">
          {longText ? "Ver más" : ""}
        </span>
      </Link>
      {/* Precio a la izquierda y valoración a la derecha, siempre en la misma línea inferior. */}
      <div className="mt-auto flex items-start justify-between gap-3 pt-4">
        <p className="flex h-8 items-center text-sm font-medium">
          {hasPrice
            ? new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(
                product.price as number,
              )
            : null}
        </p>
        <RatingStars
          productId={product.id}
          name={product.name}
          avg={product.ratingAvg}
          count={product.ratingCount}
        />
      </div>
    </div>
    </Reveal>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Reveal>
    <Link href={`/proyectos/${project.slug}`} className="group block">
      <div className="overflow-hidden">
        {project.cover ? (
          <div className="relative aspect-[4/3] bg-arena">
            <FadeImage
              src={project.cover.url}
              alt={project.cover.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <ImagePlaceholder
            label="Foto próximamente"
            ratio="aspect-[4/3]"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.15em] text-madera-oscuro">
        {project.category}
      </p>
      <h3 className="mt-1 font-heading text-xl group-hover:underline">{project.title}</h3>
    </Link>
    </Reveal>
  );
}
