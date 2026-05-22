
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Container from "../components/Container";
import { ArrowRight, Award, Car, CheckCheckIcon, ShieldCheck } from "lucide-react";


export default function DetailsProducts() {
    const [mostrarMessage, setMostrarMessage] = useState(false);
    const { id } = useParams();
    const [productId, setProductId] = useState([])


    useEffect(() => {
        async function getProductId() {
            const res = await fetch(`http://localhost:3000/products/${id}`);
            const data = await res.json();
            setProductId(data)
        }
        getProductId()

    }, [id])



    //function para formattar moeda em kwanza
    const formatPrice = (price = 0) => {
        return new Intl.NumberFormat("pt-AO", {
            style: "currency",
            currency: "AOA"
        }).format(Number(price))
    }
    //Mostrar a mensagem de confirmação de entrega do produto
    const handleMessage = () => {
        setMostrarMessage(true)

        //desaparecer a mensagem de forma automático
        setTimeout(() => {
            setMostrarMessage(false);
        }, 4000)
    }

    return (
        <div>
            <nav className="details-nav">
                <Container>
                    <div className="content-nav-details">
                        <div className="logoMarca">
                            <h1>Xawande<span>Online</span></h1>
                        </div>
                        <span className="title-details-nav">
                            <ShieldCheck size={16} color="var(--color-accent)" />
                            <p>Pagamento na Entrega</p>
                        </span>
                    </div>
                </Container>
            </nav>

            <Container>
                <div className="container-product-details">
                    <div className="details-text">
                        <h2>{productId.name}</h2>
                        <p className="description">{productId.description}</p>

                        <div className="containerPrice">
                            <h2 className="priceDetails">{formatPrice(productId.price)}</h2>
                            <p className="textBottomPrice"> + entrega, paga no acto da entrega</p>
                        </div>

                        <div className="container-text-slogan">
                            <p><ShieldCheck size={14} color="var(--color-accent)" /> Pagamento só quando receber</p>
                            <p><Car size={14} color="var(--color-accent)" /> Entrega rápida</p>
                            <p><Award size={14} color="var(--color-accent)" /> Produto verificado</p>
                        </div>

                        <button onClick={handleMessage} className="btnDetails btn-primary">
                            Quero Receber em Casa
                            <span> <ArrowRight /> </span>
                        </button>

                        {mostrarMessage && <p className="confirmation"> O seu produto será entregue em sua casa<CheckCheckIcon /> </p>}

                    </div>
                    <div className="details-img">
                        <img src={productId.image} alt={productId.name} />
                    </div>
                </div>
            </Container>
        </div>


    )
}
