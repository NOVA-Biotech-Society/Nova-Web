import Image from "next/image";

type ProductVisualImage = {
  alt: string;
  src: string;
};

type ProductVisualProps = {
  className?: string;
  image?: ProductVisualImage | null;
  note: string;
  title: string;
};

export function ProductVisual({ className, image, note, title }: ProductVisualProps) {
  return (
    <div
      className={[
        "relative min-h-[24rem] overflow-hidden rounded-[2rem] border border-border/80 bg-[linear-gradient(145deg,#ffffff_0%,#e8f3f8_100%)] p-6 shadow-[0_28px_72px_-40px_rgba(16,24,32,0.45)]",
        className ?? "",
      ]
        .join(" ")
        .trim()}
    >
      {image ? (
        <Image
          alt={image.alt}
          className="h-full w-full object-contain"
          height={640}
          priority
          src={image.src}
          width={640}
        />
      ) : (
        <>
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-strong/30 blur-3xl" />
          <div className="absolute -bottom-24 left-6 h-52 w-52 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute inset-x-10 top-14 h-48 rounded-full border border-primary/12" />
          <div className="absolute left-12 top-24 h-56 w-28 rounded-full border-2 border-accent-strong/55" />
          <div className="absolute right-16 top-20 h-64 w-32 rounded-full border-2 border-primary/18" />
          <div className="absolute bottom-12 left-1/2 h-20 w-44 -translate-x-1/2 rounded-full border border-border/80 bg-white/55 shadow-inner" />

          <div className="relative z-10 flex min-h-[20rem] flex-col justify-between">
            <div className="flex justify-end">
              <span className="rounded-full border border-primary/14 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm">
                Prototype
              </span>
            </div>

            <div className="max-w-xs">
              <Image
                alt=""
                aria-hidden="true"
                className="h-20 w-20 object-contain opacity-90"
                height={160}
                src="/images/logo/nova-logo-noir-transparent.png"
                width={160}
              />
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{title}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{note}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
