import type { MenuItem } from '../../types/menu'

type MenuItemCardProps = {
  item: MenuItem
  onAddToCart: (item: MenuItem) => void
  onUpdateQuantity: (itemId: string, quantity: number) => void
  quantity: number
}

function MenuItemCard({
  item,
  onAddToCart,
  onUpdateQuantity,
  quantity,
}: MenuItemCardProps) {
  return (
    <article className="bg-white px-5 py-4 sm:px-6 sm:py-5">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="h-24 w-full rounded-xl object-cover sm:h-24 sm:w-24 sm:shrink-0"
        />

        <div className="flex min-w-0 flex-1 items-start justify-between gap-3 sm:gap-5">
          <div className="min-w-0 flex-[1.15]">
            <h4 className="text-lg font-medium text-gray-950">
              {item.name}
            </h4>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-gray-500">
              {item.description}
            </p>
            <p className="mt-2 text-[1.02rem] font-semibold text-[#ef0000]">
              ₵{item.price.toFixed(0)}
            </p>
          </div>

          <div className="flex shrink-0 self-center pr-1 sm:self-start sm:pr-0">
            {quantity > 0 ? (
              <div className="inline-flex h-10 items-center rounded-xl bg-gray-100 p-1">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                  aria-label={`Decrease quantity for ${item.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50 text-base font-medium text-gray-700 transition hover:bg-white"
                >
                  -
                </button>
                <span
                  className="min-w-8 px-2 text-center text-sm font-medium text-gray-900"
                  aria-live="polite"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                  aria-label={`Increase quantity for ${item.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50 text-base font-medium text-gray-700 transition hover:bg-white"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAddToCart(item)}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#ef0000] px-5 text-base font-medium text-white transition hover:bg-red-700"
              >
                + Add
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default MenuItemCard
