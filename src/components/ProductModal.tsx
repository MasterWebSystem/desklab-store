import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Plus, Star, X } from 'lucide-react';
import type { Product, ProductVariant } from '../types/product';

interface ProductModalProps {
  product: Product | null;
  initialVariant: ProductVariant | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialVariant,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(initialVariant);

  useEffect(() => {
    setSelectedVariant(initialVariant);
  }, [initialVariant]);

  useEffect(() => {
    if (product) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  if (!product || !selectedVariant) return null;

  const finalPrice = product.basePrice + selectedVariant.priceDelta;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-zinc-700 shadow-sm transition hover:bg-zinc-900 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid sm:grid-cols-2">
            <div className="aspect-[4/3] bg-zinc-100 sm:aspect-auto sm:h-full">
              <img
  src={selectedVariant.image || product.image}
  alt={product.title}
  className="h-full w-full object-cover"
/>

            </div>
            <div className="flex flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
                  <span className="flex items-center gap-1 font-semibold text-zinc-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {product.rating}
                  </span>
                  <span>•</span>
                  <span className={product.inStock ? 'text-emerald-600' : 'text-rose-500'}>
                    {product.inStock ? 'В наличии' : 'Под заказ'}
                  </span>
                </div>

                <h2 className="mb-2 text-xl font-bold text-zinc-900">{product.title}</h2>
                <p className="mb-4 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                  {product.description}
                </p>
                <div className="mb-4">
                  <span className="mb-2 block text-xs font-medium text-zinc-500">
                    Модификация: <b className="text-zinc-900">{selectedVariant.name}</b>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                          v.id === selectedVariant.id
                            ? 'border-zinc-900 bg-zinc-900 text-white'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/20"
                          style={{ backgroundColor: v.hex }}
                        />
                        {v.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-5 space-y-1.5 border-t border-zinc-100 pt-3">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between text-xs">
                      <span className="text-zinc-400">{key}</span>
                      <span className="font-medium text-zinc-800">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                <div>
                  <span className="block text-[11px] text-zinc-400">Итого</span>
                  <span className="text-xl font-bold text-zinc-900">
                    {finalPrice.toLocaleString('ru-RU')} ₽
                  </span>
                </div>

                <button
                  disabled={!product.inStock}
                  onClick={() => {
                    onAddToCart(product, selectedVariant);
                    onClose();
                  }}
                  className="flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 active:scale-95 disabled:bg-zinc-200 disabled:text-zinc-400"
                >
                  {product.inStock ? (
                    <>
                      <Plus className="h-4 w-4" />В корзину
                    </>
                  ) : (
                    <>
                      <Check className="h-4 w-4" />
                      Нет в наличии
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

