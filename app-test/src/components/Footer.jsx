import { Link } from "react-router-dom";
import Container from "./Container";
import { HandCoins, Zap } from "lucide-react";


export default function Footer() {
    return (
        <Container>

            <div className="container-footer">
                <div className="logoMarca">
                    <h1 className="titleLogo">Xawande<span>Online</span></h1>
                </div>

                <div className="content-footer">
                    <Link to="#">Contacto</Link>
                    <Link to="#">Termos</Link>
                    <Link to="#">Política de Pricidade</Link>
                </div>
                <div className="slogan-footer">
                    <div className="disor"> <p><HandCoins size={20} color="#ccc" /> Pagamento na entrega</p></div>
                    <div> <p><Zap size={20} color="#ccc" />Entrega rápida</p></div>
                </div>
                <div className="copyright-containr">
                    <p className="copyright"> Copyright {new Date().getFullYear()} - Todos os direitos reservados a XawandeOnline</p>
                </div>
            </div>
        </Container>
    )
}
