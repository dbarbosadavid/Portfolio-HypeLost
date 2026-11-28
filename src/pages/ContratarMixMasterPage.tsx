import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../styles/ContratarMixMasterPage.css'
import BeforeAfter from '../components/cards/BeforeAfter'
import beforeAfterData from '../data/beforeAfter'

const ContratarMixMasterPage: React.FC = () => {
    // Quando um áudio começa a tocar, pausa todos os outros.
    // Um único listener na página inteira, registrado uma vez só.
    useEffect(() => {
        const handlePlay = (event: Event) => {
            document.querySelectorAll('audio').forEach((audio) => {
                if (audio !== event.target) audio.pause();
            });
        };

        // "true" = captura: o evento "play" não sobe pela página, então é preciso capturá-lo
        document.addEventListener('play', handlePlay, true);
        return () => document.removeEventListener('play', handlePlay, true);
    }, []);

    return (
        <>
            <title>Contratar Mix e Master</title>
            <p>
                Evite lançamentos sem vida, voz abafada ou sem impacto.
                Uma boa música merece ser lapidada para valorizar ainda mais o som e a intenção.
            </p>

            <div className="main-container">
                <h3>Antes e Depois da Mix/Master:</h3>
                <div className="carousel">
                    {beforeAfterData.map((item, index) => (
                        <BeforeAfter
                            key={item.folder}
                            name={item.name}
                            folder={item.folder}
                            idx={index + 1}
                            // O controle dos áudios agora é feito no useEffect acima.
                            // Se a prop for opcional no BeforeAfter, pode remover esta linha.
                            onPlayFunction={() => {}}
                        />
                    ))}
                </div>

                <div className="carousel-nav">
                    {beforeAfterData.map((_item, index) => (
                        <a key={index} href={`#slide-${index + 1}`} target="_self">
                            {index + 1}
                        </a>
                    ))}
                </div>
                <h2>Esse é o tipo de diferença que você pode esperar ao contratar uma mixagem profissional.</h2>
            </div>

            <div style={{ display: 'inline' }}>
                <p> - Voz mais presente e clara</p>
                <p> - Elementos equilibrados</p>
                <p> - Som competitivo nas plataformas</p>
                <p> - Essência do som realçada</p>
            </div>

            <section className="info-section">
                <h1>Contrate Mixagem Musical e Masterização Profissional</h1>
                <p>
                    Processo colaborativo com o artista, para entregar uma música limpa,
                    com punch e identidade: pronta para lançamento.
                </p>

                <h2>O serviço inclui:</h2>
                <ul>
                    <li>Mixagem e/ou Masterização artística e técnica</li>
                    <li>Ajustes finos de dinâmica, EQ, espacialidade</li>
                    <li>Mixagem para Spotify e outras plataformas digitais</li>
                </ul>

                <h2>Como funciona</h2>
                <ul>
                    <li>Você me envia as pistas + referências</li>
                    <li>Faço a mix/master e te envio uma prévia</li>
                    <li>Ajustes finais e entrega do arquivo pronto</li>
                    <li>2 rodadas de revisão nos serviços avulsos e 3 no Pacote Lançamento. Revisões adicionais podem ser conversadas.</li>
                </ul>

                <h2>Valores e prazos:</h2>
                <ul>
                    <li>Mixagem: A partir de R$300 - Entrega em até 7 dias</li>
                    <li>Masterização: A partir de R$250 - Entrega em até 5 dias</li>
                    <li>Pacote Lançamento (Mix + Master): A partir de R$400 - Prazo sob consulta</li>
                </ul>
                <p>Valores e prazos podem variar de acordo com a complexidade do projeto. Para mais informações, entre em contato!</p>

                <p>
                    Ainda não tem o beat? Conheça o <Link to="/servicos">Single Completo</Link>:
                    beat exclusivo, direção de gravação, mix e master num pacote só.
                </p>

                <h2>Agenda aberta para novos projetos!</h2>
                <Link to="/contato" className="btn primary">
                    Levar meu som pro próximo nível
                </Link>
                <p className="cta-aviso">
                    Ou, se preferir,{" "}
                    <a href="https://ig.me/m/prodhypelost" target="_blank" rel="noopener noreferrer">
                        chama na DM do Instagram
                    </a>
                </p>
                <p style={{ fontSize: '0.75rem', marginTop: '1rem' }}>Você será redirecionado à DM (Instagram)</p>

                <h2>Quando entrar em contato, é interessante ter:</h2>
                <ul>
                    <li>Pistas em WAV ou AIFF (24bit/44.1kHz ou superior)</li>
                    <li>BPM e Referências sonoras (links ou arquivos)</li>
                    <li>Prazo para lançamento</li>
                </ul>
            </section>
        </>
    );
};

export default ContratarMixMasterPage;