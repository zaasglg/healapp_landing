type DynamicsSectionProps = {
    selectedRole: "relative" | "caregiver" | null;
};

const CheckIcon = () => (
    <svg
        className="w-4 h-4 text-[#35B9C5]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
        />
    </svg>
);

export const DynamicsSection = ({ selectedRole }: DynamicsSectionProps) => {
    const caregiverBenefits = [
        "Видно, что, когда и как было сделано",
        "Есть объяснения к выполненным действиям",
        "Меньше недоразумений с родственниками"
    ];

    return (
        <section className="py-8 md:py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 relative">
                {/* Декоративные сердца */}
                {/* Heart 1: Слева посередине, большое размытое */}
                <img
                    src="/icons/heart.png"
                    alt=""
                    className="absolute top-1/2 md:top-1/4 -left-12 md:-left-24 w-32 h-32 md:w-52 md:h-52 object-contain opacity-80 rotate-[-15deg] blur-sm animate-float-slow z-0"
                />
                {/* Heart 2: Сверху по центру */}
                <img
                    src="/icons/heart.png"
                    alt=""
                    className="hidden md:block absolute -top-12 left-1/2 -translate-x-1/2 w-20 h-20 md:w-32 md:h-32 object-contain opacity-90 rotate-12 animate-float-medium z-0"
                />
                {/* Heart 3: Справа сверху */}
                <img
                    src="/icons/heart.png"
                    alt=""
                    className="hidden md:block absolute -top-16 right-0 md:-right-12 w-24 h-24 md:w-40 md:h-40 object-contain opacity-80 rotate-[30deg] animate-float-fast z-0"
                />
                {/* Heart 4: Снизу слева от текста */}
                <img
                    src="/icons/heart.png"
                    alt=""
                    className="absolute -bottom-24 md:-bottom-8 left-1/3 w-16 h-16 md:w-24 md:h-24 object-contain opacity-70 rotate-[-10deg] animate-float-slow z-0"
                />
                {/* Heart 5: Справа снизу */}
                <img
                    src="/icons/heart.png"
                    alt=""
                    className="absolute -bottom-12 right-4 md:right-16 w-24 h-24 md:w-36 md:h-36 object-contain opacity-80 rotate-[15deg] blur-[2px] animate-float-medium z-0"
                />

                <div className="flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-16 max-w-6xl mx-auto py-8 md:py-12">
                    {/* Левая часть с телефоном */}
                    <div className="flex justify-center relative z-10 order-2 lg:order-1 flex-1 lg:flex-none">
                        <div className="relative">
                            <img
                                src="/icons/phone-2.svg"
                                alt="Динамика состояния в приложении"
                                className="w-72 md:w-80 lg:w-96 h-auto object-contain drop-shadow-2xl md:-my-12 lg:-my-16"
                            />
                        </div>
                    </div>

                    {/* Правая часть с текстом */}
                    <div className="z-10 relative py-4 order-1 lg:order-2 flex-1 max-w-2xl text-center lg:text-left">
                        {selectedRole === "caregiver" ? (
                            <>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#4A4A4A] mb-6 leading-tight text-left">
                                    Безопасность специалиста и доверие со стороны родственников
                                </h2>
                                <p className="text-lg md:text-xl text-[#4A4A4A] leading-relaxed font-sans mb-4 text-left ">
                                    Все действия и комментарии фиксируются в приложении.
                                </p>

                                {/* Список преимуществ */}
                                <div className="space-y-1 md:space-y-2 mb-6">
                                    {caregiverBenefits.map((item, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <div className="w-6 h-6 bg-[#35B9C5]/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                <CheckIcon />
                                            </div>
                                            <span className="text-base md:text-lg text-[#4A4A4A]">
                                                {item}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <p className="text-lg md:text-xl font-semibold text-[#4A4A4A]">
                                    Ваша работа прозрачна и защищена.
                                </p>
                            </>
                        ) : (
                            <>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#4A4A4A] mb-6 leading-tight text-left">
                                    Динамика состояния — с понятными комментариями
                                </h2>
                                <p className="text-lg md:text-xl text-[#4A4A4A] leading-relaxed font-sans text-left">
                                    Приложение показывает не просто цифры, а как{" "}
                                    <br className="hidden md:block" />
                                    состояние меняется со временем.{" "}
                                    <br className="hidden md:block" />
                                    Вы понимаете, что происходит и почему.
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
