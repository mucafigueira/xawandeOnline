import { Car, HandCoins, Heart, ShieldCheck, Zap } from "lucide-react";
import Container from "../components/Container"
import { Link } from "react-router-dom";


export default function About() {

    const description = [
        { title: "Pagamento na Entrega", text: "Pague apenas quando receber o produto", icon: <HandCoins /> },
        { title: "Preços Baixo", text: "Milhares de clientes amam e são satifeitos com os preços increvéis", icon: <Heart /> },
        { title: "Entrega Rápida", text: "Receber no menor tempo possível na sua zona", icon: <Zap /> },
        { title: "Compra 100% Segura", text: "Garantia de satisfação em cada pedido", icon: <ShieldCheck /> },
    ]

    return (
        <>
            <Container>

                <section className="destakIcons">
                    <article className="slogan2">
                        <div className="disor"> <p><Car color="var(--color-btn-primary)" /> Pagamento na entrega</p></div>
                        <div> <p><Zap color="var(--color-btn-primary)" />Entrega rápida</p></div>
                    </article>
                </section>

                <div className="content-title-destak">
                    <h2 className="title-secundary">Por que comprar na Xawande Online? </h2>
                    <div className="Bottomline"></div>
                </div>

                <div className="quality-container">
                    {
                        description.map((card) => (
                            <div key={card.id} className="card-quality">
                                <div className="icon-quality">{card.icon}</div>
                                <h4>{card.title}</h4>
                                <p>{card.text}</p>
                            </div>
                        ))
                    }
                </div>
            </Container>

            <section className="about-container">
                <Container>
                    <div className="about-text">
                        <div className="content-title-destak">
                            <h2 className="title-secundary">Sobre Xawande Online </h2>
                            <div className="Bottomline"></div>
                        </div>

                        <p>
                            Xauande Online 🇦🇴 | Loja Digital confiável | Produtos Selecionados para ti • Qualidades  <br />
                            Entrega rápida • Pagamento na entrega
                        </p>

                        <Link to="#" className="btn-about btn-primary">
                            <img src="/sms.png" width="36px" alt="iconSms" />
                            Falar no WhatsApp
                        </Link>
                    </div>
                </Container>
            </section>
        </>
    )
}
