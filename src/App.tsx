import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { products } from './data/products';
import type { CartEntry, Product, ProductCategory, ProductVariant } from './types/product';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartSidebar } from './components/CartSidebar';

const categories: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'Все девайсы' },
  { id: 'keyboards', label: 'Клавиатуры' },
  { id: 'audio', label: 'Аудио' },
  { id: 'lighting', label: 'Свет' },
  { id: 'accessories', label: 'Аксессуары' },
];

type SortOption = 'popular' | 'price_asc' | 'price_desc';

export function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const [cart, setCart] = useState<CartEntry[]>(() => {
    const saved = localStorage.getItem('desklab_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [quickView, setQuickView] = useState<{
    product: Product | null;
    variant: ProductVariant | null;
  }>({ product: null, variant: null });

  useEffect(() => {
    localStorage.setItem('desklab_cart', JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        if (category !== 'all' && item.category !== category) return false;
        if (onlyInStock && !item.inStock) return false;
        if (search.trim()) {
          const q = search.toLowerCase().trim();
          const inTitle = item.title.toLowerCase().includes(q);
          const inDesc = item.shortDesc.toLowerCase().includes(q);
          if (!inTitle && !inDesc) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.basePrice - b.basePrice;
        if (sortBy === 'price_desc') return b.basePrice - a.basePrice;
        return b.rating - a.rating;
      });
  }, [category, onlyInStock, search, sortBy]);

  const handleAddToCart = (product: Product, variant: ProductVariant) => {
    const key = `${product.id}_${variant.id}`;
    setCart((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) => (e.key === key ? { ...e, quantity: e.quantity + 1 } : e));
      }
      return [...prev, { key, product, variant, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.key === key ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((e) => e.key !== key));
  };

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Header
        search={search}
        onSearchChange={setSearch}
        cartCount={totalItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-10">
        <section className="mb-8 rounded-2xl bg-zinc-900 p-6 text-white sm:mb-10 sm:rounded-3xl sm:p-10">
          <span className="mb-2 inline-block rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-zinc-300">
            Промокод DESK15 — скидка 15% на первый заказ
          </span>
          <h1 className="max-w-2xl text-2xl font-extrabold tracking-tight sm:text-4xl">
            Эргономичные девайсы для продуктивного рабочего места
          </h1>
        </section>

        <div className="relative mb-4 sm:hidden">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск по каталогу..."
            className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pr-4 pl-10 text-base text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />
        </div>

        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 lg:flex-row lg:items-center">
          <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  category === cat.id
                    ? 'bg-zinc-900 text-white'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-700 sm:text-sm">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="h-4 w-4 rounded accent-zinc-900"
              />
              <span>Только в наличии</span>
            </label>

            <div className="flex items-center gap-1.5">
              <SlidersHorizontal className="h-4 w-4 text-zinc-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-800 focus:border-zinc-900 focus:outline-none sm:text-sm"
              >
                <option value="popular">По рейтингу</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white py-16 text-center text-sm text-zinc-500">
            По заданным фильтрам товаров не найдено
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onQuickView={(prod, variant) => setQuickView({ product: prod, variant })}
              />
            ))}
          </div>
        )}
      </main>

      <ProductModal
        product={quickView.product}
        initialVariant={quickView.variant}
        onClose={() => setQuickView({ product: null, variant: null })}
        onAddToCart={handleAddToCart}
      />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;

