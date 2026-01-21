type RouteSheetSectionProps = {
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
            strokeWidth={3}
            d="M5 13l4 4L19 7"
        />
    </svg>
);

export const RouteSheetSection = ({ selectedRole }: RouteSheetSectionProps) => {
    const caregiverBenefits = [
        "Понятный план на день",
        "Ничего не забывается",
        "Легко добавить комментарий к задаче"
    ];

    const relativeBenefits = [
        "Какие задачи поставлены",
        "Что уже выполнено",
        "Комментарии к задачам",
        "Когда и кем это сделано"
    ];

    const taskExamples = [
        "Утренняя гигиена",
        "Завтрак",
        "Прогулка",
        "Игра в шахматы"
    ];

    return (
        <section className="relative overflow-visible z-30">
            <div className="container mx-auto px-4 pt-12 pb-12">
                <h2 className="block lg:hidden text-3xl md:text-4xl lg:text-5xl font-black text-[#4A4A4A] mb-6 leading-tight text-left">
                    Маршрутный лист ухода
                </h2>
                <p className="block lg:hidden text-lg md:text-xl text-[#4A4A4A] leading-relaxed font-sans mb-6 text-left">
                    {selectedRole === "caregiver"
                        ? "В приложении вы видите конкретный список задач по уходу и отмечаете выполнение по ходу работы."
                        : "Маршрутный лист — это список конкретных задач для сиделки. Вы сами указываете, что нужно сделать."}
                </p>
            </div>
            <div className="bg-center lg:bg-top bg-cover bg-no-repeat bg-[url('/icons/s_2.svg')] lg:bg-none lg:bg-[#35B9C5] py-12 lg:py-0">
                <div className="container mx-auto px-4 relative">
                    {/* Декоративные календари */}
                    <img
                        src="/icons/calendar.png"
                        alt=""
                        className="absolute -top-8 md:-top-16 left-0 w-16 h-16 md:w-40 md:h-40 object-contain rotate-12 animate-float-slow z-0 blur-[2px]"
                    />
                    <img
                        src="/icons/calendar.png"
                        alt=""
                        className="hidden md:block absolute bottom-0 left-0 md:left-[2%] w-16 h-16 md:w-32 md:h-32 object-contain rotate-6 animate-float-medium z-0"
                    />
                    {/* Этот календарь мешал на мобильном, скрываем его до md и двигаем правее на desktop */}
                    <img
                        src="/icons/calendar.png"
                        alt=""
                        className="absolute bottom-[100%] hidden md:block lg:bottom-[30%] left-[40%] lg:left-[45%] w-20 h-20 md:w-36 md:h-36 object-contain -rotate-6 animate-float-fast z-0"
                    />
                    <img
                        src="/icons/calendar.png"
                        alt=""
                        className="absolute -top-12 right-[2%] w-16 h-16 md:w-36 md:h-36 object-contain  rotate-12 animate-float-medium hidden md:block z-0"
                    />
                    <img
                        src="/icons/calendar.png"
                        alt=""
                        className="absolute bottom-[20%] right-[2%] w-14 h-14 md:w-36 md:h-36 object-contain -rotate-3 animate-float-slow hidden md:block z-0"
                    />

                    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-16 w-8/12 lg:max-w-6xl lg:mx-auto pt-2 md:pt-6">
                        {/* Левая часть с текстом */}
                        <div className="z-10 relative py-4 flex-1 order-1 lg:order-1 text-lef">
                            <h2 className="hidden lg:block text-3xl md:text-4xl lg:text-5xl font-black text-[#4A4A4A] mb-6 leading-tight text-left">
                                Маршрутный лист ухода
                            </h2>
                            <p className="hidden lg:block text-lg md:text-xl text-[#4A4A4A] leading-relaxed font-sans mb-6 text-left">
                                {selectedRole === "caregiver"
                                    ? "В приложении вы видите конкретный список задач по уходу и отмечаете выполнение по ходу работы."
                                    : "Маршрутный лист — это список конкретных задач для сиделки. Вы сами указываете, что нужно сделать."}
                            </p>

                            <div className="mb-4">
                                <h3 className="text-xl md:text-2xl font-bold text-[#4A4A4A] mb-2">
                                    {selectedRole === "caregiver" ? "Плюсы:" : "В приложении видно:"}
                                </h3>
                                <ul className="space-y-1">
                                    {(selectedRole === "caregiver" ? caregiverBenefits : relativeBenefits).map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center gap-3 justify-start"
                                        >
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/30 flex items-center justify-center">
                                                <CheckIcon />
                                            </div>
                                            <span className="text-lg text-[#4A4A4A] font-medium">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-xl md:text-2xl font-bold text-[#4A4A4A] mb-4">
                                    Примеры задач:
                                </h3>
                                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
                                    {taskExamples.map((tag, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-center bg-white rounded-xl py-3 px-4 text-center shadow-sm text-[#4A4A4A] font-medium"
                                        >
                                            {tag}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Правая часть с телефоном */}
                        <div className="hidden lg:flex justify-center z-10 flex-1 order-2 lg:order-2 ">
                            <div className="relative">
                                <img
                                    src="/icons/phone-3.png"
                                    alt="Маршрутный лист в приложении"
                                    className="w-auto md:w-80 lg:w-[400px] h-auto object-contain drop-shadow-2xl -mt-32 md:-mt-32 lg:-mt-32"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
