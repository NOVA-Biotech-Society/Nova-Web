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
        "relative min-h-[24rem] overflow-hidden rounded-lg border border-border/80 bg-[linear-gradient(145deg,#ffffff_0%,#eef6f9_100%)] p-6 shadow-[0_28px_72px_-44px_rgba(16,24,32,0.45)]",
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
          <div className="product-visual-frame absolute inset-6 rounded-lg border border-primary/10" />
          <div className="product-visual-core absolute left-1/2 top-14 h-64 w-[7.5rem] -translate-x-1/2 rounded-[2rem] border-2 border-primary/18 bg-white/42" />
          <div className="product-visual-side product-visual-side-left absolute left-[calc(50%-5.5rem)] top-24 h-56 w-16 rounded-[1.5rem] border-2 border-accent-strong/45 bg-white/52" />
          <div className="product-visual-side product-visual-side-right absolute right-[calc(50%-5.5rem)] top-24 h-56 w-16 rounded-[1.5rem] border-2 border-accent-strong/45 bg-white/52" />
          <div className="product-visual-base absolute bottom-16 left-1/2 h-16 w-64 -translate-x-1/2 rounded-lg border border-border/80 bg-white/70 shadow-inner" />
          <div className="product-visual-center absolute left-1/2 top-[11.5rem] h-20 w-28 -translate-x-1/2 rounded-lg border border-primary/18 bg-surface/80 shadow-sm" />
          <div className="product-visual-axis absolute left-1/2 top-[8.5rem] h-[14rem] w-px -translate-x-1/2 bg-primary/18" />

          <div className="relative z-10 flex min-h-[20rem] flex-col justify-between">
            <div className="flex justify-end">
              <span className="rounded-full border border-primary/14 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm">
                Prototype en développement
              </span>
            </div>

            <div className="max-w-xs">
              <Image
                alt="Nova"
                className="h-20 w-20 object-contain opacity-90"
                height={160}
                unoptimized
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
