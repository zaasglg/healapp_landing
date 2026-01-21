type HowToStartSectionProps = {
    selectedRole: "relative" | "caregiver" | null;
};

export const HowToStartSection = ({ selectedRole }: HowToStartSectionProps) => {
    return (
        <>
            {/* Desktop Version */}
            <section className="hidden lg:block py-12 md:py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="relative max-w-5xl mx-auto h-auto lg:h-[600px] flex flex-col lg:block">
                        {/* Заголовок по центру (Desktop) */}
                        <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full justify-center">
                            <h2 className="text-4xl md:text-5xl font-black text-[#4A4A4A] text-center">
                                Как начать пользоваться
                            </h2>
                        </div>
                        {/* Заголовок (Mobile) */}
                        <h2 className="lg:hidden text-3xl font-black text-[#4A4A4A] text-center mb-12">
                            Как начать пользоваться
                        </h2>

                        {/* 1. Скачайте приложение (Top Left) */}
                        <div className="relative lg:absolute lg:top-0 lg:left-[8%] flex flex-col items-center lg:block mb-12 lg:mb-0">
                            <img src="/icons/market.svg" alt="Market" className="h-[300px]" />
                        </div>

                        {/* ИЛИ Text */}
                        <div className="hidden lg:block absolute top-28 left-[30%] text-2xl font-bold text-gray-400 -rotate-12">
                            ИЛИ
                        </div>

                        {/* 2. Зарегистрируйтесь (Top Center) */}
                        <div className="relative lg:absolute lg:top-[-7%] lg:left-[42%] flex flex-col items-center lg:block mb-12 lg:mb-0">
                            <img
                                src="/icons/register_by_link.svg"
                                className="h-[300px]"
                                alt=""
                            />
                        </div>

                        {/* 3. Создайте карточку (Top Right) */}
                        <div className="relative lg:absolute lg:top-[0%] lg:right-[-13%] flex flex-col items-center lg:block mb-12 lg:mb-0">
                            <img
                                src={selectedRole === "relative"
                                    ? "/icons/love.svg"
                                    : "/icons/lova_caregiver.svg"}
                                alt="love"
                                className="h-[250px]"
                            />
                        </div>

                        {/* 4. Создайте дневник (Bottom Right) */}
                        <div className="relative lg:absolute lg:bottom-[1%] lg:right-0 flex flex-col items-center lg:block mb-12 lg:mb-0">
                            <img
                                src={selectedRole === "relative"
                                    ? "/icons/create_diary.svg"
                                    : "/icons/create_diart_caregiver.svg"}
                                alt="Doctor"
                                className="w-full h-auto object-contain drop-shadow-md translate-y-2"
                            />
                        </div>

                        {/* 5. Передайте доступ (Bottom Left) */}
                        <div className="relative lg:absolute lg:bottom-0 lg:left-[20%] flex flex-col items-center lg:block">
                            <img
                                src={selectedRole === "relative"
                                    ? "/icons/doctor.svg"
                                    : "/icons/doctor_caregiver.svg"}
                                alt="Doctor"
                                className="w-full h-auto object-contain drop-shadow-md translate-y-2"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile Version */}
            <section className="hidden lg:hidden">
                <img
                    src={selectedRole === "relative"
                        ? "/icons/how_to_use.svg"
                        : "/icons/how_to_use_cav.svg"}
                    className="px-10"
                    alt=""
                />
            </section>
        </>
    );
};
