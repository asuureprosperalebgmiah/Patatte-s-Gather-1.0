import type { ReactNode } from 'react'
import DevNavigation from './DevNavigation'

type PageLayoutProps = {
  title: string
  description: string
  children?: ReactNode
}

function PageLayout({ title, description, children }: PageLayoutProps) {
  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <p className="text-sm font-medium uppercase tracking-wide text-red-600">
            gather-1.0
          </p>
          <h1 className="mt-3 text-3xl font-bold text-gray-900">{title}</h1>
          <p className="mt-2 text-base text-gray-600">{description}</p>
          <div className="mt-6">
            <DevNavigation />
          </div>
        </header>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          {children}
        </section>
      </div>
    </main>
  )
}

export default PageLayout
