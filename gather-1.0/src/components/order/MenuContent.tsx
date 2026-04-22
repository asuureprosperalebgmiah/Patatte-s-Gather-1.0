import CartSummary from './CartSummary'
import MenuCategorySection from './MenuCategorySection'
import type { CartItem, MenuCategory, MenuItem } from '../../types/menu'

type MenuContentProps = {
  categories: MenuCategory[]
  items: MenuItem[]
  cartItems: CartItem[]
  itemCount: number
  totalPrice: number
  onAddToCart: (item: MenuItem) => void
  onUpdateQuantity: (itemId: string, quantity: number) => void
}

function MenuContent({
  categories,
  items,
  cartItems,
  itemCount,
  totalPrice,
  onAddToCart,
  onUpdateQuantity,
}: MenuContentProps) {
  const hasCartItems = itemCount > 0
  const getItemQuantity = (itemId: string) =>
    cartItems.find((cartItem) => cartItem.item.id === itemId)?.quantity ?? 0

  return (
    <section>
      <div
        className={`mx-auto w-full max-w-[1280px] px-4 pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8 ${
          hasCartItems
            ? 'grid gap-6 lg:grid-cols-[minmax(0,1.9fr)_340px] lg:gap-7'
            : 'block'
        }`}
      >
        <div className="space-y-4 sm:space-y-5">
          {categories.length > 0 ? (
            categories.map((category, index) => {
              const itemsForCategory = items.filter(
                (item) => item.categoryId === category.id,
              )

              return (
                <MenuCategorySection
                  key={category.id}
                  category={category}
                  items={itemsForCategory}
                  onAddToCart={onAddToCart}
                  onUpdateQuantity={onUpdateQuantity}
                  getItemQuantity={getItemQuantity}
                  defaultExpanded={index === 0}
                />
              )
            })
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-sm text-gray-600">
              No menu categories are available yet.
            </div>
          )}

          {categories.length > 0 && items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-sm text-gray-600">
              Menu categories exist, but no items have been added yet.
            </div>
          ) : null}
        </div>

        {hasCartItems ? (
          <CartSummary
            cartItems={cartItems}
            itemCount={itemCount}
            totalPrice={totalPrice}
          />
        ) : null}
      </div>
    </section>
  )
}

export default MenuContent
