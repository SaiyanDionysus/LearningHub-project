import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Section } from "../types/section";
import { api } from "../services/api";
import { clsx } from "../utils/clsx";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronDown,
  ZoomIn,
} from "lucide-react";

const SectionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [section, setSection] = useState<Section | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [expandedSteps, setExpandedSteps] = useState<number[]>([0]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadSection(parseInt(id));
    }
  }, [id]);

  const loadSection = async (sectionId: number) => {
    try {
      const data = await api.getSectionById(sectionId);
      setSection(data);
      setExpandedSteps([0]);
    } catch (error) {
      console.error("Error loading section:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleStep = (index: number) => {
    setExpandedSteps((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const markStepCompleted = (index: number) => {
    if (!completedSteps.includes(index)) {
      setCompletedSteps((prev) => [...prev, index]);
    }
  };

  const markStepIncomplete = (index: number) => {
    setCompletedSteps((prev) => prev.filter((i) => i !== index));
  };

  const navigateToStep = (index: number) => {
    setCurrentStep(index);
    if (!expandedSteps.includes(index)) {
      setExpandedSteps((prev) => [...prev, index]);
    }
    setTimeout(() => {
      const element = document.getElementById(`step-${index}`);
      element?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Загружаем раздел...</p>
        </div>
      </div>
    );
  }

  if (!section) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Раздел не найден
          </h2>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold transition-all duration-300 hover:from-blue-600 hover:to-purple-700 hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Вернуться к разделам
          </button>
        </div>
      </div>
    );
  }

  const ImageViewer: React.FC<{ src: string; alt: string }> = ({
    src,
    alt,
  }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const imageUrl = src.startsWith("http")
      ? src
      : `http://localhost:8080${src}`;

    return (
      <div className="relative group">
        {isLoading && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        )}

        {hasError ? (
          <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">🖼️</div>
              <p>Изображение не найдено</p>
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-lg border border-gray-200">
            <img
              src={imageUrl}
              alt={alt}
              className={`w-full h-auto transition-opacity duration-300 ${
                isLoading ? "opacity-0" : "opacity-100"
              }`}
              onLoad={() => {
                setIsLoading(false);
                setHasError(false);
              }}
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
            />
            <button
              onClick={() => setSelectedImage(imageUrl)}
              className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>
        )}
        <p className="text-sm text-gray-500 mt-2 text-center">{alt}</p>
      </div>
    );
  };

  const progress =
    section.items.length > 0
      ? (completedSteps.length / section.items.length) * 100
      : 0;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {" "}
      {/* Изменили здесь */}
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 flex-shrink-0">
        {" "}
        {/* Добавили flex-shrink-0 */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate("/")}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Назад к разделам</span>
            </button>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                {completedSteps.length} из {section.items.length} завершено
              </div>
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content - теперь с прокруткой */}
      <div className="flex-1 overflow-y-auto">
        {" "}
        {/* Добавили этот контейнер */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Section Header */}
          <div
            className={`bg-gradient-to-br ${section.gradient} rounded-2xl p-8 text-white mb-8 animate-fade-in`}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="text-4xl bg-white/20 p-4 rounded-2xl">
                {section.icon}
              </div>
              <div>
                <h1 className="text-3xl font-bold">{section.title}</h1>
                <p className="text-white/80 mt-2">{section.description}</p>
              </div>
            </div>
          </div>

          {/* Progress Navigation */}
          <div className="bg-white/80 backdrop-blur-md border border-white/20 rounded-2xl p-6 mb-8">
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {section.items.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => navigateToStep(index)}
                  className={clsx(
                    "flex items-center space-x-3 px-4 py-3 rounded-xl whitespace-nowrap transition-all duration-200",
                    currentStep === index
                      ? "bg-blue-500 text-white shadow-lg transform -translate-y-0.5"
                      : completedSteps.includes(index)
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "bg-white text-gray-700 border border-gray-200 hover:border-blue-300"
                  )}
                >
                  {completedSteps.includes(index) ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                  <span className="font-medium">{item.title}</span>
                  <ChevronRight
                    className={clsx(
                      "h-4 w-4 transition-transform",
                      currentStep === index && "rotate-90"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-4 pb-8">
            {" "}
            {/* Добавили pb-8 для отступа снизу */}
            {section.items.map((item, index) => (
              <div
                key={item.id}
                id={`step-${index}`}
                className={clsx(
                  "bg-white/80 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden transition-all duration-300",
                  expandedSteps.includes(index) ? "shadow-lg" : "shadow-sm"
                )}
              >
                {/* Step Header */}
                <button
                  onClick={() => toggleStep(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={clsx(
                        "flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm",
                        completedSteps.includes(index)
                          ? "bg-green-500 text-white"
                          : "bg-gray-200 text-gray-700"
                      )}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.type === "CHECKLIST"
                          ? "Контрольный список"
                          : "Инструкция"}
                      </p>
                    </div>
                  </div>

                  {item.type === "IMAGE" && (
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                      Изображение
                    </span>
                  )}

                  <div className="flex items-center space-x-4">
                    {item.type === "CHECKLIST" && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                        Checklist
                      </span>
                    )}

                    {completedSteps.includes(index) ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          markStepIncomplete(index);
                        }}
                        className="flex items-center space-x-2 text-green-600 hover:text-green-700"
                      >
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="text-sm font-medium">Завершено</span>
                      </button>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          markStepCompleted(index);
                        }}
                        className="flex items-center space-x-2 text-gray-400 hover:text-green-500"
                      >
                        <Circle className="h-5 w-5" />
                        <span className="text-sm font-medium">Отметить</span>
                      </button>
                    )}

                    <ChevronDown
                      className={clsx(
                        "h-5 w-5 text-gray-400 transition-transform duration-200",
                        expandedSteps.includes(index) && "rotate-180"
                      )}
                    />
                  </div>
                </button>

                {/* Step Content */}
                {expandedSteps.includes(index) && (
                  <div className="px-6 pb-6 animate-slide-in">
                    <div className="prose prose-blue max-w-none">
                      {item.type === "CHECKLIST" ? (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                          <div
                            className="text-gray-700 whitespace-pre-wrap"
                            dangerouslySetInnerHTML={{
                              __html: item.content.replace(/\n/g, "<br/>"),
                            }}
                          />
                        </div>
                      ) : item.type === "IMAGE" ? (
                        <div className="space-y-4">
                          {/* Текст описания */}
                          <div
                            className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-4"
                            dangerouslySetInnerHTML={{
                              __html: item.content.replace(/\n/g, "<br/>"),
                            }}
                          />
                          {/* Изображение */}
                          {item.imageUrl && (
                            <ImageViewer src={item.imageUrl} alt={item.title} />
                          )}
                        </div>
                      ) : (
                        <div
                          className="text-gray-700 leading-relaxed whitespace-pre-wrap"
                          dangerouslySetInnerHTML={{
                            __html: item.content.replace(/\n/g, "<br/>"),
                          }}
                        />
                      )}
                    </div>

                    {selectedImage && (
                      <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
                        <div className="relative max-w-4xl max-h-full">
                          <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
                          >
                            <span className="text-lg">✕</span>
                          </button>
                          <img
                            src={`http://localhost:8080${selectedImage}`}
                            alt="Увеличенное изображение"
                            className="max-w-full max-h-full object-contain rounded-lg"
                          />
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                      <div className="flex space-x-3">
                        {index > 0 && (
                          <button
                            onClick={() => navigateToStep(index - 1)}
                            className="px-6 py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold transition-all duration-300 hover:bg-gray-50 hover:shadow-lg transform hover:-translate-y-0.5"
                          >
                            Назад
                          </button>
                        )}

                        {index < section.items.length - 1 && (
                          <button
                            onClick={() => navigateToStep(index + 1)}
                            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold transition-all duration-300 hover:from-blue-600 hover:to-purple-700 hover:shadow-lg transform hover:-translate-y-0.5"
                          >
                            Следующий шаг
                          </button>
                        )}

                        {index === section.items.length - 1 &&
                          completedSteps.length === section.items.length && (
                            <div className="flex items-center space-x-2 text-green-600">
                              <CheckCircle2 className="h-5 w-5" />
                              <span className="font-semibold">
                                Все шаги завершены!
                              </span>
                            </div>
                          )}
                      </div>

                      {!completedSteps.includes(index) && (
                        <button
                          onClick={() => markStepCompleted(index)}
                          className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors"
                        >
                          <Circle className="h-5 w-5" />
                          <span>Отметить как выполненное</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionDetailPage;
