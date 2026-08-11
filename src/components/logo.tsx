import { brand } from "@/config/brand";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  if (inverse) {
    return (
      <a href="#top" className="logo footer-logo" aria-label={`${brand.name} home`}>
        <span className="footer-wordmark">ACCUREST</span>
      </a>
    );
  }

  return (
    <a href="#top" className="logo header-logo" aria-label={`${brand.name} home`}>
      <span className="logo-image">
        <img
          src="/accurest-logo.jpeg"
          width={640}
          height={240}
          alt="Accurest Business Management Software"
        />
      </span>
    </a>
  );
}
