import { brand } from "@/config/brand";
export function Logo({ inverse = false }: { inverse?: boolean }) {
  return <a href="#top" className={`logo ${inverse ? "inverse" : ""}`} aria-label={`${brand.name} home`}><span className="logo-mark">{brand.shortName}</span><span><strong>{brand.name}</strong><small>BUSINESS ERP</small></span></a>;
}
