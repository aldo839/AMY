import { useParams, useNavigate, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import type { Artist } from "../Props/useType";
import { t } from "i18next";

const API_ORIGIN = "http://localhost:8080";

function resolveMediaUrl(fileUrl?: string | null): string | undefined {
    if (!fileUrl) return undefined;
    if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) {
        return fileUrl;
    }
    return `${API_ORIGIN}${fileUrl}`;
}

interface LocationState {
    artist?: Artist;
}

function ArtistProfile() {

    const { publicId } = useParams<{ publicId: string }>();
    const navigate = useNavigate();
    const location = useLocation();

    const state = location.state as LocationState | null;
    const artist = state?.artist ?? null;

    const imageUrl = resolveMediaUrl(artist?.image?.fileUrl);

    return (

        <div className="bg-[#FFFFFF]">

            <Navbar />

            <main className="flex-1 flex items-center min-h-screen px-[3%] py-6 bg-[#f8f8f6]">

                {!artist ? (
                    <div className="max-w-xl rounded-2xl border border-neutral-200 bg-[#fcfbfb] p-6">
                        
                        <p className="mb-4 text-neutral-700">
                            Loading error{" "}
                            <span className="font-mono">{publicId}</span>.
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate("/artists")}
                            className="rounded-lg border border-[#e1d4c4] bg-[#FAFAF9] px-4 py-2 text-sm font-medium text-neutral-900"
                        >
                            Go back to catalog
                        </button>
                    </div>
                ) : (
                    <article className="h-[75vh] mx-auto grid max-w-5xl grid-cols-1 gap-8 rounded-2xl bg-[#fcfbfb] p-6 shadow md:grid-cols-2">
                        <div className="flex items-center justify-center rounded-xl bg-[#FAFAF9] p-4">
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt={artist.name}
                                    className="max-h-[70vh] w-full rounded-xl object-contain"
                                />
                            ) : (
                                <p className="text-sm text-neutral-500">
                                    Aucune image disponible
                                </p>
                            )}
                        </div>

                        <div>

                            <span>
                                {artist.verificationStatus}
                            </span>

                            <div>
                                <h2 className="text-5xl font-serif font-bold">
                                    {artist.name}
                                </h2>

                                <span className="text-4xl text-[#973C08] font-serif font-bold">
                                    {artist.speciality}
                                </span>
                            </div>

                            <div>
                                <hr />
                                <div className="flex items-center justify-between">
                                    <span>{t('artworks.medium')}</span>
                                    <span>{artist.artisticStyle}</span>
                                </div>
                                <hr />
                                <div className="flex items-center justify-between">
                                    <span>TYPE</span>
                                    <span>{artist.portfolioUrl}</span>
                                </div>
                                <hr />
                            </div>

                            <div className="mb-3 flex-col items-center gap-2">
                            
                                <div className="flex items-center gap-3">

                                    <h3>Type : </h3>
                                    {artist.artisticStyle && (
                                    <span className="">
                                        {artist.speciality}
                                    </span>
                                )}
                                </div>
                            </div>

                            <h1 className="mb-2 font-serif text-3xl font-bold text-neutral-900">
                                {artist.name}
                            </h1>

                            <p className="mb-6 text-base text-neutral-700">
                                {artist.verificationStatus}
                            </p>
                        </div>
                        
                    </article>
                )}
            </main>
        </div>
    );
}

export default ArtistProfile;