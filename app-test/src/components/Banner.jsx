import { ArrowRight } from "lucide-react";
import Container from "./Container";
import Destaque from "./Destaque";
import { Link } from "react-router-dom";

export default function Banner() {
    return (
        <section className="content-banner">
            <Container>
                <div className="container-banner">
                    <div className="img-primary">
                        <img src="/carrinho.png" alt="imagem do banner" />

                    </div>
                    <div className="title-primary">
                        <h2>A Sua Segurança em Compras <span>É a Nossa Missão</span></h2>
                        <p>A Loja Online 🇦🇴 Angolan que Une Qualidade, confiança e Profissionalismo </p>
                    </div>

                    <Link to="/allProducts" className="btn-primary btn-product">
                        Ver Produtos
                        <ArrowRight />
                    </Link>
                </div>
                <Destaque />

            </Container>
        </section>
    )
}
