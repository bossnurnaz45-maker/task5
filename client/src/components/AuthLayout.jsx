export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col p-6 md:p-12">
      <div className="mx-auto my-auto w-full max-w-[360px]">
        {children}
      </div>
    </div>
  )
}
