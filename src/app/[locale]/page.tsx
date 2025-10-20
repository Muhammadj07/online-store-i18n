import React from 'react';
import img1 from '@/app/images/image 9.svg';
import img2 from '@/app/images/menu.svg';
import img3 from '@/app/images/unsplash_nbRgZltoOck.svg';
import img01 from '@/app/images/unsplash_nC6CyrVBtkU.svg';
import img02 from '@/app/images/unsplash_U2BI3GMnSSE.svg';
import img03 from '@/app/images/unsplash_pYlBAu3de0w.svg';
import img04 from '@/app/images/Frame 1261154792.svg';
import img05 from '@/app/images/Image Placeholder.svg';
import img06 from '@/app/images/Group 2.svg';
import img07 from '@/app/images/Frame 1261154819.svg';
import img08 from '@/app/images/Frame 1261154821.svg';
import img09 from '@/app/images/Frame 1261154823.svg';
import img7 from '@/app/images/image.svg';
import img8 from '@/app/images/image 19.svg';
import foter from '@/app/images/foter.svg';
import { Map, Hand, User, Users, Bus, Home } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import '../globals.css';

const Page = () => {
  const t = useTranslations("HomePage");

  return (
    <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6">
      <div
        className="relative mt-5 w-full h-[500px] sm:h-[600px] bg-cover bg-center rounded-xl overflow-hidden"
        style={{ backgroundImage: `url(${img3.src})` }}
      >
        <div className="absolute inset-0 bg-opacity-60 flex flex-col items-center justify-center text-white px-4 sm:px-6">
          <h1 className="text-4xl sm:text-6xl md:text-[70px] font-extrabold drop-shadow-lg mb-2 text-center">
            {t("title")}
          </h1>
          <div className="w-14 h-1 bg-yellow-500 rounded mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg font-medium max-w-xl text-center mb-6 sm:mb-8">
            Надежный партнер для успешного роста вашего бизнеса
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-10 justify-center">
            <a href="#contact">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 sm:px-6 sm:py-2.5 rounded-full font-semibold transition duration-200">
                Стать партнером
              </button>
            </a>
            <button className="border border-yellow-500 hover:bg-yellow-600 hover:text-white text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded-full font-semibold transition duration-200">
              Связаться с нами
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 justify-center text-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-extrabold drop-shadow-lg">9500</h2>
              <p className="text-sm font-light mt-1">
                Общая клиентская база <br />
                <span className="text-xs font-thin">включая HoReCa</span>
              </p>
            </div>
            <div className="sm:border-l sm:border-white/40 sm:pl-10 pt-4 sm:pt-0">
              <h2 className="text-4xl sm:text-5xl font-extrabold drop-shadow-lg">8250</h2>
              <p className="text-sm font-light mt-1">Активная клиентская база</p>
            </div>
          </div>
        </div>
      </div>

      <section className="py-10 sm:py-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">О нас</h1>
        <div className="h-1 w-16 bg-yellow-500 mx-auto mb-6 rounded"></div>
        <p className="text-center text-gray-800 dark:text-gray-200 max-w-3xl mx-auto mb-10 sm:mb-12 px-2">
          Мы ведущая торгово-дистрибьюторская компания, специализирующаяся на импорте и реализации широкой категории товаров по всему Таджикистану.
        </p>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-10">
          <div className="space-y-8">
            <div>
              <h2 className="text-yellow-600 font-semibold text-xl mb-3">Ценности</h2>
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 text-gray-700 dark:text-gray-300 shadow-sm">
                Стремление к качественному обслуживанию, укрепление доверия клиентов и постоянное развитие. Мы гордимся своей репутацией лидера и надёжного партнёра, который способствует доступности лучших товаров для бизнеса и населения Таджикистана.
              </div>
            </div>

            <div>
              <h2 className="text-yellow-600 font-semibold text-xl mb-3">Цели</h2>
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
                <ul className="space-y-3 text-gray-800 dark:text-gray-200">
                  {['Открытие РЦБ в ГБАО', 'Расширение портфеля', 'Улучшить сервис обслуживания'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-gray-600 dark:text-gray-400">
                  На сегодняшний день компания «Капитал-Т» – современная, динамично развивающаяся компания с большим потенциалом и перспективами.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-[600px] mx-auto">
            <Image
              src={img02}
              alt="Office"
              width={600}
              height={300}
              className="rounded-xl shadow-md col-span-2 object-cover"
            />
            <Image
              src={img03}
              alt="Team"
              width={300}
              height={200}
              className="rounded-xl shadow-md object-cover"
            />
            <Image
              src={img01}
              alt="Warehouse"
              width={300}
              height={200}
              className="rounded-xl shadow-md object-cover"
            />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap justify-center gap-6 sm:gap-8 my-14">
        <div className="w-full max-w-[600px]">
          <Image src={img04} alt="Placeholder 1" width={600} height={300} className="w-full h-auto" />
        </div>
        <div className="w-full max-w-[600px]">
          <Image src={img05} alt="Placeholder 2" width={600} height={300} className="w-full h-auto" />
        </div>
      </div>

      <section className="py-8">
        <h1 className="font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white text-center mb-8">
          Карта покрытия
        </h1>
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10">
          <div className="text-center text-sm sm:text-base max-w-[80px] text-gray-900 dark:text-gray-200">
            <h2 className="text-lg sm:text-xl font-medium">2170 АКБ</h2>
            <h2 className="text-lg sm:text-xl font-medium">2110 АКБ</h2>
          </div>
          <div className="text-center text-sm sm:text-base max-w-[80px] text-gray-900 dark:text-gray-200">
            <h2 className="text-lg sm:text-xl font-medium">5860 АКБ</h2>
            <h2 className="text-lg sm:text-xl font-medium">6700 АКБ</h2>
          </div>
          <div className="text-center text-sm sm:text-base max-w-[80px] text-gray-900 dark:text-gray-200">
            <h2 className="text-lg sm:text-xl font-medium">220 АКБ</h2>
            <h2 className="text-lg sm:text-xl font-medium">360</h2>
          </div>
          <div className="w-[400px] h-[400px] sm:w-[480px] sm:h-[480px] relative">
            <Image
              src={img06}
              alt="Coverage map"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <h1 className="font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white text-center mb-10">
          Инфраструктура
        </h1>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 mb-10">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-[22px] w-full sm:max-w-[500px] h-[180px] flex flex-col items-center justify-center space-y-3 p-6">
            <Home size={40} className="text-gray-700 dark:text-gray-300" />
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white">15 000 кв.м</h2>
            <p className="text-gray-600 dark:text-gray-400 text-center">площадь складов</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-[22px] w-full sm:max-w-[500px] h-[180px] flex flex-col items-center justify-center space-y-3 p-6">
            <Bus size={40} className="text-gray-700 dark:text-gray-300" />
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white">70 авто</h2>
            <p className="text-gray-600 dark:text-gray-400 text-center">в нашем автопарке</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6">
          {[
            { Icon: Users, title: '8 000+', desc: 'постоянных клиентов' },
            { Icon: Hand, title: '5+', desc: 'эксклюзивных контрактов' },
            { Icon: Map, title: '47+', desc: 'регионов охвата' },
          ].map(({ Icon, title, desc }, idx) => (
            <div
              key={idx}
              className="bg-gray-100 dark:bg-gray-800 rounded-[22px] w-full sm:max-w-[320px] h-[140px] flex flex-col items-center justify-center space-y-2 p-5"
            >
              <Icon size={32} className="text-gray-700 dark:text-gray-300" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="bg-[#111827] rounded-[22px] p-6 sm:p-8">
          <h1 className="font-bold text-3xl sm:text-4xl text-white text-center mb-6">
            Партнеры и клиенты
          </h1>
          <p className="text-white mb-8 text-center max-w-3xl mx-auto px-2">
            В нашем портфеле всемирно известные бренды, продукция которых успешно продвигается на нашем рынке. Основные категории товаров: продукты питания и гигиенические средства.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {[img07, img08, img09].map((img, idx) => (
              <div key={idx} className="w-[180px] h-[100px] relative">
                <Image src={img} alt={`Партнер ${idx + 1}`} fill className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <h1 className="font-bold text-3xl sm:text-4xl text-center text-gray-900 dark:text-white mb-10">
          Новости
        </h1>
        <div className="flex flex-wrap justify-center gap-6">
          {[img8, img7, img8].map((img, idx) => (
            <div
              key={idx}
              className="w-full max-w-[360px] h-[360px] border border-gray-300 dark:border-gray-600 rounded-lg p-4 flex flex-col hover:border-yellow-500 transition-colors duration-200 bg-white dark:bg-gray-800"
            >
              <div className="relative w-full h-40 mb-4">
                <Image src={img} alt={`Новость ${idx + 1}`} fill className="rounded-md object-cover" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Title</h3>
              <p className="text-gray-800 dark:text-gray-300 mb-4 flex-grow">
                Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
              </p>
              <p className="text-yellow-500 font-medium cursor-pointer hover:underline">
                Подробнее
              </p>
            </div>
          ))}
        </div>
      </section>

      <div id="contact" className="w-11/12 mx-auto flex flex-col sm:flex-row gap-8 bg-gray-200 dark:bg-gray-800 p-8 rounded-lg">
        <div className="flex flex-col gap-4 flex-1">
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">Стать партнёром</h1>
          <input
            type="text"
            placeholder="Имя фамилия"
            className="p-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Название компании"
            className="p-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Email"
            className="p-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Телефон"
            className="p-3 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="mt-4 bg-[#1E293B] text-white py-3 rounded-[60px]">Отправить</button>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <Image src={foter} alt="footer image" className="max-w-full h-auto rounded" />
        </div>
      </div>
    </div>
  );
};

export default Page;