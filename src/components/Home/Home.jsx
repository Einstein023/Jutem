import About from "./About";
import ConstructionTapePitch from "./ConstructionTape";
import Hero from "./Hero";
import Services from "./Services";
import FAQ from "./FAQ";
import Footer from "../Footer/Footer";

export default function Home() {
    return (
        <>
            <main id="main-content">
                <Hero />
                <About />
                <ConstructionTapePitch />
                <Services />
                <FAQ />
            </main>
            <Footer />
        </>
    );
}