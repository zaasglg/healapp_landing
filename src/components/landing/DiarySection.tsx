type DiarySectionProps = {
    selectedRole: "relative" | "caregiver" | null;
};

const CheckIcon = () => (
    <svg
        className="w-4 h-4 text-white"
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

export const DiarySection = ({ selectedRole }: DiarySectionProps) => {
    const caregiverBenefits = [
        "Делать короткие записи",
        "Добавлять комментарии по состоянию",
        "Объяснять изменения простыми словами"
    ];

    const relativeBenefits = [
        "Основные показатели",
        "Ежедневные наблюдения",
        "Комментарии по состоянию",
        "Историю записей по дням"
    ];

    return (
        <section className="bg-center bg-cover bg-no-repeat bg-[url('/icons/f_m.svg')] lg:bg-none lg:bg-[#35B9C5] pb-24 lg:pb-0">
            <div className="container mx-auto px-4 relative">
                {/* Декоративные книги */}
                <img
                    src="/icons/book.png"
                    alt=""
                    className="absolute -top-12 left-[5%] w-16 h-16 md:w-24 md:h-24 object-contain opacity-90 -rotate-12 animate-float-slow z-0"
                />
                {/* <img
                    src="/icons/book.png"
                    alt=""
                    className="absolute -bottom-24 left-0 md:left-0 size-20 md:size-32 object-contain -rotate-45 animate-float-medium z-0"
                /> */}
                <img
                    src="/icons/book.png"
                    alt=""
                    className="hidden md:block absolute top-[-65%] lg:top-auto lg:bottom-[30%] right-[4%] lg:right-auto lg:left-[42%] w-20 h-20 md:w-24 md:h-24 object-contain -rotate-6 animate-float-fast z-0"
                />
                <img
                    src="/icons/book.png"
                    alt=""
                    className="absolute -top-8 right-[5%] w-10 h-10 md:w-24 md:h-24 object-contain rotate-12 animate-float-medium hidden md:block z-0"
                />
                <img
                    src="/icons/book.png"
                    alt=""
                    className="absolute bottom-[15%] right-[2%] w-8 h-8 md:w-24 md:h-24 object-contain -rotate-3 animate-float-slow hidden md:block z-0"
                />

                <div className="grid grid-cols-4 lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto py-8 md:py-12">
                    {/* Левая часть с текстом */}
                    <div className="col-span-3 lg:col-span-1 z-10 relative py-4">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#4A4A4A] mb-4 md:mb-6">
                            Что такое дневник здоровья
                        </h2>

                        {selectedRole === "caregiver" ? (
                            <>
                                <p className="text-base md:text-lg text-[#4A4A4A] leading-relaxed mb-6 md:mb-8">
                                    Дневник здоровья — это удобный журнал в приложении.
                                    <br />
                                    В нём можно фиксировать показатели подопечных.
                                </p>

                                <p className="text-base md:text-lg font-semibold text-[#4A4A4A] mb-4">
                                    Вы можете:
                                </p>

                                {/* Список преимуществ для сиделки */}
                                <div className="space-y-1 md:space-y-1 mb-6 md:mb-8">
                                    {caregiverBenefits.map((item, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <div className="w-6 h-6 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                <CheckIcon />
                                            </div>
                                            <span className="text-base md:text-lg text-[#4A4A4A]">
                                                {item}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <p className="text-base md:text-lg font-semibold text-[#4A4A4A]">
                                    Без сложных форм и лишней писанины.
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="text-base md:text-lg text-[#4A4A4A] leading-relaxed mb-6 md:mb-8">
                                    Дневник здоровья — это удобный журнал в приложении. В нём
                                    собирается вся информация о состоянии близкого.
                                </p>

                                {/* Список преимуществ для родственника */}
                                <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                                    {relativeBenefits.map((item, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <div className="w-6 h-6 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                <CheckIcon />
                                            </div>
                                            <span className="text-base md:text-lg text-[#4A4A4A]">
                                                {item}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <p className="text-base md:text-lg font-semibold text-[#4A4A4A]">
                                    Всё собрано в одном месте, без тетрадей и звонков.
                                </p>
                            </>
                        )}
                    </div>

                    {/* Правая часть с телефоном - выходит за пределы фона */}
                    <div className="hidden lg:flex justify-center lg:justify-end relative z-10">
                        <div className="relative">
                            <img
                                src="/icons/phone.png"
                                alt="Приложение дневник здоровья"
                                className="w-56 md:w-72 lg:w-96 h-auto object-contain drop-shadow-2xl -mt-24 md:-mt-32 lg:-mt-48 -mb-24 md:-mb-32 lg:-mb-48"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
