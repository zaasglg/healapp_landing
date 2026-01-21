export const Footer = () => {
    return (
        <footer className="bg-[#1E2530] text-white py-10 md:py-12">
            <div className="container mx-auto px-6 md:px-8">
                {/* Основной контент footer */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
                    {/* Логотип */}
                    <div className="flex items-center">
                        <span className="text-xl md:text-5xl font-bold text-white">
                            Здраво
                        </span>
                    </div>

                    {/* Навигация */}
                    <nav className="flex flex-wrap justify-center gap-6 md:gap-10 text-base md:text-lg text-white">
                        <a
                            href="#"
                            className="hover:text-gray-300 transition-colors duration-200"
                        >
                            О проекте
                        </a>
                        <a
                            href="#"
                            className="hover:text-gray-300 transition-colors duration-200"
                        >
                            Контакты
                        </a>
                        <a
                            href="#"
                            className="hover:text-gray-300 transition-colors duration-200"
                        >
                            Поддержка
                        </a>
                        <a
                            href="/privacy-policy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gray-300 transition-colors duration-200"
                        >
                            Политика конфиденциальности
                        </a>
                    </nav>

                    {/* Кнопка скачать */}
                    <button className="px-8 py-3 border-2 border-white rounded-xl text-white font-medium hover:bg-white hover:text-[#1E2530] transition-all duration-300">
                        Скачать приложение
                    </button>
                </div>

                {/* Копирайт */}
                <div className="text-center text-gray-400 text-base border-t border-gray-600 pt-8">
                    © 2025 Здраво. Все права защищены.
                </div>
            </div>
        </footer>
    );
};
