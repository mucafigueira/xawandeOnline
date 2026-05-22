import About from "../components/About";
import AllProducts from "../components/AllProducts";
import Banner from "../components/Banner";
import Footer from "../components/Footer";
import Header from "../components/Header";


export default function Home() {
    return (
        <div>
            <Header />
            <Banner />
            <AllProducts />
            <About />
            <Footer />
        </div>
    )
}


