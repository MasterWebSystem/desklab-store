import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { z } from 'zod';
import { CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import type { CartEntry } from '../types/product';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

const checkoutSchema = z.object({
  name: z.string().min(2, 'Укажите ваше имя'),
  phone: z.string().min(6, 'Введите корректный телефон или Telegram'),
  address: z.string().min(5, 'Укажите город и адрес доставки'),
});

export const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [orderDone, setOrderDone] = useState(false);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const subtotal = items.reduce(
    (sum, entry) => sum + (entry.product.basePrice + entry.variant.priceDelta) * entry.quantity,
    0
  );
  const discount = appliedPromo === 'DESK15' ? Math.round(subtotal * 0.15) : 0;
  const total = subtotal - discount;

  const handleApplyPromo = () => {
    setPromoError('');
    if (promoInput.trim().toUpperCase() === 'DESK15') {
      setAppliedPromo('DESK15');
      setPromoInput('');
    } else {
      setPromoError('Промокод не найден (попробуйте DESK15)');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    const res = checkoutSchema.safeParse({ name, phone, address });
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => {
        if (i.path[0]) errs[String(i.path[0])] = i.message;
      });
      setFormErrors(errs);
      return;
    }

    setOrderDone(true);
    onClear();
    setAppliedPromo(null);
    setName('');
    setPhone('');
    setAddress('');
  };

  const handleClose = () => {
    setOrderDone(false);
    onClose();
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex justify-end overflow-hidden bg-black/60"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col overflow-x-hidden bg-white p-4 shadow-2xl will-change-transform sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-zinc-900" />
                <h2 className="text-lg font-bold text-zinc-900">Ваш заказ</h2>
              </div>
              <button
                onClick={handleClose}
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {orderDone ? (
              <div className="my-auto flex flex-col items-center text-center">
                <CheckCircle2 className="mb-3 h-14 w-14 text-emerald-500" />
                <h3 className="mb-1.5 text-xl font-bold text-zinc-900">Заказ успешно оформлен!</h3>
                <p className="mb-6 text-sm text-zinc-500">
                  Менеджер DeskLab свяжется с вами в ближайшее время для подтверждения доставки.
                </p>
                <button
                  onClick={handleClose}
                  className="rounded-xl bg-zinc-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  Продолжить покупки
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="my-auto text-center text-zinc-400">
                <p className="mb-1 text-base font-semibold text-zinc-700">В корзине пусто</p>
                <p className="text-sm">Добавьте девайсы из каталога, чтобы оформить заказ.</p>
              </div>
            ) : (
              <div className="flex flex-1 flex-col justify-between overflow-x-hidden overflow-y-auto pt-4">
                <div className="space-y-3">
                  {items.map((entry) => {
                    const unitPrice = entry.product.basePrice + entry.variant.priceDelta;
                    return (
                      <div
                        key={entry.key}
                        className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-zinc-900">
                            {entry.product.title}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {entry.variant.name} • {unitPrice.toLocaleString('ru-RU')} ₽
                          </p>

                          <div className="mt-2 flex items-center gap-2">
                            <button
                              onClick={() => onUpdateQty(entry.key, -1)}
                              className="flex h-6 w-6 items-center justify-center rounded-md border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-bold text-zinc-900">
                              {entry.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQty(entry.key, 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-md border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => onRemove(entry.key)}
                          className="shrink-0 text-zinc-400 transition hover:text-rose-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}

                  <div className="rounded-xl border border-zinc-200 p-3">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Промокод DESK15"
                          className="w-full rounded-lg border border-zinc-200 py-1.5 pr-2 pl-8 text-base uppercase focus:border-zinc-900 focus:outline-none sm:text-xs"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800"
                      >
                        Применить
                      </button>
                    </div>
                    {promoError && <p className="mt-1 text-[11px] text-rose-500">{promoError}</p>}
                    {appliedPromo && (
                      <p className="mt-1 text-[11px] font-medium text-emerald-600">
                        Промокод {appliedPromo} активирован (-15%)
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl bg-zinc-100 p-3.5 text-sm">
                    <div className="flex justify-between text-zinc-500">
                      <span>Товары:</span>
                      <span>{subtotal.toLocaleString('ru-RU')} ₽</span>
                    </div>
                    {discount > 0 && (
                      <div className="mt-1 flex justify-between text-emerald-600">
                        <span>Скидка 15%:</span>
                        <span>-{discount.toLocaleString('ru-RU')} ₽</span>
                      </div>
                    )}
                    <div className="mt-2.5 flex justify-between border-t border-zinc-200 pt-2 text-base font-bold text-zinc-900">
                      <span>К оплате:</span>
                      <span>{total.toLocaleString('ru-RU')} ₽</span>
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleCheckout}
                  className="mt-5 space-y-3 border-t border-zinc-200 pt-4"
                >
                  <div>
                    <input
                      type="text"
                      placeholder="Имя и фамилия *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-base focus:border-zinc-900 focus:outline-none sm:text-sm"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-xs text-rose-500">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Телефон или @telegram *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-base focus:border-zinc-900 focus:outline-none sm:text-sm"
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-xs text-rose-500">{formErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Город и адрес доставки *"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-base focus:border-zinc-900 focus:outline-none sm:text-sm"
                    />
                    {formErrors.address && (
                      <p className="mt-1 text-xs text-rose-500">{formErrors.address}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-zinc-900 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 active:scale-95"
                  >
                    Оформить заказ • {total.toLocaleString('ru-RU')} ₽
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

