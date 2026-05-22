import Container from "./Container";
import { Car, HandCoins, ShieldCheck, Zap } from "lucide-react";

export default function Destaque() {
    return (
        <Container>
            <section className="destakIcons">

                <article className="slogan">
                    <p><Car color="var(--color-accent)" />Entrega rápida</p>
                    <p> <ShieldCheck color="var(--color-accent)" /> Compra segura</p>
                    <p> <HandCoins color="var(--color-accent)" />Paga na entrega</p>
                </article>
                <article className="slogan2">
                    <div className="disor"> <p><Car color="var(--color-btn-primary)" /> Pagamento na entrega</p></div>
                    <div> <p><Zap color="var(--color-btn-primary)" />Entrega rápida</p></div>
                </article>
            </section>
        </Container>
    )
}
