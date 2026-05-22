import Container from "./Container";
import Btn from "./Btn";
import { useState, useEffect } from "react";
import CardProduct from "./CardProduct";
import { LoaderPinwheelIcon } from "lucide-react";



export default function AllProducts() {
    //para todos os productos
    const [products, setProducts] = useState([]);

    //para productos filtrados
    const [filteredProducts, setFilteredProducts] = useState([]);

    //botão activo
    const [activeBtn, setActiveBtn] = useState("todos");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            const getProducts = async () => {
                try {
                    const res = await fetch("http://localhost:3000/products");
                    const data = await res.json();
                    setIsLoading(false)
                    setProducts(data)
                    //mostrar todos os produtos
                    setFilteredProducts(data)

                } catch (err) {
                    console.log(err);
                }
            };

            getProducts()

        }, 1000)
    }, [])

    //TODO
    const handleAll = () => {
        setActiveBtn("todos");
        setFilteredProducts(products)
    };

    ///Menor preço
    const handleLowerPrice = () => {
        setActiveBtn("menor");
        const filtered = products.filter((item) => item.price < 16000);
        setFilteredProducts(filtered);
    }


    //Maior preços
    const handleHigherPrice = () => {
        setActiveBtn("maior");
        const filtered = products.filter((item) => item.price > 16000);
        setFilteredProducts(filtered);
    }

    //Ordenado por A-Z
    const handleAZ = () => {
        setActiveBtn("az")
        const sorted = [...products].sort((a, b) => a.name.localeCompare(b.name));
        setFilteredProducts(sorted);
    }



    return (
        <>
            {isLoading && <div className="isLoadingContainer">
                <LoaderPinwheelIcon />
                <span>Carregando os productos... </span>
            </div>}

            <Container>

                {/*RENDERIZAR OS PRODUCTO */}
                <div className=" container-products">
                    <div className="btn-filter-container">
                        <Btn btnTitle="Todos" bg="btnBg" active={activeBtn === "todos"} fn={handleAll} />
                        <Btn btnTitle="Menor preço" active={activeBtn === "menor"} fn={handleLowerPrice} />
                        <Btn btnTitle="Maior preço" active={activeBtn === "maior"} fn={handleHigherPrice} />
                        <Btn btnTitle="Nome A-Z" active={activeBtn === "az"} fn={handleAZ} />
                    </div>

                    <CardProduct filteredProducts={filteredProducts}
                        title={
                            activeBtn === "todos"
                                ? "Todos os productos"
                                : activeBtn === "menor"
                                    ? "Produtos com Preços baixos"
                                    : activeBtn === "maior"
                                        ? "Produtos com Preços Altos"
                                        : "Productos em ordem Alfabetica"
                        }
                    />
                </div>
            </Container>

        </>
    )
}
