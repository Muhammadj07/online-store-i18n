"use client"

import { Search, MapPin, Check } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const regions = [
  { name: "Душанбе", count: 8 },
  { name: "Худжанд", count: 14 },
  { name: "Бохтар", count: 2 },
  { name: "Турсунзаде", count: 1 },
  { name: "Истаравшан", count: null },
  { name: "Пянджакент", count: 3 },
  { name: "Исфара", count: null },
  { name: "Восеъ", count: null },
  { name: "Гарм", count: null },
]

const categories = [
  { name: "IT специалист", count: 8 },
  { name: "Юрист", count: 14 },
  { name: "Продажи, розничная торговля", count: 2 },
  { name: "Административный персонал", count: 1 },
  { name: "Маркетинг, реклама, дизайн", count: null },
  { name: "Hr, кадры", count: 3 },
  { name: "Охрана, безопасность", count: null },
  { name: "Бухгалтерия, финансы", count: null },
  { name: "Руководители", count: null },
  { name: "Транспорт, логистика, склад", count: null },
]

const jobs = [
  {
    id: 1,
    title: "Торговый представитель",
    experience: "Опыт от 1 года",
    location: "Душанбе",
    description:
      "Супервайзер отдела продаж, Душанбе и РРП! О компании: Мы — развивающийся производитель туалетного и хозяйственного мыла",
  },
  {
    id: 2,
    title: "Мерчандайзер",
    experience: "Опыт не нужен",
    location: "Душанбе",
    description:
      "Полный рабочий день. О компании: Мы - крупнейшая дистрибуционная компания в Таджикистане, с многолетним опытом на рынке",
  },
  {
    id: 3,
    title: "Бухгалтер",
    experience: "Опыт от 3 года",
    location: "Душанбе",
    description:
      "Нужен сотрудник в бухгалтерию, Душанбе и РРП. О компании: Мы крупнейшая дистрибуционная компания в Таджикистане",
  },
  {
    id: 4,
    title: "Супервайзер",
    experience: "Опыт от 1 года",
    location: "Душанбе",
    description:
      "Супервайзер отдела продаж, Душанбе и РРП. О компании: Мы крупнейшая дистрибуционная компания в Таджикистане",
  },
]

export default function JobBoardPage() {
  const [selectedRegions, setSelectedRegions] = useState(["Душанбе"])
  const [selectedCategories, setSelectedCategories] = useState([])

  const toggleRegion = (name: string) => {
    setSelectedRegions((prev) =>
      prev.includes(name) ? prev.filter((r) => r !== name) : [...prev, name]
    )
  }

  const toggleCategory = (name: string) => {
    setSelectedCategories((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 flex flex-col lg:flex-row">
      <aside className="w-full lg:w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Регионы</h2>
          <div className="space-y-3">
            {regions.map(({ name, count }) => (
              <label
                key={name}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleRegion(name)}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                      selectedRegions.includes(name)
                        ? "bg-amber-500 border-amber-500"
                        : "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                    }`}
                  >
                    {selectedRegions.includes(name) && (
                      <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    )}
                  </button>
                  <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-200">
                    {name}
                  </span>
                </div>
                {count !== null && (
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{count}</span>
                )}
              </label>
            ))}
          </div>
        </div>

        <div className="border-t-4 border-amber-500 w-16 mb-6"></div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Категории</h2>
          <div className="space-y-3">
            {categories.map(({ name, count }) => (
              <label
                key={name}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleCategory(name)}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                      selectedCategories.includes(name)
                        ? "bg-amber-500 border-amber-500"
                        : "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                    }`}
                  >
                    {selectedCategories.includes(name) && (
                      <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    )}
                  </button>
                  <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 text-sm transition-colors duration-200">
                    {name}
                  </span>
                </div>
                {count !== null && (
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{count}</span>
                )}
              </label>
            ))}
          </div>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 sm:mb-8">Вакансии</h1>

          <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row items-center gap-4">
            <input
              type="text"
              placeholder="Введите вакансию"
              className="flex-grow px-5 py-3.5 sm:px-6 sm:py-4 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 pr-14 sm:pr-16 transition-colors duration-300"
            />
            <button className="w-14 h-14 sm:w-16 sm:h-16 bg-amber-500 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-200 flex-shrink-0">
              <Search className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
          </div>

          <div className="space-y-5 sm:space-y-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <span className="inline-block px-3.5 py-1.5 sm:px-4 sm:py-2 bg-gray-900 dark:bg-gray-700 text-white dark:text-gray-200 text-xs sm:text-sm rounded-full transition-colors duration-200">
                    {job.experience}
                  </span>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-gray-400 dark:text-gray-500">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-xs sm:text-sm">{job.location}</span>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2.5 sm:mb-3">{job.title}</h2>

                <p className="text-gray-600 dark:text-gray-400 mb-5 sm:mb-6 leading-relaxed text-sm sm:text-base">{job.description}</p>

                <div className="flex flex-col xs:flex-row gap-3">
                  <Link
                    href={"/super"}
                    className="px-6 py-2.5 sm:px-8 sm:py-3 bg-amber-500 text-white font-medium rounded-full hover:bg-amber-600 transition-colors duration-200 text-center"
                  >
                    Подробнее
                  </Link>
                  <button className="px-6 py-2.5 sm:px-8 sm:py-3 border-2 border-amber-500 text-amber-500 dark:text-amber-400 font-medium rounded-full hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors duration-200">
                    Подать заявку
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}