import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IMaskInput } from 'react-imask';
import { authService } from "../../services/authService";
import { mapCaregiverTypeToAccountType } from "../../types/auth";
import type { AuthError } from "../../types/auth";

type AuthSectionProps = {
  onLogin: () => void;
  onRegister: () => void;
  selectedRole?: "relative" | "caregiver" | null;
};

type TabType = "login" | "register";
type StepType = "auth" | "profile";
type CaregiverType = "pension" | "agency" | "private" | null;

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
  passwordConfirmation: string;
}

export const AuthSection = ({
  onLogin,
  onRegister,
  selectedRole,
}: AuthSectionProps) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("login");
  const [step, setStep] = useState<StepType>("auth");
  const [selectedCaregiverType, setSelectedCaregiverType] =
    useState<CaregiverType>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>("");
  const [authenticatedPhone, setAuthenticatedPhone] = useState<string>("");

  // Form data
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    password: "",
    passwordConfirmation: "",
  });

  // Login form data
  const [loginPhone, setLoginPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Organization Profile Data
  const [orgName, setOrgName] = useState("");
  const [orgAddress, setOrgAddress] = useState("");
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const handleTabChange = (tab: TabType) => {
    if (tab !== activeTab) {
      setIsLoading(true);
      setActiveTab(tab);
      setError("");
      setStep("auth"); // Reset step on tab change
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const cleanPhone = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 11 && cleaned.startsWith("7")) {
      return cleaned.substring(1);
    }
    return cleaned;
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const cleanedPhone = cleanPhone(loginPhone);
      let response;

      if (selectedRole === "relative") {
        response = await authService.loginClient(cleanedPhone, loginPassword);
      } else {
        // caregiver or default
        response = await authService.login(cleanedPhone, loginPassword);
      }

      authService.saveToken(response.access_token);

      const { account_type } = response.user;

      if (account_type === "pansionat" || account_type === "agency") {
        window.location.href = `https://сотрудники.системыздоровья.рф/?token=${response.access_token}`;
      } else {
        onLogin();
        navigate("/home");
      }
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message || "Ошибка входа. Проверьте данные.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Валидация
    if (!formData.phone) {
      setError("Введите номер телефона");
      return;
    }

    if (!formData.password) {
      setError("Введите пароль");
      return;
    }

    if (formData.password.length < 8) {
      setError("Пароль должен содержать минимум 8 символов");
      return;
    }

    if (formData.password !== formData.passwordConfirmation) {
      setError("Пароли не совпадают");
      return;
    }

    if (!isTermsAccepted) {
      setError("Необходимо принять условия использования и политику конфиденциальности");
      return;
    }

    if (
      selectedRole === "relative" &&
      (!formData.firstName || !formData.lastName)
    ) {
      setError("Введите имя и фамилию");
      return;
    }

    if (selectedRole === "caregiver" && !selectedCaregiverType) {
      setError("Выберите тип организации");
      return;
    }

    setIsSubmitting(true);

    try {
      const cleanedPhone = cleanPhone(formData.phone);

      // Определяем account_type
      let accountType: "pansionat" | "agency" | "specialist" | "relative" | "client";

      if (selectedRole === "caregiver" && selectedCaregiverType) {
        accountType = mapCaregiverTypeToAccountType(selectedCaregiverType);
      } else {
        accountType = "client";
      }

      const registerData = {
        phone: cleanedPhone,
        password: formData.password,
        password_confirmation: formData.passwordConfirmation,
        account_type: accountType,
        ...(selectedRole === "relative" && {
          first_name: formData.firstName,
          last_name: formData.lastName,
        }),
      };

      const registerResponse = await authService.register(registerData);

      // 2. Автоматически подтверждаем код 1234
      const verifyResponse = await authService.verifyCode({
        phone: registerResponse.phone,
        code: "1234"
      });

      // 3. Сохраняем токен
      authService.saveToken(verifyResponse.access_token);

      // Если это организация (пансионат или агентство), переходим к заполнению профиля
      if (accountType === "pansionat" || accountType === "agency") {
        setAuthenticatedPhone(verifyResponse.user.phone);
        setStep("profile");
        setIsSubmitting(false); // Важно сбросить флаг загрузки
        return;
      }

      onRegister();
      navigate("/home");

    } catch (err) {
      const authError = err as AuthError;

      if (authError.errors) {
        // Собираем все ошибки валидации
        const errorMessages = Object.values(authError.errors).flat().join(", ");
        setError(errorMessages);
      } else {
        setError(authError.message || "Ошибка регистрации. Попробуйте снова.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!orgName.trim()) {
      setError("Введите название организации");
      return;
    }

    if (!orgAddress.trim()) {
      setError("Введите адрес организации");
      return;
    }

    setIsSubmitting(true);

    setIsSubmitting(true);

    try {
      await authService.updateOrganization({
        name: orgName,
        phone: authenticatedPhone || cleanPhone(formData.phone),
        address: orgAddress,
      });

      const token = authService.getToken();

      if (token) {
        window.location.href = `https://сотрудники.системыздоровья.рф/?token=${token}`;
      } else {
        onRegister();
        navigate("/home");
      }
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message || "Ошибка сохранения профиля.");
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <section className="w-full bg-white flex items-center justify-center py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Заголовок */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#4A4A4A] leading-tight text-center mb-8 md:mb-12">
            {step === "profile"
              ? "Заполнить профиль"
              : activeTab === "login"
                ? "Войдите в систему"
                : "Зарегистрируйтесь и используйте Веб-версию"}
          </h2>

          {step === "profile" && (
            <p className="text-center text-gray-500 text-lg -mt-8 mb-8">
              {selectedCaregiverType === "pension" ? "Пансионат" : "Патронажное агентство"}
            </p>
          )}

          {/* Табы - скрываем если шаг профиля */}
          {step !== "profile" && (
            <div className="flex gap-2 mb-8 bg-[#E8F4F8] p-2 rounded-2xl">
              <button
                type="button"
                onClick={() => handleTabChange("login")}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${activeTab === "login"
                  ? "bg-white text-[#35B9C5] shadow-md"
                  : "text-gray-600 hover:text-gray-800"
                  }`}
              >
                Вход
              </button>
              <button
                type="button"
                onClick={() => handleTabChange("register")}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${activeTab === "register"
                  ? "bg-white text-[#35B9C5] shadow-md"
                  : "text-gray-600 hover:text-gray-800"
                  }`}
              >
                Регистрация
              </button>
            </div>
          )}


          {/* Сообщение об ошибке */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Loader */}
          {isLoading && (
            <div className="flex justify-center items-center py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-[#E8F4F8] border-t-[#35B9C5] rounded-full animate-spin"></div>
              </div>
            </div>
          )}



          {/* Форма авторизации */}
          {!isLoading && step === "auth" && activeTab === "login" && (
            <form className="space-y-6" onSubmit={handleLoginSubmit}>
              {/* Поле номер телефона */}
              <div>
                <label className="block text-gray-600 mb-2 text-base">
                  Введите <span className="text-[#35B9C5]">номер телефона</span>
                </label>
                <IMaskInput
                  mask="+{7} (000) 000-00-00"
                  value={loginPhone}
                  onAccept={(value: string) => setLoginPhone(value)}
                  placeholder="+7 (___) ___-__-__"
                  className="w-full px-6 py-4 bg-[#E8F4F8] rounded-xl border-none outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200"
                />
              </div>

              {/* Поле Пароль */}
              <div>
                <label className="block text-gray-600 mb-2 text-base">
                  Введите пароль
                </label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-6 py-4 bg-[#E8F4F8] rounded-xl border-none outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200"
                />
              </div>

              {/* Кнопка Войти */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#35B9C5] text-white font-semibold text-lg rounded-full shadow-lg hover:bg-[#2fa8b3] hover:shadow-xl transition-all duration-300 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Вход...
                  </span>
                ) : (
                  "Войти"
                )}
              </button>

              {/* Забыли пароль */}
              <p className="text-center text-gray-600 mt-4">
                <button
                  type="button"
                  className="text-gray-700 font-medium underline hover:text-[#35B9C5] transition-colors duration-200"
                >
                  Забыли пароль?
                </button>
              </p>
            </form>
          )}

          {/* Форма регистрации */}
          {!isLoading && step === "auth" && activeTab === "register" && (
            <form className="space-y-6" onSubmit={handleRegisterSubmit}>
              {/* Выбор типа организации для caregiver */}
              {selectedRole === "caregiver" &&
                selectedCaregiverType === null && (
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-700 text-center mb-6">
                      Выберите тип вашей организации
                    </h3>
                    <div className="space-y-4">
                      {/* Пансионат */}
                      <button
                        type="button"
                        onClick={() => setSelectedCaregiverType("pension")}
                        className="w-full p-6 rounded-2xl text-left transition-all duration-300 bg-[#5FA5AD] text-white hover:bg-[#35B9C5] hover:shadow-lg"
                      >
                        <h4 className="text-2xl font-bold mb-2">Пансионат</h4>
                        <p className="text-white/90">
                          Учреждение для ухода за подопечными
                        </p>
                      </button>

                      {/* Патронажное агентство */}
                      <button
                        type="button"
                        onClick={() => setSelectedCaregiverType("agency")}
                        className="w-full p-6 rounded-2xl text-left transition-all duration-300 bg-[#5FA5AD] text-white hover:bg-[#35B9C5] hover:shadow-lg"
                      >
                        <h4 className="text-2xl font-bold mb-2">
                          Патронажное агентство
                        </h4>
                        <p className="text-white/90">
                          Агентство по предоставлению услуг ухода
                        </p>
                      </button>

                      {/* Частная сиделка */}
                      <button
                        type="button"
                        onClick={() => setSelectedCaregiverType("private")}
                        className="w-full p-6 rounded-2xl text-left transition-all duration-300 bg-[#5FA5AD] text-white hover:bg-[#35B9C5] hover:shadow-lg"
                      >
                        <h4 className="text-2xl font-bold mb-2">
                          Частная сиделка
                        </h4>
                        <p className="text-white/90">
                          Индивидуальный специалист по уходу
                        </p>
                      </button>
                    </div>
                  </div>
                )}

              {/* Поля регистрации */}
              {(selectedRole !== "caregiver" ||
                selectedCaregiverType !== null) && (
                  <>
                    {/* Кнопка "Назад" для caregiver */}
                    {selectedRole === "caregiver" &&
                      selectedCaregiverType !== null && (
                        <button
                          type="button"
                          onClick={() => setSelectedCaregiverType(null)}
                          className="flex items-center gap-2 text-gray-600 hover:text-[#35B9C5] transition-colors duration-200 mb-4"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="font-medium">
                            Назад к выбору типа организации
                          </span>
                        </button>
                      )}

                    {/* Поля Имя и Фамилия - только для relative */}
                    {selectedRole === "relative" && (
                      <>
                        <div>
                          <label className="block text-gray-600 mb-2 text-base">
                            Введите <span className="text-[#35B9C5]">имя</span>
                          </label>
                          <input
                            type="text"
                            value={formData.firstName}
                            onChange={(e) =>
                              handleInputChange("firstName", e.target.value)
                            }
                            placeholder="Ваше имя"
                            className="w-full px-6 py-4 bg-[#E8F4F8] rounded-xl border-none outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-600 mb-2 text-base">
                            Введите{" "}
                            <span className="text-[#35B9C5]">фамилию</span>
                          </label>
                          <input
                            type="text"
                            value={formData.lastName}
                            onChange={(e) =>
                              handleInputChange("lastName", e.target.value)
                            }
                            placeholder="Ваша фамилия"
                            className="w-full px-6 py-4 bg-[#E8F4F8] rounded-xl border-none outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200"
                          />
                        </div>
                      </>
                    )}

                    {/* Поле номер телефона */}
                    <div>
                      <label className="block text-gray-600 mb-2 text-base">
                        Введите{" "}
                        <span className="text-[#35B9C5]">номер телефона</span>
                      </label>
                      <IMaskInput
                        mask="+{7} (000) 000-00-00"
                        value={formData.phone}
                        onAccept={(value: string) =>
                          handleInputChange("phone", value)
                        }
                        placeholder="+7 (___) ___-__-__"
                        className="w-full px-6 py-4 bg-[#E8F4F8] rounded-xl border-none outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200"
                      />
                    </div>

                    {/* Поле Пароль */}
                    <div>
                      <label className="block text-gray-600 mb-2 text-base">
                        Придумайте пароль
                      </label>
                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) =>
                          handleInputChange("password", e.target.value)
                        }
                        placeholder="••••••••"
                        className="w-full px-6 py-4 bg-[#E8F4F8] rounded-xl border-none outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200"
                      />
                    </div>

                    {/* Поле Подтверждение пароля */}
                    <div>
                      <label className="block text-gray-600 mb-2 text-base">
                        Подтвердите пароль
                      </label>
                      <input
                        type="password"
                        value={formData.passwordConfirmation}
                        onChange={(e) =>
                          handleInputChange(
                            "passwordConfirmation",
                            e.target.value,
                          )
                        }
                        placeholder="••••••••"
                        className="w-full px-6 py-4 bg-[#E8F4F8] rounded-xl border-none outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200"
                      />
                    </div>

                    {/* Согласие с условиями (Чекбокс) */}
                    <div className="flex items-start gap-3 mt-4">
                      <div className="flex items-center h-6">
                        <input
                          id="terms"
                          type="checkbox"
                          checked={isTermsAccepted}
                          onChange={(e) => setIsTermsAccepted(e.target.checked)}
                          className="w-5 h-5 text-[#35B9C5] bg-gray-100 border-gray-300 rounded focus:ring-[#35B9C5] focus:ring-2 cursor-pointer"
                        />
                      </div>
                      <label htmlFor="terms" className="text-sm text-gray-600 select-none cursor-pointer">
                        Я согласен с{" "}
                        <a
                          href="/user-agreement"
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#35B9C5] underline hover:text-[#2fa8b3] transition-colors duration-200"
                        >
                          условиями использования
                        </a>{" "}
                        и{" "}
                        <a
                          href="/privacy-policy"
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#35B9C5] underline hover:text-[#2fa8b3] transition-colors duration-200"
                        >
                          политикой конфиденциальности
                        </a>
                      </label>
                    </div>

                    {/* Кнопка Зарегистрироваться */}
                    <button
                      type="submit"
                      disabled={isSubmitting || !isTermsAccepted}
                      className="w-full py-4 bg-[#35B9C5] text-white font-semibold text-lg rounded-full shadow-lg hover:bg-[#2fa8b3] hover:shadow-xl transition-all duration-300 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Регистрация...
                        </span>
                      ) : (
                        "Зарегистрироваться"
                      )}
                    </button>
                  </>
                )}
            </form>
          )}

          {/* Форма заполнения профиля организации */}
          {!isLoading && step === "profile" && (
            <form className="space-y-6" onSubmit={handleProfileSubmit}>
              {/* Название организации */}
              <div>
                <label className="block text-gray-600 mb-2 text-base font-bold">
                  Название организации
                </label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="Введите название организации"
                  className="w-full px-6 py-4 border border-gray-200 rounded-xl outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200 shadow-sm"
                />
              </div>

              {/* Адрес организации */}
              <div>
                <label className="block text-gray-600 mb-2 text-base font-bold">
                  Адрес организации
                </label>
                <textarea
                  value={orgAddress}
                  onChange={(e) => setOrgAddress(e.target.value)}
                  placeholder="Введите адрес места нахождения организации"
                  rows={4}
                  className="w-full px-6 py-4 border border-gray-200 rounded-xl outline-none text-gray-700 text-lg focus:ring-2 focus:ring-[#35B9C5] transition-all duration-200 resize-none shadow-sm"
                />
              </div>

              {/* Кнопка Сохранить */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#35B9C5] text-white font-bold text-lg rounded-full shadow-lg hover:bg-[#2fa8b3] hover:shadow-xl transition-all duration-300 mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Сохранение...
                  </span>
                ) : (
                  "Сохранить профиль"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
