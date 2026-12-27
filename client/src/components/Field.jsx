export default function Field({ id, label, icon, ...props }) {
  return (
    <div className="relative mb-4">
      <input
        id={id}
        placeholder=" "
        className="peer block w-full rounded-md border border-gray-300 px-3 pt-5 pb-2 pr-10 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-3 top-1.5 text-xs text-gray-500 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-xs"
      >
        {label}
      </label>
      <i className={`bi ${icon} absolute right-3 top-1/2 -translate-y-1/2 text-gray-400`} />
    </div>
  )
}
