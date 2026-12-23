import React from 'react';
import { motion } from 'motion/react';
import { Layers, Search, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  search: string;
  onSearchChange: (val: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  search,
  onSearchChange,
  cartCount,
  onOpenCart,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <div className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white sm:h-9 sm:w-9 sm:rounded-xl">
            <Layers className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-zinc-900 sm:text-lg">
              DeskLab<span className="text-zinc-400">.store</span>
            </span>
          </div>
        </div>
        <div className="relative hidden max-w-md flex-1 sm:block">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Найти клавиатуру, наушники, лампу..."
            className="w-full rounded-xl border border-zinc-200 bg-zinc-100/80 py-2 pr-9 pl-10 text-sm text-zinc-900 placeholder-zinc-400 transition focus:border-zinc-900 focus:bg-white focus:outline-none"
          />
          {search && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenCart}
          className="flex shrink-0 items-center gap-2 rounded-xl bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Корзина</span>
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 20 }}
              className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[11px] font-bold text-zinc-900 sm:h-5 sm:w-5 sm:text-xs"
            >
              {cartCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </header>
  );
};

