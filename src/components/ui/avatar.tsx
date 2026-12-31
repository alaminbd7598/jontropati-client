/** Falls back to initials when there is no photo. */
export function UserAvatar({ name, image, size = 40 }: { name: string; image?: string | null; size?: number }) {
  const initials = name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return (
    <span
      className="relative inline-grid shrink-0 place-items-center overflow-hidden rounded bg-navy font-head font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {initials}
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute inset-0 size-full object-cover" referrerPolicy="no-referrer" />
      )}
    </span>
  );
}
