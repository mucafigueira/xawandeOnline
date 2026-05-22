import { Link } from "react-router-dom";
import Container from "./Container";


export default function Header() {
    return (
        <nav className="navbar">
            <Container>
                <div className="inner-nav">
                    <div className="logoMarca">
                        <h1>Xawande<span>Online</span></h1>
                    </div>
                    <div className="nav-btn-container">
                        <ul>
                            <li><Link to="#" className="btn-primary">
                                <img src="/sms.png" width="36px" alt="iconSms" />
                                <span className="smsWhatsapp">WhatsApp</span>
                            </Link></li>
                        </ul>

                        <a href="#" className="carrinho">
                            <span className="count">15</span>
                            <h2>
                                🛒
                            </h2>
                        </a>
                    </div>
                </div>
            </Container>
        </nav>
    )
}
