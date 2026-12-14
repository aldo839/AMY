import axios from "axios";
import api from "../api/axios";
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "./Navbar";
import type { Artist, ArtisticSpeciality } from "../Props/useType";
import{ FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from "react-router-dom";

const API_ORIGIN = "http://localhost:8080";

function resolveMediaUrl(fileUrl?: string | null): string | undefined {
    if (!fileUrl) return undefined;
    if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) {
        return fileUrl;
    }
    return `${API_ORIGIN}${fileUrl}`;
}

function Artists () {

    const { t } = useTranslation('common');

    const navigate = useNavigate();

    const [errMsg, setErrMsg] = useState("");
    
    const [success, setSuccess] = useState(false);

    const [artists, setArtists] = useState<Artist[]>([]);

    const [isNavigating, setIsNavigating] = useState(false);

    const [navError, setNavError] = useState("");

    const [selectedArtistSpeciality, setSelectedArtistSpeciality] = useState("");

    // Pagination

    const [actualPage, setActualPage] = useState<number>(1);

    const elementToDisplay = 8;

    const numberOfPage = Math.max(
        1,
        Math.ceil(artists.length / elementToDisplay)
    );

    const lastElementIndex = actualPage * elementToDisplay;
    const firstElementIndex = lastElementIndex - elementToDisplay;

    const previousPage = Math.max(1, actualPage - 1);
    const nextPage = Math.min(numberOfPage, actualPage + 1);

    // Filter

    const artworkTypes = useMemo(() => {

        return Array.from(
            new Set(
                artists
                .map((artist) => artist.speciality)
                .filter((val): val is ArtisticSpeciality => Boolean(val && val.trim()))
            )
        ).sort((a, b) => a.localeCompare(b));
    }, [artists]);
    
    const filteredArticles = useMemo(() => {

        const reversed = [...artists].reverse();

        if(!selectedArtistSpeciality) {
            return reversed;
        }

        return reversed.filter((artist) => artist.speciality === selectedArtistSpeciality);
    }, [artists, selectedArtistSpeciality]);

    const filteredArtistToDisplay = filteredArticles.slice(firstElementIndex, lastElementIndex);

    
    useEffect(() => {

        const fetchArticles = async () => {

            try {

                const response = await api.get('/artists/');

                setSuccess(true);

                setArtists(response.data);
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


    const handleNavigation = async (publicId?: string | null) => {

        if (!publicId || isNavigating) return;

        setIsNavigating(true);
        setNavError("");

        try {
            const response = await api.get<Artist>(`/artists/${publicId}`);
            console.log(response.data);

            if (response.data) {
                navigate(`/artists/${publicId}`, {
                    state: { article: response.data },
                });
            }
        } catch (error) {

            if (axios.isAxiosError(error)) {
                const status = error.response?.status;
                if (status === 400) setNavError("Bad Request");
                else if (status === 401) setNavError("Unauthorized");
                else if (status === 403) setNavError("Forbidden");
                else if (status === 404) setNavError("Artist not found");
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

            <div className="flex-1 flex-col justify-between py-[6%] md:py-[1.5%] px-[3%] bg-[#FFFFFF] pb-[5%]">

                <div className="flex flex-col gap-2 mb-[5%] md:mb-[3%]">
                    <h3 className="text-lg text-[#973C08] font-sans font-medium">{t('artistPage.title')}</h3>
                    <h2 className="text-4xl font-serif font-bold">{t('artistPage.description')}</h2>
                </div>

                <div>
                    <select
                    value={selectedArtistSpeciality}
                    onChange={(e) => setSelectedArtistSpeciality(e.target.value)}
                    aria-label={t('artist.speciality')}
                    className="mb-[5%] md:mb-[2%] border border-neutral-300 rounded-lg px-3 py-2 bg-white text-neutral-900"
                    >
                    <option value="">{t('artist.speciality')}</option>
                    {artworkTypes.map((speciality) => (
                        <option key={speciality} value={speciality}>
                        {speciality}
                        </option>
                    ))}
                    </select>
                </div>

                <div className="min-h-[80vh]">

                    {!success 

                        ? <p>{errMsg}</p> 

                        : <div>
                            <ul className="flex flex-col lg:flex-row sm:flex-row flex-wrap md:flex-row gap-[3%]">

                                {filteredArtistToDisplay.map((artist: Artist, index: number) => {

                                    const imageUrl = resolveMediaUrl(artist?.image.fileUrl);

                                    return (

                                        <article key={artist.id ?? `${artist.name}-${index}`} 
                                            className="flex flex-col justify-between gap-5 min-w-[22%] bg-[#fcfbfb] py-3 rounded-2xl shadow mx-[2%] mb-[8%] md:mb-[3%] px-[1%] hover:cursor-pointer"
                                            onClick={() => handleNavigation(artist.publicId)}
                                        >
                                            
                                            <div className="flex items-center justify-between">
                                                <div className="">

                                                    {imageUrl && (
                                                        <img
                                                        src={imageUrl}
                                                        alt={artist.name}
                                                        className="w-[12vh] h-[12vh] rounded-full"
                                                        />
                                                    )}
                                                
                                                </div>

                                                <div className="flex flex-col justify-between gap-5">

                                                    <h2 className="text-3xl font-semibold font-serif">{artist.name}</h2>
                                                    
                                                    <div className="flex items-center justify-between gap-3">
                                                        <p className="font-sans text-lg">{artist.speciality}</p> |
                                                        <p className="font-sans">{artist.artisticStyle}</p>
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

                    {navError && (
                        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                            {navError}
                        </p>
                    )}

                    {isNavigating && (
                        <p className="mb-4 text-sm text-neutral-600">
                            Opening artist profile...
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
export default Artists;
