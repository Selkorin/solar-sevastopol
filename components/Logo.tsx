import Image from "next/image";
import Link from "next/link";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`logo ${inverse ? "logo--inverse" : ""}`} href="/" aria-label="Свой Свет — на главную">
      <Image src="/brand/znak-cvetnoy.svg" alt="" width={40} height={40} priority />
      <span className="logo__type">
        <strong>СВОЙ СВЕТ</strong>
        <small>энергия вашего дома</small>
      </span>
    </Link>
  );
}
