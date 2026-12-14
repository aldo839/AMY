import axios from "axios";
import api from "../api/axios";
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "./Navbar";
import type { City, Exhibition } from "../Props/useType";
import{ FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from "react-router-dom";

function Exhibitions () {

    const navigate = useNavigate();

    const [errMsg, setErrMsg] = useState("");
    
    const [success, setSuccess] = useState(false);

    const [exhibitions, setExhibitions] = useState<Exhibition[]>([]);

    const [selectedExhibitions, setSelectedExhibitions] = useState("");

    // Pagination

    const [actualPage, setActualPage] = useState<number>(1);

    const elementToDisplay = 6;

    const numberOfPage = Math.max(
        1,
        Math.ceil(exhibitions.length / elementToDisplay)
    );

    const lastElementIndex = actualPage * elementToDisplay;
    const firstElementIndex = lastElementIndex - elementToDisplay;

    const previousPage = Math.max(1, actualPage - 1);
    const nextPage = Math.min(numberOfPage, actualPage + 1);

    // Filter

    const exhibitionByCity = useMemo(() => {

        return Array.from(
            new Set(
                exhibitions
                .map((exhibition) => exhibition.city)
                .filter((val): val is City => Boolean(val && val.trim()))
            )
        ).sort((a, b) => a.localeCompare(b));
    }, [exhibitions]);
    
    const filteredArticles = useMemo(() => {

        const reversed = [...exhibitions].reverse();

        if(!selectedExhibitions) {
            return reversed;
        }

        return reversed.filter((exhibition) => exhibition.city === selectedExhibitions);
    }, [exhibitions, selectedExhibitions]);

    const filteredExhibitionsToDisplay = filteredArticles.slice(firstElementIndex, lastElementIndex);

    
    useEffect(() => {

        const fetchArticles = async () => {

            try {

                const response = await api.get('/exhibitions/');

                setSuccess(true);

                setExhibitions(response.data);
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
        navigate(`/exhibition/${publicId}`);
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

            <div className="flex-1 flex-col justify-between py-[6%] md:py-[1.5%] px-[3%] bg-[#FFFFFF]">

                <div className="flex flex-col gap-2 mb-[5%] md:mb-[3%]">
                    <h3 className="text-lg text-[#973C08] font-sans font-medium">{t('exhibitionPage.title')}</h3>
                    <h2 className="text-4xl font-serif font-bold">{t('exhibitionPage.description')}</h2>
                </div>

                <div>
                    <select
                    value={selectedExhibitions}
                    onChange={(e) => setSelectedExhibitions(e.target.value)}
                    aria-label={t('exhibitionPage.filteredCity')}
                    className="mb-[2%] border border-neutral-300 rounded-lg px-3 py-2 bg-white text-neutral-900"
                    >
                    <option value="">{t('exhibitionPage.filteredCity')}</option>
                    {exhibitionByCity.map((city) => (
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

                                {filteredExhibitionsToDisplay.map((exhibition: Exhibition, index: number) => {

                                    const imageUrl = resolveMediaUrl(exhibition?.image.fileUrl);

                                    return (

                                        <article key={exhibition.id ?? `${exhibition.title}-${index}`} 
                                            className="flex flex-col justify-between gap-5 min-w-[22%] bg-[#e7dbdb] py-3 rounded-2xl shadow mb-[8%] md:mb-[3%] hover:cursor-pointer"
                                            onClick={() => handleNavigation(exhibition.publicId)}
                                        >
                                            <div className="flex items-center justify-between px-[1%]">
                                                <div className="">

                                                    {imageUrl && (
                                                        <img
                                                        src={imageUrl}
                                                        alt={exhibition.title}
                                                        className="w-[12vh] h-[12vh] rounded-full"
                                                        />
                                                    )}
                                                
                                                </div>

                                                <div className="flex flex-col justify-between gap-5">

                                                    <h2 className="text-3xl font-semibold font-serif">{exhibition.title}</h2>
                                                    
                                                    <div className="flex items-center justify-between gap-3">
                                                        <p className="font-sans text-lg">{exhibition.city}</p> |
                                                        <p className="font-sans">{exhibition.location}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />

                                            <div className="flex items-center gap-[2%] hover:gap-[4%]">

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
export default Exhibitions;
