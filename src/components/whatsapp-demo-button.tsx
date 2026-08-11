import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppDemoButton({ children = "Book a Free Demo", variant = "primary", icon = false, className = "" }: { children?: React.ReactNode; variant?: "primary"|"secondary"|"ghost"; icon?: boolean; className?: string }) {
  return <a className={`button ${variant} ${className}`} href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="Book an Accurest Business Management Software demo on WhatsApp">{icon&&<MessageCircle size={17}/>}<span>{children}</span><ArrowRight size={16}/></a>;
}
