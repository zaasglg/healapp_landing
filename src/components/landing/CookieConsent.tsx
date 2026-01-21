import { useState, useEffect } from "react";

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Проверяем, было ли уже дано согласие
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      // Показываем с небольшой задержкой для плавности
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 p-4 md:p-6 transition-transform duration-500 ease-in-out transform translate-y-0 animate-slide-up">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-gray-600 text-sm md:text-base text-center md:text-left flex-1">
          <p>
            Продолжая использовать сайт, Вы даете согласие ООО «Системы
            Здоровья» (ИНН 9731159868) на обработку файлов cookies и
            пользовательских данных, собираемых посредством агрегаторов
            статистики посетителей веб-сайтов, в целях ведения статистики
            посещений сайта в соответствии с{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#35B9C5] font-medium hover:underline"
            >
              Политикой обработки персональных данных.
            </a>
            .
          </p>
        </div>

        <button
          onClick={handleAccept}
          className="bg-[#35B9C5] text-white font-semibold py-2.5 px-8 rounded-full shadow-md hover:bg-[#2fa8b3] transition-all duration-300 min-w-[140px] whitespace-nowrap"
        >
          Согласен
        </button>
      </div>
    </div>
  );
};
