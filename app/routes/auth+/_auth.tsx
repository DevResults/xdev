export default function Auth() {
  return (
    <main className="flex h-screen flex-col items-center justify-center gap-24 pb-[10%]">
      <div className="max-w-2xl shrink rounded-lg border-neutral-300 bg-white p-8 sm:border">
        {<Outlet />}
      </div>
    </main>
  )
}
