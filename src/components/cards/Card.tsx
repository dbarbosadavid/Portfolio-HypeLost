import React, { useState } from "react";

interface CardProps {
    src?: string;   // ID do vídeo no YouTube (aceita também links e IDs com ?si=)
    title?: string;
}

// Separa o ID do vídeo dos parâmetros extras, aceitando vários formatos
function parseYouTube(src: string) {
    const [path, query = ""] = src.trim().split("?");
    const params = new URLSearchParams(query);
    const id = params.get("v") ?? path.split("/").filter(Boolean).pop() ?? "";

    params.delete("v");
    params.delete("si"); // parâmetro de rastreio do botão "Compartilhar"

    return { id, params };
}

const Card: React.FC<CardProps> = ({ src, title }) => {
    const [playing, setPlaying] = useState(false);
    const [thumbOk, setThumbOk] = useState(true);

    if (!src) return null;

    const { id, params } = parseYouTube(src);
    const thumbnail = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

    const playerParams = new URLSearchParams(params);
    if (playing) playerParams.set("autoplay", "1");
    const query = playerParams.toString();
    const playerUrl = `https://www.youtube.com/embed/${id}${query ? `?${query}` : ""}`;

    // Sem capa válida, mostra o player direto
    const showPlayer = playing || !thumbOk;

    return (
        <div className="card reveal">
            <div className="video-frame">
                {showPlayer ? (
                    <iframe
                        src={playerUrl}
                        title={title}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                ) : (
                    <button
                        type="button"
                        className="video-thumb"
                        onClick={() => setPlaying(true)}
                        aria-label={`Tocar ${title ?? "vídeo"}`}
                    >
                        <img
                            src={thumbnail}
                            alt={title ?? ""}
                            loading="lazy"
                            // A capa "vazia" do YouTube tem 120px de largura
                            onLoad={(e) => {
                                if (e.currentTarget.naturalWidth <= 120) setThumbOk(false);
                            }}
                            onError={() => setThumbOk(false)}
                        />
                        <span className="play-icon" aria-hidden="true">▶</span>
                    </button>
                )}
            </div>

            <p className="card-title">{title}</p>
        </div>
    );
};

export default Card;