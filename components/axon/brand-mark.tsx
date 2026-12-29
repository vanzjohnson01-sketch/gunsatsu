type BrandMarkProps = {
  className?: string
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <img
      src="/logo-icon.png"
      alt="Gunsatsu Studio logo"
      width={36}
      height={36}
      className={className}
    />
  )
}
