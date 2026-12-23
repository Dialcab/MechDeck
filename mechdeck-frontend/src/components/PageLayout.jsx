function PageLayout({ title, children }) {
  return (
    <main className="flex w-full flex-col items-center gap-4 p-8 text-center">
      <h1 className="m-0 text-2xl leading-tight">{title}</h1>
      {children}
    </main>
  )
}

export default PageLayout
