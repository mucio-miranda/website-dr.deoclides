"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { YOUTUBE_URL } from "@/lib/constants";

// Shorts do canal do Dr. Deoclides — temas alinhados às campanhas de escoliose e coluna.
const videos = [
  { id: "2_t7w4Hx0tw", title: "Quais são os primeiros sinais da escoliose?" },
  { id: "0KpETMHyDfQ", title: "Diferença entre má postura e escoliose" },
  { id: "08-hoiBZgYw", title: "Escoliose pode piorar com o tempo?" },
  { id: "kms_oz1e7VI", title: "Mochila pesada causa escoliose?" },
  { id: "GayPL2HDcB0", title: "Dor de coluna que não passa?" },
  { id: "ZANDoW9IKrg", title: "Formigamento nas pernas pode indicar compressão nervosa?" },
];

function VideoCard({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="w-[70%] shrink-0 snap-start sm:w-auto">
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 size-full"
            aria-label={`Assistir: ${title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <span className="bg-gold/90 absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-transform group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="text-navy-deep ml-1 size-6" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <h3 className="text-ivory mt-3 font-sans text-sm leading-snug font-medium">
        {title}
      </h3>
    </div>
  );
}

export default function Videos() {
  return (
    <section id="videos" className="bg-surface scroll-mt-24 py-8 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-deep rounded-2xl px-6 py-10 sm:p-12 lg:p-16">
          <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <div className="max-w-2xl">
              <Eyebrow>Vídeos</Eyebrow>
              <h2 className="text-ivory font-poppins mt-6 text-[28px] leading-tight font-medium">
                Respostas rápidas do Dr. Deoclides sobre escoliose e dor na
                coluna
              </h2>
              <p className="text-ivory/70 mt-4 font-sans text-lg leading-relaxed">
                Vídeos curtos, em linguagem simples, para entender os sinais e
                saber quando procurar avaliação.
              </p>
            </div>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-gold/40 text-ivory hover:bg-gold/10 inline-flex shrink-0 items-center rounded-xl border px-6 py-4 font-sans text-base font-medium transition-colors"
            >
              Ver canal no YouTube
            </a>
          </div>

          <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-6 [&::-webkit-scrollbar]:hidden">
            {videos.map((video) => (
              <VideoCard key={video.id} {...video} />
            ))}
          </div>

          <p className="text-ivory/40 mt-8 text-center font-sans text-xs lg:text-left">
            Conteúdo informativo. Não substitui a consulta médica.
          </p>
        </div>
      </div>
    </section>
  );
}
