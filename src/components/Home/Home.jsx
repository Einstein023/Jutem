import About from "./About";
import FeatureVideo from "./FeatureVideo";
import ConstructionTapePitch from "./ConstructionTape";
import Hero from "./Hero";
import Services from "./Services";
import Process from "./Process";
import ElasticDivider from "./ElasticDivider";
import FAQ from "./FAQ";
import Footer from "../Footer/Footer";

export default function Home() {
    return (
        <>
            <main id="main-content">
                <Hero />
                <About />
                <FeatureVideo />
                <ConstructionTapePitch />
                <Services />
                <ElasticDivider />
                <Process />
                <FAQ />
            </main>
            <Footer />
        </>
    );
}