export const DownloadSection = () => {
    return (
        <>
            {/* Скачайте приложение */}
            <section className="py-12 md:py-16 bg-[#35B9C5]">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#4A4A4A] mb-8 md:mb-12 leading-tight">
                            Выберите ваш телефон, скачайте приложение по кнопке и начните
                            пользоваться
                        </h2>

                        {/* Кнопки скачивания - Mobile */}
                        <div className="flex flex-col gap-4 items-center mb-8 md:hidden">
                            <a
                                href="#"
                                className="bg-white text-gray-800 font-medium py-3 px-8 rounded-full shadow-sm border border-gray-200 w-64 text-center"
                            >
                                Скачать для Андроид
                            </a>
                            <a
                                href="#"
                                className="bg-white text-gray-800 font-medium py-3 px-8 rounded-full shadow-sm border border-gray-200 w-64 text-center"
                            >
                                Скачать для Айфон
                            </a>
                        </div>

                        {/* Кнопки скачивания - Desktop */}
                        <div className="hidden md:flex flex-row gap-12 justify-center items-center mb-12">
                            {/* Скачать для Андроид */}
                            <div className="relative flex flex-col items-center">
                                <img src="/icons/left_arrow.svg" alt="" />
                                <a
                                    href="#"
                                    className="mt-5 bg-white text-gray-800 font-semibold py-4 px-8 rounded-full shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105"
                                >
                                    Скачать для Андроид
                                </a>
                            </div>

                            {/* Скачать для Айфон */}
                            <div className="relative flex flex-col items-center">
                                <img src="/icons/right_arrow.svg" alt="" />
                                <a
                                    href="#"
                                    className="mt-5 bg-[#C0FAFF] text-gray-800 font-semibold py-4 px-8 rounded-full shadow-md border-2 border-white/30 transition-all duration-300 hover:shadow-lg hover:scale-105"
                                >
                                    Скачать для Айфон
                                </a>
                            </div>
                        </div>

                        {/* Уже скоро в */}
                        <div className="flex flex-col items-center">
                            <p className="text-lg font-semibold text-[#4A4A4A] mb-4">
                                Уже скоро в:
                            </p>
                            <div className="flex gap-4 items-center">
                                <img
                                    src="/icons/soon_markets.svg"
                                    alt="Google Play"
                                    className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] object-contain drop-shadow-md hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Разделитель ИЛИ */}
            <div className="bg-white py-8">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-center gap-4 max-w-lg mx-auto">
                        <div className="flex-1 h-px bg-gray-300"></div>
                        <span className="text-gray-500 font-medium text-lg">ИЛИ</span>
                        <div className="flex-1 h-px bg-gray-300"></div>
                    </div>
                </div>
            </div>
        </>
    );
};
