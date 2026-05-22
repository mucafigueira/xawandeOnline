import { ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function CardProduct({ filteredProducts, fn, title }) {


    //function para formattar moeda em kwanza
    const formatPrice = (price = 0) => {
        return new Intl.NumberFormat("pt-AO", {
            style: "currency",
            currency: "AOA"
        }).format(Number(price))
    }

    return (
        <div className="content-card">
            <h2 className="titleProduct">{title}</h2>
            <div className="lineBottom"></div>

            <section className="container-card">

                {filteredProducts.map((product) => (

                    <article key={product.id} className="card">
                        <Link to={`detailsProducts/${product.id}`} className="cardLink">
                            <div className="cardImg">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <div className="content-text">
                                <span className="stars"><Star size={20} fill="gold" />{product.stars}</span>
                                <span className="title-card">
                                    <h3>{product.name}</h3>
                                </span>

                                <span className="price">
                                    {formatPrice(product.price)}
                                </span>
                            </div>

                            <div className="bottonCarrinho">
                                <Link to={`detailsProducts/${product.id}`} className="btn-comprar">Compre agora</Link>
                                <span>
                                    <button onClick={fn}> <ShoppingCart size={18} /></button>
                                </span>

                            </div>
                        </Link>
                    </article>

                ))}

            </section>
        </div>
    )
}
