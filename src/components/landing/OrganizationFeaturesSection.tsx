const CheckIcon = () => (
    <svg
        className="w-3 h-3 text-[#35B9C5]"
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

export const OrganizationFeaturesSection = () => {
    const boardingHouseFeatures = [
        "Создание расписания пансионата",
        "Самостоятельное создание карточки подопечного и дневника",
        "Добавление сотрудников в приложение организации",
        "Постановка задач конкретным сотрудникам по конкретному подопечному в маршрутном листе"
    ];

    const patronageAgencyFeatures = [
        "Самостоятельное создание карточки подопечного и дневника",
        "Добавление сотрудников в приложение организации",
        "Постановка задач конкретным сотрудникам по конкретному подопечному в маршрутном листе"
    ];

    return (
        <section className="py-12 md:py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#4A4A4A] text-center mb-10 md:mb-16">
                    Дополнительные функции для организаций
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
                    {/* Карточка Пансионат */}
                    <div className="bg-[#F8F9FA] rounded-2xl p-6 md:p-8 shadow-sm">
                        <h3 className="text-2xl md:text-3xl font-bold text-[#4A4A4A] mb-6 text-center">
                            Пансионат
                        </h3>
                        <ul className="space-y-3">
                            {boardingHouseFeatures.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full bg-[#35B9C5]/20 flex items-center justify-center">
                                        <CheckIcon />
                                    </div>
                                    <span className="text-base text-[#4A4A4A] leading-relaxed">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Карточка Патронажное агентство */}
                    <div className="bg-[#F8F9FA] rounded-2xl p-6 md:p-8 shadow-sm">
                        <h3 className="text-2xl md:text-3xl font-bold text-[#4A4A4A] mb-6 text-center">
                            Патронажное агентство
                        </h3>
                        <ul className="space-y-3">
                            {patronageAgencyFeatures.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full bg-[#35B9C5]/20 flex items-center justify-center">
                                        <CheckIcon />
                                    </div>
                                    <span className="text-base text-[#4A4A4A] leading-relaxed">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
