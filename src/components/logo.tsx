import Image from "next/image";
import { brand } from "@/config/brand";
export function Logo({ inverse = false }: { inverse?: boolean }) {
  return <a href="#top" className={`logo ${inverse ? "inverse" : ""}`} aria-label={`${brand.name} home`}><span className="logo-image"><Image src="/accurest-logo.jpeg" width={640} height={240} alt="Accurest Business Management Software" priority/></span><small>BUSINESS MANAGEMENT SOFTWARE</small></a>;
}
