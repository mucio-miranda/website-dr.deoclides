"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WHATSAPP_URL, whatsappUrl } from "@/lib/constants";

/**
 * Botão flutuante do WhatsApp em todas as páginas.
 * A mensagem pronta diz de qual página o paciente veio (e a campanha, quando
 * houver utm_campaign na URL), para a equipe saber o assunto e a origem.
 * O clique é contado como conversão pelo Analytics.tsx (links wa.me).
 */
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [href, setHref] = useState(WHATSAPP_URL);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const campaign = params.get("utm_campaign");
    const title = document.title.split("·")[0].split("|")[0].trim();
    const onArticle = Boolean(pathname?.startsWith("/blog/") && title);
    const message = onArticle
      ? `Olá! Li o artigo "${title}" no site e gostaria de falar com a equipe do Dr. Deoclides.`
      : "Olá! Vim pelo site e gostaria de falar com a equipe do Dr. Deoclides.";
    setHref(whatsappUrl(campaign ? `${message} (ref: ${campaign})` : message));
  }, [pathname]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale com a nossa equipe pelo WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pr-5 pl-3 font-sans text-sm font-semibold text-white shadow-[0_10px_30px_-5px_rgba(0,0,0,0.35)] transition-transform hover:scale-[1.03] sm:right-6 sm:bottom-6 sm:text-base"
    >
      <span className="relative flex size-9 items-center justify-center rounded-full bg-white/15">
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-white/30 [animation-duration:2.5s]"
        />
        <Image
          src="/zap.svg"
          alt=""
          width={22}
          height={22}
          className="relative size-[22px] brightness-0 invert"
        />
      </span>
      Fale com a nossa equipe
    </a>
  );
}
