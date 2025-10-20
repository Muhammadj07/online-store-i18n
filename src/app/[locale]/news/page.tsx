import React from 'react'
import Image from 'next/image'
import imgh from '@/app/images/image 19 (1).svg'
import img7 from '@/app/images/image.svg'
import img8 from '@/app/images/image 19.svg'
import Link from 'next/link'

const NewsPage = () => {
  return (
    <div className="px-4 md:px-16 py-8 max-w-[1200px] mx-auto">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">Новости</h1>

      <div className="flex flex-col md:flex-row md:justify-between gap-8 mb-14">
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Ведущая торгово-дистрибьюторская компания
          </h2>
          <p className="text-gray-900 dark:text-gray-300 leading-relaxed">
            «КАПИТАЛ-Т» - Одна из крупнейших дистрибьюторских компаний на территории Республики Таджикистан, занимающаяся оптовой торговлей и дистрибуцией продуктов питания, парфюмерии и косметики, средств гигиены и др.
            С 2000 года компания ООО «КАПИТАЛ-Т» начала динамично развиваться, налаживаются новые партнерские взаимоотношения, растет число клиентов, улучшается материально- техническая база компании, совершенствуется программное обеспечение.
            В Компании регулярно проводится большая работа по расширению географии продаж, с целью покрытия отдаленных и труднодоступных районов республики. Меняется организационная структура, активно развивается оптовое и розничное направление продаж, происходит оптимизация работы в структуре отделов продаж и логистики. Улучшается качество дистрибьюции, что подтверждается лидирующими позициями на рынке.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center items-center">
          <Image src={imgh} alt="Компания" width={500} height={400} className="max-w-full h-auto" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
        {[img8, img7, img8].map((img, idx) => (
          <div
            key={idx}
            className="w-full h-[360px] border border-gray-300 dark:border-gray-700 rounded-lg p-4 flex flex-col hover:border-yellow-500 transition-colors duration-200"
          >
            <div className="relative w-full h-40 mb-4 rounded-md overflow-hidden">
              <Image src={img} alt={`Новость ${idx + 1}`} fill className="object-cover" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Title</h3>
            <p className="text-gray-800 dark:text-gray-400 mb-4 flex-grow">
              Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
            </p>
            <Link href="/infos" className="text-yellow-500 font-medium cursor-pointer hover:underline">
              Подробнее
            </Link>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[img8, img7, img8].map((img, idx) => (
          <div
            key={idx}
            className="w-full h-[360px] border border-gray-300 dark:border-gray-700 rounded-lg p-4 flex flex-col hover:border-yellow-500 transition-colors duration-200"
          >
            <div className="relative w-full h-40 mb-4 rounded-md overflow-hidden">
              <Image src={img} alt={`Новость ${idx + 1}`} fill className="object-cover" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Title</h3>
            <p className="text-gray-800 dark:text-gray-400 mb-4 flex-grow">
              Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
            </p>
            <Link href="/infos" className="text-yellow-500 font-medium cursor-pointer hover:underline">
              Подробнее
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NewsPage