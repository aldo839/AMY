import { useTranslation } from "react-i18next";

function LanguageSwitcher () {

    const { i18n } = useTranslation();

    const changeLanguage = (lng: 'fr' | 'en') => {
        i18n.changeLanguage(lng);
    }

    return (

        <div className="flex gap-0.5 md:gap-2 md:border rounded-full px-1 md:px-2 py-0.5 bg-[#F5F5F4] border-[#D6D3D1]">
            <button
                type="button"
                onClick={() => changeLanguage("fr")}
                aria-pressed={i18n.resolvedLanguage === 'fr'}
                className={`flex gap-1 items-center px-1 text-lg hover:cursor-pointer hover:font-semibold ${
                    i18n.resolvedLanguage === 'fr'
                        ? "text-black font-semibold"
                        : "text-gray-700 hover:text-black"
                }`}
            >
                FR
            </button>
            |
            <button
                type="button"
                onClick={() => changeLanguage("en")}
                aria-pressed={i18n.resolvedLanguage === 'en'}
                className={`flex gap-1 items-center px-1 text-lg hover:cursor-pointer hover:font-semibold ${
                    i18n.resolvedLanguage === 'en'
                        ? "text-black font-semibold"
                        : "text-gray-700 hover:text-black"
                }`}
            >
                EN
            </button>
        </div>
    )
}
export default LanguageSwitcher