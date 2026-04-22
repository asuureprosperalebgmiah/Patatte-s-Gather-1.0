type MenuHeroBannerProps = {
  title: string
  helperText: string
}

function MenuHeroBanner({ title, helperText }: MenuHeroBannerProps) {
  return (
    <section className="bg-[#ef0000]">
      <div className="flex min-h-[136px] items-center sm:min-h-[142px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 pt-2 sm:pt-3">
            <h2 className="text-[1.72rem] font-semibold tracking-tight text-white sm:text-[1.92rem]">
              {title}
            </h2>
            <p className="text-[0.98rem] leading-6 text-red-50">
              {helperText}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MenuHeroBanner
