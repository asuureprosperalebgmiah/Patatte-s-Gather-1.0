import useCart from '../app/useCart'
import gatherLogo from '../assets/gatherlogo_menupage.avif'
import MenuContent from '../components/order/MenuContent'
import MenuHeroBanner from '../components/order/MenuHeroBanner'
import StickyHeader from '../components/order/StickyHeader'
import {
  eventInfo,
  menuCategories,
  menuItems,
  vendorName,
} from '../data/menu'

function MenuPage() {
  const { addItem, cartItems, itemCount, totalPrice, updateQuantity } =
    useCart()

  return (
    <main className="min-h-screen bg-gray-100 pt-[112px] sm:pt-[120px]">
      <StickyHeader
        brandName={
          <div className="flex items-center gap-2 normal-case tracking-normal leading-none">
            <img
              src={gatherLogo}
              alt="Gather"
              className="h-9 w-9 rounded-[11px] border-2 border-[#ef0000] p-1"
            />
            <div className="flex items-center gap-5">
              <span className="text-[1.82rem] font-bold tracking-[-0.04em] text-[#ef0000] sm:text-[2.06rem]">
                Gather
              </span>
              <span className="self-center text-base font-normal text-slate-500 sm:text-[1.02rem]">
                by Patatte
              </span>
            </div>
          </div>
        }
        eventTitle={eventInfo.title}
        subtitle={
          <div className="flex items-center gap-2 text-[0.95rem] text-slate-500">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 shrink-0 text-slate-400"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>{vendorName}</span>
          </div>
        }
        trackOrderIconVariant="cart"
        containerClassName="max-w-[1280px]"
        layoutClassName="min-h-[82px] gap-5 py-2.5 sm:min-h-[90px] sm:py-3"
        titleClassName="mt-1 text-[1.78rem] font-medium tracking-tight text-slate-900 sm:text-[1.95rem] sm:leading-tight"
        subtitleClassName="mt-1"
        buttonClassName="self-center"
      />

      <MenuHeroBanner
        title="Menu"
        helperText="Choose from our delicious menu below"
      />

      <MenuContent
        categories={menuCategories}
        items={menuItems}
        cartItems={cartItems}
        itemCount={itemCount}
        totalPrice={totalPrice}
        onAddToCart={addItem}
        onUpdateQuantity={updateQuantity}
      />
    </main>
  )
}

export default MenuPage
