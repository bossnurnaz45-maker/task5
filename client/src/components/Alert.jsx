const variants = {
  success: 'border-green-200 bg-green-50 text-green-800',
  danger: 'border-red-200 bg-red-50 text-red-800',
}

export default function Alert({ variant, children }) {
  return (
    <div className={`mb-4 rounded-md border px-4 py-2 text-sm ${variants[variant]}`}>
      {children}
    </div>
  )
}
