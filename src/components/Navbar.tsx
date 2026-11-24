import { useTranslation } from "react-i18next";
import amyLogo from "../assets/amyLogo.png"
import { NavLink } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";

function Navbar () {

    const { t } = useTranslation('common');

    return (
        
        <header className="flex items-center justify-between w-full py-[0.6%] px-[5%] bg-white">

            <div className="shrink-0">
                <img src={amyLogo} alt="amy-logo" className="h-10 w-auto p-0 m-0" />
            </div>

            <nav className="flex-1 flex justify-center">
                <ul className="flex gap-2 items-center">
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


                <div className="flex items-center gap-10 shrink-0">

                    <LanguageSwitcher />

                    <NavLink
                        to="/login"
                        className="px-4 py-2 border bg-white rounded-full text-gray-800 transition-colors hover:text-white hover:bg-black"
                    >
                        {t("auth.login")}
                    </NavLink>
                </div>

        </header>

    )
}
export default Navbar;