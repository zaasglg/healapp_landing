import { useNavigate } from "react-router-dom";

export const UserAgreementPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <header className="bg-white shadow-sm py-4 px-6 md:px-8 flex items-center justify-between sticky top-0 z-50">
                <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => navigate('/')}
                >
                    <img
                        src="/icons/logo.png"
                        alt="Здраво"
                        className="w-10 h-10 object-contain"
                    />
                    <span className="text-xl font-bold text-[#4A4A4A]">
                        Здраво
                    </span>
                </div>

                <button
                    onClick={() => navigate('/')}
                    className="text-gray-600 hover:text-[#35B9C5] font-medium transition-colors"
                >
                    На главную
                </button>
            </header>

            {/* PDF Viewer Content */}
            <main className="flex-1 w-full bg-[#525659]">
                <iframe
                    src="/documents/2_Согласие_на_обработку_персональных_данных_2.pdf"
                    className="w-full h-[calc(100vh-72px)] border-none"
                    title="Политика обработки персональных данных"
                />
            </main>
        </div>
    );
};
