// Text that rolls up to a copy of itself when its `.btn` (or `.roll-host`) is hovered.
export default function Roll({ children }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <span className="roll-a block">{children}</span>
      <span aria-hidden="true" className="roll-b absolute inset-0 block">
        {children}
      </span>
    </span>
  )
}
