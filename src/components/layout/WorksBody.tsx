import React, { useState } from "react";
import Card from "../cards/Card";
import CardSpotify from "../cards/CardSpotify";
import '../../styles/App.css';
import { scrollReveal } from "../../hooks/scrollReveal";
import { beats, mixMaster, fullProduction } from "../../data/works";

// Quantos trabalhos aparecem antes do botão "Ver mais"
const INITIAL_COUNT = 6;

type Work = {
    title: string;
    src: string;
    media: string;
    autoral?: boolean; // true = projeto seu (Barbxsa / instrumentais próprios)
};

type Role = "Beat + Mix/Master" | "Mix/Master" | "Beat";
type TaggedWork = Work & { role: Role };

const tag = (list: Work[], role: Role): TaggedWork[] =>
    list.map((work) => ({ ...work, role }));

// Ordem de prioridade: produção completa > mix/master > beat
const allWorks: TaggedWork[] = [
    ...tag(fullProduction, "Beat + Mix/Master"),
    ...tag(mixMaster, "Mix/Master"),
    ...tag(beats, "Beat"),
];

const clientWorks = allWorks.filter((work) => !work.autoral);
const ownWorks = allWorks.filter((work) => work.autoral);

const WorkCard: React.FC<{ work: TaggedWork }> = ({ work }) => (
    <div className="work-item">
        <span className="work-role">{work.role}</span>
        {work.media === "youtube"
            ? <Card src={work.src} title={work.title} />
            : <CardSpotify src={work.src} title={work.title} />}
    </div>
);

type SectionProps = {
    title: string;
    subtitle: string;
    works: TaggedWork[];
};

const WorksSection: React.FC<SectionProps> = ({ title, subtitle, works }) => {
    const [expanded, setExpanded] = useState(false);

    if (works.length === 0) return null;

    const visible = expanded ? works : works.slice(0, INITIAL_COUNT);
    const hiddenCount = works.length - INITIAL_COUNT;

    return (
        <div className="works-section">
            <h2>{title}</h2>
            <h5>{subtitle}</h5>

            <div className="cards-grid">
                {visible.map((work) => (
                    <WorkCard key={`${work.role}-${work.src}`} work={work} />
                ))}
            </div>

            {hiddenCount > 0 && (
                <button
                    type="button"
                    className="show-more"
                    onClick={() => setExpanded(!expanded)}
                >
                    {expanded ? "Ver menos" : `Ver mais (${hiddenCount})`}
                </button>
            )}
        </div>
    );
};

const WorksBody: React.FC = () => {
    scrollReveal();

    return (
        <section className="works" id="works">
            <WorksSection
                title="Trabalhos com artistas"
                subtitle="Produções, beats e mixagens feitas para outros artistas"
                works={clientWorks}
            />

            <WorksSection
                title="Projetos autorais"
                subtitle="Meu trabalho como artista (Barbxsa) e instrumentais próprios"
                works={ownWorks}
            />
        </section>
    );
};

export default WorksBody;