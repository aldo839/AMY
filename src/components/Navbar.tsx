import { useTranslation } from "react-i18next";
import amyLogo from "../assets/amyLogo.png"
import { NavLink } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";

function Navbar () {

    const { t } = useTranslation('common');

    return (
        
        <header className="flex items-center justify-between w-full py-[2%] md:py-[0.6%] px-[2%] md:px-[5%] bg-white border-b border-gray-300 sticky top-0">

            <div className="shrink-0">
                <img src={amyLogo} alt="amy-logo" className="h-7 md:h-10 w-auto p-0 m-0" />
            </div>

            <nav className="hidden sm md:flex justify-center">

                <ul className="flex gap-2 items-center">

                    <li>
                        <NavLink to={"/exhibitions"}
                            className={({ isActive }) => 
                                `flex gap-2 items-center px-4 text-lg ${
                                    isActive
                                        ? "text-black font-semibold bg-gray-100 py-1"
                                        : "text-gray-700 hover:text-black hover:bg-gray-50"
                                }`
                            }
                        >
                            {t('nav.exhibitions')}
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/artworks"}
                            className={({ isActive }) => 
                                `flex gap-2 items-center px-4 text-lg ${
                                    isActive
                                        ? "text-black font-semibold bg-gray-100 py-1"
                                        : "text-gray-700 hover:text-black hover:bg-gray-50"
                                }`
                            }
                        >
                            {t('nav.artworks')}
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/artists"}
                            className={({ isActive }) => 
                                `flex gap-2 items-center px-4 text-lg ${
                                    isActive
                                        ? "text-black font-semibold bg-gray-100 py-1"
                                        : "text-gray-700 hover:text-black hover:bg-gray-50"
                                }`
                            }
                        >
                            {t('nav.artists')}
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/gallery"}
                            className={({ isActive }) => 
                                `flex gap-2 items-center px-4 text-lg ${
                                    isActive
                                        ? "text-black font-semibold bg-gray-100 py-1"
                                        : "text-gray-700 hover:text-black hover:bg-gray-50"
                                }`
                            }
                        >
                            {t('nav.gallery')}
                        </NavLink>
                    </li>
                </ul>
            </nav>


            <div className="flex items-center gap-5 md:gap-10 shrink-0">

                <LanguageSwitcher />

                <NavLink
                    to="/login"
                    className="px-2 md:px-4 py-1 md:py-2 border bg-white rounded-full text-gray-800 transition-colors hover:text-white hover:bg-black"
                >
                    {t("auth.login")}
                </NavLink>
            </div>

            

        </header>

    )
}
export default Navbar;