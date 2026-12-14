import axios from "axios";
import api from "../api/axios";
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "./Navbar";
import type { Article, ArtisticType } from "../Props/useType";
import{ FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";

const API_ORIGIN = "http://localhost:8080";

function resolveMediaUrl(fileUrl?: string | null): string | undefined {
    if (!fileUrl) return undefined;
    if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) {
        return fileUrl;
    }
    return `${API_ORIGIN}${fileUrl}`;
}

function Artwork () {

    const { t } = useTranslation('common');

    const [errMsg, setErrMsg] = useState("");
    
    const [success, setSuccess] = useState(false);

    const [articles, setArticles] = useState<Article[]>([]);

    const [isNavigating, setIsNavigating] = useState(false);

    const [navError, setNavError] = useState("");

    const [selectedArtisticType, setSelectedArtisticType] = useState("");

    // Pagination

    const [actualPage, setActualPage] = useState<number>(1);

    const elementToDisplay = 12;

    const numberOfPage = Math.max(
        1,
        Math.ceil(articles.length / elementToDisplay)
    );

    const lastElementIndex = actualPage * elementToDisplay;
    const firstElementIndex = lastElementIndex - elementToDisplay;

    const previousPage = Math.max(1, actualPage - 1);
    const nextPage = Math.min(numberOfPage, actualPage + 1);

    // Filter

    const artworkTypes = useMemo(() => {

        return Array.from(
            new Set(
                articles
                .map((article) => article.type)
                .filter((val): val is ArtisticType => Boolean(val && val.trim()))
            )
        ).sort((a, b) => a.localeCompare(b));
    }, [articles]);
    
    const filteredArticles = useMemo(() => {

        const reversed = [...articles].reverse();

        if(!selectedArtisticType) {
            return reversed;
        }

        return reversed.filter((article) => article.type === selectedArtisticType);
    }, [articles, selectedArtisticType]);

    const filteredArticlesToDisplay = filteredArticles.slice(firstElementIndex, lastElementIndex);

    
    useEffect(() => {

        const fetchArticles = async () => {

            try {

                const response = await api.get('/articles/');

                setSuccess(true);

                setArticles(response.data);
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


    const navigate = useNavigate();

    const handleNavigation = async (publicId?: string | null) => {

        if (!publicId || isNavigating) return;

        setIsNavigating(true);
        setNavError("");

        try {
            const response = await api.get<Article>(`/articles/${publicId}`);
            console.log(response.data);

            if (response.data) {
                navigate(`/artwork/${publicId}`, {
                    state: { article: response.data },
                });
            }
        } catch (error) {

            if (axios.isAxiosError(error)) {
                const status = error.response?.status;
                if (status === 400) setNavError("Bad Request");
                else if (status === 401) setNavError("Unauthorized");
                else if (status === 403) setNavError("Forbidden");
                else if (status === 404) setNavError("Artwork not found");
                else if (status === 500) setNavError("Internal Server Error");
                else setNavError("Network or server error");
            } else {
                setNavError("Unknown error");
            }

        } finally {
            setIsNavigating(false);
        }
    };


    return (

        <div>

            <Navbar />

            <div className="flex-1 flex-col justify-between py-[6%] md:py-[1.5%] px-[3%] bg-[#FFFFFF]">

                <div className="flex flex-col gap-2 mb-[5%] md:mb-[3%]">
                    <h3 className="text-lg text-[#973C08] font-sans font-medium">{t('artworks.catalog')}</h3>
                    <h2 className="text-4xl font-serif font-bold">{t('artworks.recent')}</h2>
                </div>

                <div>
                    <select
                    value={selectedArtisticType}
                    onChange={(e) => setSelectedArtisticType(e.target.value)}
                    aria-label={t('artworkType.type')}
                    className="mb-[2%] border border-neutral-300 rounded-lg px-3 py-2 bg-white text-neutral-900"
                    >
                    <option value="">{t('artworkType.type')}</option>
                    {artworkTypes.map((type) => (
                        <option key={type} value={type}>
                        {type}
                        </option>
                    ))}
                    </select>
                </div>

                <div>

                    {!success 

                        ? <p>{errMsg}</p> 

                        : <div>

                            <ul className="flex flex-col lg:flex-row items-start sm:flex-row flex-wrap md:flex-row gap-[3%]">

                                {filteredArticlesToDisplay.map((article: Article, index: number) => {

                                    const imageUrl = resolveMediaUrl(article.image?.fileUrl);

                                    return (

                                        <article key={article.id ?? `${article.title}-${index}`} 
                                            className="flex flex-col bg-[#fcfbfb] pb-3 rounded-2xl overflow-hidden shadow mb-[8%] md:mb-[3%] px-[1%] hover:cursor-pointer"
                                            onClick={() => handleNavigation(article.publicId)}
                                        >

                                            <div className="">

                                                <p className="self-start font-extralight text-sm px-2 py-1 border border-white bg-white rounded-full mb-2">
                                                    {article.artworkType}
                                                </p>

                                                {imageUrl && (
                                                    <img
                                                    src={imageUrl}
                                                    alt={article.title}
                                                    className="w-full md:w-[40vh] h-auto md:max-h-[50vh] pb-3 object-cover"
                                                    />
                                                )}
                                            </div>

                                            <div className="pt-3">
                                                <h2 className="text-2xl font-semibold font-serif pb-2">
                                                    {article.title}
                                                </h2>
                                                
                                                <div className="flex items-center justify-between">
                                                    <p className="">{article.artist}</p> 
                                                    <p className="border border-[#e1d4c4] rounded-full px-2 py-1 bg-[#FAFAF9]">{article.type}</p>
                                                </div>
                                            </div>

                                        </article>
                                    );
                                })}
                            </ul>
                        </div>
                    }

                    {navError && (
                        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                            {navError}
                        </p>
                    )}

                    {isNavigating && (
                        <p className="mb-4 text-sm text-neutral-600">
                            Ouverture de la fiche de l'œuvre...
                        </p>
                    )}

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
export default Artwork;
