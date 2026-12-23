import React, { useState } from 'react';
import { Eye, Plus, Star } from 'lucide-react';
import type { Product, ProductVariant } from '../types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onQuickView: (product: Product, selectedVariant: ProductVariant) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);

  const currentPrice = product.basePrice + selectedVariant.priceDelta;
  
  const activeImage = selectedVariant.image || product.image;


  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-transform transition-shadow duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/60">
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
        <img
  src={activeImage}
  alt={`${product.title} — ${selectedVariant.name}`}
  loading="lazy"
  className="h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-105"
/>


          {product.badge && (
            <span className="absolute top-3 left-3 rounded-lg bg-zinc-900/90 px-2.5 py-1 text-[11px] font-semibold text-white">
              {product.badge}
            </span>
          )}

          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/75">
              <span className="rounded-lg border border-zinc-300 bg-white px-3 py-1 text-xs font-semibold text-zinc-700">
                Нет в наличии
              </span>
            </div>
          )}

          <button
            onClick={() => onQuickView(product, selectedVariant)}
            className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-zinc-800 opacity-100 shadow-md transition hover:bg-zinc-900 hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
            title="Быстрый просмотр"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4 sm:p-5">
          <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-500">
            <span>{selectedVariant.name}</span>
            <span className="flex items-center gap-1 font-medium text-zinc-700">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {product.rating}
            </span>
          </div>

          <h3
            onClick={() => onQuickView(product, selectedVariant)}
            className="mb-1.5 cursor-pointer text-base font-bold text-zinc-900 transition-colors hover:text-zinc-600 sm:text-lg"
          >
            {product.title}
          </h3>

          <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-zinc-500 sm:text-sm">
            {product.shortDesc}
          </p>
          <div className="flex items-center gap-2">
            {product.variants.map((variant) => {
              const isSelected = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariant(variant)}
                  title={variant.name}
                  className={`h-5 w-5 rounded-full border transition-transform ${
                    isSelected
                      ? 'scale-110 ring-2 ring-zinc-900 ring-offset-2'
                      : 'border-zinc-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: variant.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-zinc-100 px-4 py-3.5 sm:px-5 sm:py-4">
        <div>
          <span className="block text-[11px] text-zinc-400">Цена</span>
          <span className="text-lg font-bold text-zinc-900 sm:text-xl">
            {currentPrice.toLocaleString('ru-RU')} ₽
          </span>
        </div>

        <button
          disabled={!product.inStock}
          onClick={() => onAddToCart(product, selectedVariant)}
          className="flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 active:scale-95 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <Plus className="h-4 w-4" />
          <span>В корзину</span>
        </button>
      </div>
    </article>
  );
};

