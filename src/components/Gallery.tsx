import axios from "axios";
import api from "../api/axios";
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "./Navbar";
import type { Gallery, City } from "../Props/useType";
import{ FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from "react-router-dom";

function Galleries () {

    const navigate = useNavigate();

    const [errMsg, setErrMsg] = useState("");
    
    const [success, setSuccess] = useState(false);

    const [galleries, setGalleries] = useState<Gallery[]>([]);

    const [selectedGalleryCity, setSelectedGalleryCity] = useState("");

    // Pagination

    const [actualPage, setActualPage] = useState<number>(1);

    const elementToDisplay = 8;

    const numberOfPage = Math.max(
        1,
        Math.ceil(galleries.length / elementToDisplay)
    );

    const lastElementIndex = actualPage * elementToDisplay;
    const firstElementIndex = lastElementIndex - elementToDisplay;

    const previousPage = Math.max(1, actualPage - 1);
    const nextPage = Math.min(numberOfPage, actualPage + 1);

    // Filter

    const artworkTypes = useMemo(() => {

        return Array.from(
            new Set(
                galleries
                .map((gallery) => gallery.city)
                .filter((val): val is City => Boolean(val && val.trim()))
            )
        ).sort((a, b) => a.localeCompare(b));
    }, [galleries]);
    
    const filteredGalleries = useMemo(() => {

        const reversed = [...galleries].reverse();

        if(!selectedGalleryCity) {
            return reversed;
        }

        return reversed.filter((gallery) => gallery.city === selectedGalleryCity);
    }, [galleries, selectedGalleryCity]);

    const filteredGalleryToDisplay = filteredGalleries.slice(firstElementIndex, lastElementIndex);

    
    useEffect(() => {

        const fetchArticles = async () => {

            try {

                const response = await api.get('/gallery/');

                setSuccess(true);

                setGalleries(response.data);
                console.log(response.data);

            } catch (error) {
                
                if (axios.isAxiosError(error)) {

                    if (error.response?.status === 400) {
                        setErrMsg("Bad Request") 
                    }

                    if (error.response?.status === 401) {
                        setErrMsg("Unauthorized") 
                    }

                    if (error.response?.status === 403) {
                        setErrMsg("Forbidden") 
                    }

                    if (error.response?.status === 500) {
                        setErrMsg("Internal Server Error") 
                    }

                } else {    

                    setErrMsg("Unknow error");
                }
            }
            
        }

        fetchArticles();
    }, []);


    const handleNavigation = (publicId: string) => {
        navigate(`/gallery/${publicId}`);
    }
    

    const { t } = useTranslation('common');

    const API_ORIGIN = "http://localhost:8080";

    function resolveMediaUrl(fileUrl?: string | null): string | undefined {
    if (!fileUrl) return undefined;
    if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) {
        return fileUrl;
    }
    return `${API_ORIGIN}${fileUrl}`;
    }

    return (

        <div>

            <Navbar />

            <div className="flex-1 flex-col justify-between py-[6%] md:py-[1.5%] px-[5%] md:px-[3%] bg-[#FFFFFF]">

                <div className="flex flex-col gap-2 mb-[5%] md:mb-[3%]">
                    <h3 className="text-lg text-[#973C08] font-sans font-medium">{t('gallery.title')}</h3>
                    <h2 className="text-4xl font-serif font-bold">{t('gallery.description')}</h2>
                </div>

                <div>
                    <select
                    value={selectedGalleryCity}
                    onChange={(e) => setSelectedGalleryCity(e.target.value)}
                    aria-label={t('gallery.filteredCity')}
                    className="mb-[5%] md:mb-[2%] border border-neutral-300 rounded-lg px-3 py-2 bg-white text-neutral-900"
                    >
                    <option value="">{t('gallery.filteredCity')}</option>
                    {artworkTypes.map((city) => (
                        <option key={city} value={city}>
                        {city}
                        </option>
                    ))}
                    </select>
                </div>

                <div className="min-h-[80vh]">

                    {!success 

                        ? <p>{errMsg}</p> 

                        : <div>
                            <ul className="flex flex-col lg:flex-row sm:flex-row flex-wrap md:flex-row gap-[3%]">

                                {filteredGalleryToDisplay.map((gallery: Gallery, index: number) => {

                                    const imageUrl = resolveMediaUrl(gallery?.image.fileUrl);

                                    return (

                                        <article key={gallery.id ?? `${gallery.name}-${index}`} 
                                            className="flex flex-col justify-between gap-5 min-w-[31%] bg-[#fcfbfb] py-3 rounded-2xl shadow mb-[8%] md:mb-[3%] px-[1%] hover:cursor-pointer"
                                            onClick={() => handleNavigation(gallery.publicId)}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="">

                                                    {imageUrl && (
                                                        <img
                                                        src={imageUrl}
                                                        alt={gallery.name}
                                                        className="w-[12vh] h-[12vh] rounded-full"
                                                        />
                                                    )}
                                                
                                                </div>

                                                <div className="flex flex-col justify-between gap-5">

                                                    <span className="text-sm font-serif border border-[#e8e2e2] bg-white rounded-full px-2 py-1">{gallery.galleryType}</span>

                                                    <h2 className="text-3xl font-semibold font-serif">{gallery.name}</h2>
                                                    
                                                    <div className="flex flex-col justify-between gap-3">
                                                        <p className="font-sans text-lg">{gallery.city}</p>
                                                        <p className="font-sans">{gallery.Location}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />

                                            <div className="flex items-center gap-[2%] hover:gap-[4%] hover:cursor-pointer">

                                                <Link to={"/artists/{}"}
                                                className="text-sm text-[#973C08]"
                                                >
                                                    {t('artist.profileLink')}
                                                </Link>

                                                <FontAwesomeIcon icon={faArrowRight} className="text-sm text-[#c67a4f]" />
                                            </div>
                                        </article>
                                    );
                                })}
                            </ul>
                        </div>
                    }
                </div>

                <div className="flex items-center justify-end gap-2 mr-[2%]">
                    <button
                        disabled={actualPage === 1}
                        onClick={() => setActualPage(previousPage)}
                        className="border rounded-sm px-2 py-1"
                    >
                        <FontAwesomeIcon icon={faChevronLeft} className="" />
                    </button>

                    <button className="border rounded-sm px-1.5">{previousPage}</button>
                    <button className="border rounded-sm px-1.5">{actualPage}</button>
                    <button className="border rounded-sm px-1.5">{nextPage}</button>

                    <button
                        disabled={actualPage === numberOfPage}
                        onClick={() => setActualPage(nextPage)}
                        className="border rounded-sm px-2 py-1"
                    >
                        <FontAwesomeIcon icon={faChevronRight} className="" />
                    </button>
                </div>

            </div>

        </div>

    )
}
export default Galleries;
