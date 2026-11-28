import React, { useState } from "react";
import "../styles/ContatoPage.css";

// Troque pelo ID do seu formulário no Formspree (formspree.io → New Form)

type Status = "idle" | "sending" | "success" | "error";

const ContatoPage: React.FC = () => {
    const [status, setStatus] = useState<Status>("idle");

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus("sending");

        try {
            const response = await fetch(`https://formspree.io/f/mwlojrre`, {
                method: "POST",
                body: new FormData(event.currentTarget),
                headers: { Accept: "application/json" },
            });

            if (response.ok) {
                setStatus("success");
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    }

    if (status === "success") {
        return (
            <section className="contato">
                <title>Pedido enviado</title>
                <h1>Pedido recebido! 🔥</h1>
                <p>Vou ouvir suas referências e te respondo por e-mail em breve.</p>
                <a href="/" className="btn primary">Voltar ao início</a>
            </section>
        );
    }

    return (
        <section className="contato">
            <title>Vamos fazer seu som</title>
            <h1>Vamos fazer seu som</h1>
            <p className="contato-intro">
                Me conta sobre o seu projeto. Leva menos de 2 minutos e eu respondo por e-mail.
            </p>

            <form className="contato-form" onSubmit={handleSubmit}>
                {/* Assunto do e-mail que você recebe */}
                <input type="hidden" name="_subject" value="Novo pedido pelo site HypeLost" />

                {/* Armadilha para robôs: invisível para pessoas */}
                <input type="text" name="_gotcha" className="contato-honeypot" tabIndex={-1} autoComplete="off" />

                <label>
                    Nome artístico *
                    <input type="text" name="nome" required />
                </label>

                <label>
                    E-mail *
                    <input type="email" name="email" required />
                </label>

                <label>
                    Link do seu trabalho (Spotify, Instagram ou YouTube)
                    <input type="url" name="link" placeholder="https://" />
                </label>

                <label>
                    O que você precisa? *
                    <select name="pacote" required defaultValue="">
                        <option value="" disabled>Escolha uma opção</option>
                        <option>Pacote Lançamento (Mix + Master)</option>
                        <option>Single Completo (Beat + Mix + Master)</option>
                        <option>Premium / EP</option>
                        <option>Só mixagem</option>
                        <option>Só masterização</option>
                        <option>Só o beat</option>
                        <option>Ainda não sei</option>
                    </select>
                </label>

                <label>
                    Quanto pretende investir? *
                    <select name="orcamento" required defaultValue="">
                        <option value="" disabled>Escolha uma faixa</option>
                        <option>Até R$300</option>
                        <option>R$300 a R$600</option>
                        <option>R$600 a R$1.200</option>
                        <option>Acima de R$1.200</option>
                    </select>
                </label>

                <label>
                    Quando quer lançar?
                    <input type="text" name="prazo" placeholder="Ex.: fim de janeiro, sem pressa..." />
                </label>

                <label>
                    Referências de som
                    <textarea
                        name="referencias"
                        rows={3}
                        placeholder="Links de músicas que soam como você quer"
                    />
                </label>

                <label>
                    Mais alguma coisa sobre o projeto?
                    <textarea name="mensagem" rows={4} />
                </label>

                <button type="submit" className="btn primary" disabled={status === "sending"}>
                    {status === "sending" ? "Enviando..." : "Enviar pedido"}
                </button>

                {status === "error" && (
                    <p className="contato-erro">
                        Não consegui enviar agora. Tente de novo ou me chame na{" "}
                        <a href="https://ig.me/m/prodhypelost" target="_blank" rel="noopener noreferrer">DM do Instagram</a>.
                    </p>
                )}
            </form>

            <p className="contato-alternativa">
                Prefere conversar direto?{" "}
                <a href="https://ig.me/m/prodhypelost" target="_blank" rel="noopener noreferrer">
                    Chama na DM do Instagram
                </a>
            </p>
        </section>
    );
};

export default ContatoPage;
