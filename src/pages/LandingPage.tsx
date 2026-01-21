import { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
import {
  HeroSection,
  IntroSection,
  DiarySection,
  DynamicsSection,
  RouteSheetSection,
  OrganizationFeaturesSection,
  HowToStartSection,
  DownloadSection,
  AuthSection,
  Footer,
  CookieConsent,
} from "../components/landing";

export const LandingPage = () => {
  // const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<
    "relative" | "caregiver" | null
  >(null);
  const nextSectionRef = useRef<HTMLElement>(null);

  // Блокировка скролла пока роль не выбрана + автоскролл наверх
  useEffect(() => {
    if (!selectedRole) {
      document.body.style.overflow = "hidden";

      // Скроллим наверх если роль не выбрана
      window.scrollTo({ top: 0, behavior: "smooth" });

      // Добавляем обработчик для предотвращения скролла
      const preventScroll = (e: Event) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };

      window.addEventListener("scroll", preventScroll, { passive: false });
      window.addEventListener("wheel", preventScroll, { passive: false });
      window.addEventListener("touchmove", preventScroll, { passive: false });

      return () => {
        window.removeEventListener("scroll", preventScroll);
        window.removeEventListener("wheel", preventScroll);
        window.removeEventListener("touchmove", preventScroll);
      };
    } else {
      document.body.style.overflow = "auto";
    }

    // Очистка при размонтировании компонента
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedRole]);

  const handleRoleSelect = (role: "relative" | "caregiver") => {
    setSelectedRole(role);
    // Плавный скролл к следующей секции
    setTimeout(() => {
      nextSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleLogin = () => {
    // Navigation is handled in AuthSection
  };

  const handleRegister = () => {
    // Navigation is handled in AuthSection
  };

  return (
    <div className="min-h-screen bg-white">
      <HeroSection
        selectedRole={selectedRole}
        onRoleSelect={handleRoleSelect}
      />

      <IntroSection ref={nextSectionRef} selectedRole={selectedRole} />

      <DiarySection selectedRole={selectedRole} />

      <DynamicsSection selectedRole={selectedRole} />

      <RouteSheetSection selectedRole={selectedRole} />

      {selectedRole === "caregiver" && <OrganizationFeaturesSection />}

      <HowToStartSection selectedRole={selectedRole} />

      <DownloadSection />

      <AuthSection
        onLogin={handleLogin}
        onRegister={handleRegister}
        selectedRole={selectedRole}
      />

      <Footer />

      <CookieConsent />
    </div>
  );
};
