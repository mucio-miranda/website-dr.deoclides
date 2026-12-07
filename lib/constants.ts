export const WHATSAPP_NUMBER = "5581984815063";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá! Gostaria de agendar uma consulta com o Dr. Deoclides.";

/** Monta o link do WhatsApp com uma mensagem pronta. */
export function whatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = whatsappUrl();
export const INSTAGRAM_URL = "https://www.instagram.com/drdeoclides/";
export const YOUTUBE_URL =
  "https://www.youtube.com/channel/UCBRGfYOmo7-K9SE1-di3jyg";

/** Planos atendidos — confirmados pelo Dr. Deoclides em 07/12/2026. */
export const CONVENIOS = [
  "Assefaz Saúde",
  "BC Saúde",
  "CAMPE",
  "Camed Saúde",
  "Capesaúde",
  "Compesa Saúde",
  "Fachesf",
  "Fisco Saúde",
  "Mediservice",
  "Postal Saúde",
  "Saúde Caixa",
  "Saúde Petrobras",
  "Unafisco Saúde",
] as const;
