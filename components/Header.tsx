import Image from "next/image";

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-4 pt-3 md:px-6 md:pt-5">
      <span className="text-[30px] font-normal tracking-[-0.04em] text-[var(--color-cream)]">promakss</span>
      <div aria-label="Логотип promakss" className="relative flex h-20 w-24 items-center justify-center">
        <Image src="/icons/logo-mark.png" alt="Логотип promakss" width={86} height={86} priority className="object-contain" />
      </div>
    </header>
  );
}
