export default function Menu({ items, mobile, onItemClick }) {
  if (mobile) {
    return (
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onItemClick}
            className="px-4 py-3 rounded-xl text-stone-700 font-medium hover:bg-amber-50 hover:text-amber-800 transition-all duration-200 text-sm"
          >
            {item.label}
          </a>
        ))}
      </nav>
    );
  }

  return (
    <nav className="flex items-center gap-1">
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="
            group relative
            px-4 py-2
            rounded-xl
            text-stone-600
            font-medium
            text-sm
            hover:text-amber-800
            hover:bg-amber-50/60
            transition-all
            duration-300
          "
        >
          {item.label}
          {/* Hover dot indicator */}
          <span
            className="
              absolute bottom-0.5 left-1/2 -translate-x-1/2
              w-1 h-1
              rounded-full
              bg-amber-700
              scale-0
              group-hover:scale-100
              transition-transform
              duration-300
            "
          ></span>
        </a>
      ))}
    </nav>
  );
}