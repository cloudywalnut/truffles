import { greetings, whatsappLink } from "@/content/site";

export function WhatsAppLink({ children }: { children: string }) {
  return (
    <a className="button" href={whatsappLink(greetings.brief)} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
