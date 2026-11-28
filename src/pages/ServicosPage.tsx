import React from "react";
import "../styles/ServicosPage.css";
import { Link } from "react-router-dom";

type Pacote = {
    nome: string;
    resumo: string;
    itens: string[];
    preco: string;
    prazo: string;
    destaque?: boolean;
};

const pacotes: Pacote[] = [
    {
        nome: "Lançamento",
        resumo: "Para quem já tem o beat e a voz gravada",
        itens: [
            "Mixagem completa",
            "Masterização para Spotify, YouTube e plataformas",
            "3 rodadas de revisão",
        ],
        preco: "A partir de R$400",
        prazo: "Prazo sob consulta",
    },
    {
        nome: "Single Completo",
        resumo: "Do zero ao lançamento, com som de gravadora",
        itens: [
            "Beat exclusivo, feito sob medida",
            "Direção da gravação por chamada",
            "Mixagem e masterização",
            "3 rodadas de revisão",
            "Stems e versão instrumental",
        ],
        preco: "A partir de R$1.200",
        prazo: "Prazo sob consulta",
        destaque: true,
    },
    {
        nome: "Premium / EP",
        resumo: "Para projetos de 3 faixas ou mais",
        itens: [
            "Tudo do Single Completo em cada faixa",
            "Identidade sonora coesa entre as faixas",
            "Prioridade na agenda",
        ],
        preco: "Sob consulta",
        prazo: "Prazo sob consulta",
    },
];

const ServicosPage: React.FC = () => {
    return (
        <>
            <title>Como posso ajudar?</title>
            <section>
                <h1>Como posso ajudar na sua música?</h1>
                <h5>Processo colaborativo com o artista</h5>

                {/* Pacotes: o destaque da página */}
                <h2 className="secao-titulo">Pacotes</h2>
                <div className="pacotes-grid">
                    {pacotes.map((pacote) => (
                        <div
                            key={pacote.nome}
                            className={`pacote-card${pacote.destaque ? " destaque" : ""}`}
                        >
                            {pacote.destaque && <span className="pacote-badge">Recomendado</span>}

                            <h2>{pacote.nome}</h2>
                            <p className="pacote-resumo">{pacote.resumo}</p>

                            <ul>
                                {pacote.itens.map((item) => (
                                    <li key={item}>
                                        <i className="fa-solid fa-check"></i> {item}
                                    </li>
                                ))}
                            </ul>

                            <span className="pacote-info">
                                <p><i className="fa-solid fa-sack-dollar"></i> {pacote.preco}</p>
                                <p><i className="fa-regular fa-calendar"></i> {pacote.prazo}</p>
                            </span>
                        </div>
                    ))}
                </div>

                {/* Serviços avulsos */}
                <h2 className="secao-titulo">Serviços avulsos</h2>
                <div className="grid-div">
                    <div>
                        <h2><i className="fa-solid fa-sliders"></i> Mixagem</h2>
                        <div>
                            <p>- Voz limpa, presente e afinada</p>
                            <p>- Música com clareza e impacto profissional</p>
                            <p>- Mixagem artística</p>
                        </div>
                        <span>
                            <p><i className="fa-regular fa-calendar"></i> Entrega em até <u>7 Dias</u></p>
                            <p><i className="fa-solid fa-sack-dollar"></i> A partir de R$300</p>
                        </span>
                    </div>

                    <div>
                        <h2><i className="fa-solid fa-volume-high"></i> Masterização</h2>
                        <div>
                            <p>- Correções finais</p>
                            <p>- Volume competitivo sem distorção</p>
                            <p>- Ideal para Spotify, YouTube e plataformas digitais</p>
                        </div>
                        <span>
                            <p><i className="fa-regular fa-calendar"></i> Entrega em até <u>5 Dias</u></p>
                            <p><i className="fa-solid fa-sack-dollar"></i> A partir de R$250</p>
                        </span>
                    </div>

                    <div>
                        <h2><i className="fa-solid fa-drum"></i> Beats</h2>
                        <div>
                            <p>- Beats exclusivos ou licenciamento</p>
                            <p>- Produção sob medida para o artista</p>
                            <p>- Trap / BoomBap / Club / Jersey / RnB</p>
                        </div>
                        <span>
                            <p><i className="fa-regular fa-calendar"></i> Entrega em até <u>7 Dias</u></p>
                            <p><i className="fa-solid fa-sack-dollar"></i> Sob Consulta</p>
                        </span>
                    </div>
                </div>

                <p>Valores e prazos podem variar de acordo com a complexidade do projeto. Para mais informações, entre em contato!</p>
                <h2>Agenda aberta para novos projetos!</h2>

                <div className="cta">
                    <Link to="/contato" className="btn primary">
                        Levar meu som pro próximo nível
                    </Link>
                    <p className="cta-aviso">
                        Ou, se preferir,{" "}
                        <a href="https://ig.me/m/prodhypelost" target="_blank" rel="noopener noreferrer">
                            chama na DM do Instagram
                        </a>
                    </p>
                </div>
            </section>
        </>
    );
};

export default ServicosPage;
