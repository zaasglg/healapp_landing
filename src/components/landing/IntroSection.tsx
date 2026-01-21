import { forwardRef } from "react";

type IntroSectionProps = {
    selectedRole: "relative" | "caregiver" | null;
};

export const IntroSection = forwardRef<HTMLElement, IntroSectionProps>(
    ({ selectedRole }, ref) => {
        return (
            <section ref={ref} className="py-16 md:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        {selectedRole === "caregiver" ? (
                            <>
                                <h2 className="text-4xl md:text-5xl font-bold text-[#4A4A4A] mb-6 text-left lg:text-center">
                                    Порядок в работе и доверие со стороны семьи
                                </h2>
                                <p className="text-xl text-gray-700 font-sans leading-relaxed text-left lg:text-center">
                                    Сервис <span className="font-bold text-gray-dark">Здраво</span> — простой и понятный инструмент для сиделок и организаций по уходу.
                                    <br />
                                    Он помогает работать спокойно и быть уверенным в каждом дне.
                                </p>
                            </>
                        ) : (
                            <>
                                <h2 className="text-4xl md:text-5xl font-bold text-[#4A4A4A] mb-6 text-left lg:text-center">
                                    Спокойствие за близкого — каждый день
                                </h2>
                                <p className="text-xl text-gray-700 font-sans leading-relaxed text-left lg:text-center">
                                    Сервис <span className="font-bold text-gray-dark">Здраво</span>,
                                    помогает быть уверенным, что с пожилым родителем или близким всё в
                                    порядке. Вы видите состояние, динамику и работу сиделки в одном
                                    приложении.
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </section>
        );
    }
);

IntroSection.displayName = "IntroSection";
