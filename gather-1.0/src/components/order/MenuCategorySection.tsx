import { useId, useState } from 'react'
import type { MenuCategory, MenuItem } from '../../types/menu'
import MenuItemCard from './MenuItemCard'

type MenuCategorySectionProps = {
  category: MenuCategory
  items: MenuItem[]
  onAddToCart: (item: MenuItem) => void
  onUpdateQuantity: (itemId: string, quantity: number) => void
  getItemQuantity: (itemId: string) => number
  defaultExpanded?: boolean
}

function MenuCategorySection({
  category,
  items,
  onAddToCart,
  onUpdateQuantity,
  getItemQuantity,
  defaultExpanded = false,
}: MenuCategorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)
  const contentId = useId()

  return (
    <section className="overflow-hidden rounded-[16px] bg-white ring-1 ring-gray-200/80">
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        onClick={() => setIsExpanded((currentValue) => !currentValue)}
        className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition hover:bg-gray-50 sm:px-7 sm:py-5"
      >
        <div className="min-w-0">
          <h3 className="text-[1.02rem] font-semibold text-gray-900 sm:text-[1.12rem]">
            {category.name}{' '}
            <span className="ml-2 text-[0.98em] font-medium text-gray-500">
              ({items.length})
            </span>
          </h3>
        </div>

        <svg
          className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isExpanded ? (
        <div
          id={contentId}
          className="border-t border-gray-200/80"
        >
          {items.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {items.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAddToCart={onAddToCart}
                  onUpdateQuantity={onUpdateQuantity}
                  quantity={getItemQuantity(item.id)}
                />
              ))}
            </div>
          ) : (
            <div className="m-4 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-sm text-gray-600 sm:m-5">
              No menu items are available in this category yet.
            </div>
          )}
        </div>
      ) : null}
    </section>
  )
}

export default MenuCategorySection
