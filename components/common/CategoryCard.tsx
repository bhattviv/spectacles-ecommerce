"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  id: number;
  name: string;
  image: string;
  count: number;
}

export function CategoryCard({ id, name, image, count }: CategoryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg cursor-pointer">
      {/* Background Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
        <h3 className="text-xl font-bold mb-1">{name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/80">{count} items</span>
          <ArrowRight
            size={20}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </div>
  );
}
