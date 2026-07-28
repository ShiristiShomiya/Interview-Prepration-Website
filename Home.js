// import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchSection from "../components/SearchSection";
import PopularCategories from "../components/PopularCategories";
import Roadmaps from "../components/Roadmaps";
import WhyChoose from "../components/WhyChoose";
// import Footer from "../components/Footer";


function Home(){
    return(
        <>
            {/* <Navbar/> */}
            <Hero/>
            <SearchSection/>
            <PopularCategories/>
            <Roadmaps/>
            <WhyChoose/>
            {/* <Footer/> */}
        </>
    )

}
export default Home;