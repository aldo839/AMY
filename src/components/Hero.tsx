import { useTranslation } from "react-i18next";
import visitMuseumImg from "../assets/visit-museum.jpeg";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function Hero () {

    const { t } = useTranslation('common');

    return (

        <div>

            <Navbar />

            <div className="flex flex-1 flex-col md:flex-row items-center justify-center gap-[5%] md:gap-[10%] min-h-screen bg-[#FAFAF9] pt-[6%] md:pt-0">

                <div className="flex flex-col md:max-w-[45%] px-2 md:pb-0">
                    
                    <div>
                        <h1 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight leading-tight text-neutral-900">
                            {t('hero.title')}
                        </h1>

                        <p className="font-serif text-2xl font-medium mt-[2vh] mb-[4vh]">
                            {t('hero.description')}
                        </p>
                    </div>

                    <div className="flex flex-col max-w-[60%] md:flex-row md:items-center gap-4 md:gap-[5vh] pb-[5%]">
                        <Link to={"/artworks"} 
                        className="inline-flex items-center justify-center text-center bg-black text-white border border-black font-medium px-5 py-3 rounded-full hover:bg-[#F5F5F4] hover:text-black">
                            {t('hero.artworks')}
                        </Link>

                        <Link to={"/artists"} 
                        className="inline-flex items-center justify-center text-center bg-[#F5F5F4] text-black font-medium px-5 py-3 border border-[#D6D3D1] rounded-full hover:border-black">
                            {t('hero.artists')}
                        </Link>
                    </div>

                </div>

                <div>
                    <img src={visitMuseumImg} alt="visit-museum-img" className="h-[70vh] w-auto m-0 p-0" />
                </div>

            </div>

        </div>
    )
}
export default Hero;