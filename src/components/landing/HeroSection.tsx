type HeroSectionProps = {
    selectedRole: "relative" | "caregiver" | null;
    onRoleSelect: (role: "relative" | "caregiver") => void;
};

export const HeroSection = ({ selectedRole, onRoleSelect }: HeroSectionProps) => {
    return (
        <section className="relative w-full h-screen bg-[#35B9C5] text-white flex flex-col">
            {/* Header с логотипом - абсолютное позиционирование слева сверху */}
            <header className="absolute top-0 left-0 px-8 md:px-16 py-6 md:py-8 z-10">
                <div className="flex items-center gap-4">
                    <img
                        src="/icons/logo.png"
                        alt="Здраво"
                        className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
                    />
                    <span className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#4A4A4A]">
                        Здраво
                    </span>
                </div>
            </header>

            {/* Основной контент - по центру */}
            <div className="flex-1 flex flex-col items-center justify-center px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                        Кому вы хотите помочь?
                    </h1>
                    <p className="text-xl md:text-2xl font-sans mb-12 md:mb-16 text-white">
                        Выберите свой вариант ниже
                    </p>

                    {/* Кнопки выбора роли */}
                    <div className="flex flex-row gap-3 md:gap-16 justify-center items-start">
                        {/* Вариант "Я родственник" */}
                        <div className="flex flex-col items-center w-[160px] sm:w-[160px] md:w-[280px]">
                            <button
                                onClick={() => onRoleSelect("relative")}
                                className={`w-full h-[55px] md:h-[75px] px-2 md:px-8 rounded-full text-white font-semibold text-xs sm:text-sm md:text-lg transition-all duration-300 hover:opacity-90 hover:scale-105 ${selectedRole === "relative" ? "ring-2 md:ring-4 ring-white ring-offset-1 md:ring-offset-2 ring-offset-[#35B9C5]" : ""}`}
                                style={{
                                    background:
                                        "linear-gradient(to bottom, #5FBDD6 0%, #3A9BBF 100%)",
                                }}
                            >
                                Я родственник
                            </button>
                            <p className="mt-2 md:mt-4 text-[10px] md:text-sm text-white/80 text-center leading-tight md:leading-relaxed">
                                *У меня пожилой родитель
                                <br />
                                или близкий
                            </p>
                        </div>

                        {/* Вариант "Я сиделка/агентство/пансионат" */}
                        <div className="flex flex-col items-center w-[160px] sm:w-[160px] md:w-[280px]">
                            <button
                                onClick={() => onRoleSelect("caregiver")}
                                className={`w-full h-[55px] md:h-[75px] px-2 md:px-8 leading-tight md:leading-5 rounded-full text-white font-semibold text-xs sm:text-sm md:text-lg transition-all duration-300 hover:opacity-90 hover:scale-105 shadow-lg bg-[#1E3A4C] ${selectedRole === "caregiver" ? "ring-2 md:ring-4 ring-white ring-offset-1 md:ring-offset-2 ring-offset-[#35B9C5]" : ""}`}
                            >
                                Я сиделка/
                                <br />
                                организация
                            </button>
                            <p className="mt-2 md:mt-4 text-[10px] md:text-sm text-white/80 text-center leading-tight md:leading-relaxed">
                                *Я помогаю пожилым
                                <br />
                                людям
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
