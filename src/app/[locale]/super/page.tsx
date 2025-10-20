"use client";

import Link from "next/link";

export default function JobDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6 md:p-12 max-w-5xl mx-auto dark:bg-gray-800 dark:text-gray-100">
      <h1 className="text-4xl font-bold mb-8">Торговый представитель</h1>

      <p className="mb-4 font-semibold dark:text-gray-300">Полный рабочий день</p>

      <section className="mb-6 leading-relaxed whitespace-pre-line">
        <p>О компании:</p>
        <p>
          Мы — развивающийся производитель туалетного и хозяйственного мыла, а также стирального порошка.
          Наша цель — предоставлять клиентам высококачественную продукцию, которая делает их жизнь комфортнее и чище.
          Присоединяйтесь к нашей команде и внесите свой вклад в успех компании!
        </p>
        <p>Мы ищем энергичного и целеустремленного руководителя! Присоединяйтесь к нашей команде и достигайте новых высот вместе с нами, если вы обладаете следующими качествами:</p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li className="dark:text-gray-300">Лидерские навыки и умение мотивировать команду.</li>
          <li className="dark:text-gray-300">Стратегическое мышление и аналитические навыки.</li>
          <li className="dark:text-gray-300">Ответственность и организованность.</li>
          <li className="dark:text-gray-300">Способность быстро принимать решения и решать проблемы.</li>
          <li className="dark:text-gray-300">Ориентация на результат и клиентский сервис.</li>
          <li className="dark:text-gray-300">Целеустремленность и нацеленность на результат.</li>
          <li className="dark:text-gray-300">Готовность работать в условиях высокой конкуренции.</li>
        </ul>
        <p>Мы ожидаем от кандидата:</p>
        <ul className="list-disc list-inside mb-4 space-y-1">
          <li className="dark:text-gray-300">Опыт работы в должности супервайзера или руководителя отдела продаж от 2 лет.</li>
          <li className="dark:text-gray-300">Успешный опыт управления командой и достижения высоких результатов в продажах.</li>
          <li className="dark:text-gray-300">Знание рынка Душанбе и РРП и понимание специфики работы на высококонкурентном рынке.</li>
          <li className="dark:text-gray-300">Отличные коммуникативные и переговорные навыки.</li>
          <li className="dark:text-gray-300">Умение анализировать данные и разрабатывать стратегии для увеличения продаж.</li>
          <li className="dark:text-gray-300">Готовность к интенсивной работе и решению сложных задач.</li>
        </ul>
        <p>Важно:</p>
        <p>
          Работа на данной позиции требует высокой целеустремленности и готовности к работе в условиях высокой конкуренции.
          Мы ищем людей, нацеленных на результат и готовых к вызовам.
        </p>
        <p>Основные обязанности:</p>
        <ul className="list-disc list-inside mb-6 space-y-1">
          <li className="dark:text-gray-300">Руководство и координация работы команды торговых представителей, отвечающих за определенную территорию в Душанбе и РРП</li>
          <li className="dark:text-gray-300">Постановка целей и задач для сотрудников, контроль их выполнения.</li>
          <li className="dark:text-gray-300">Управление и поддержка команды, развитие их профессиональных навыков</li>
          <li className="dark:text-gray-300">Разработка и внедрение эффективных стратегий продаж.</li>
          <li className="dark:text-gray-300">Ведение переговоров с ключевыми клиентами и партнерами.</li>
          <li className="dark:text-gray-300">Анализ продаж и рыночных тенденций, подготовка отчетов для руководства.</li>
          <li className="dark:text-gray-300">Обеспечение высокого уровня клиентского сервиса.</li>
          <li className="dark:text-gray-300">Контроль за выполнением планов продаж и достижением ключевых показателей эфективности (KPI).</li>
          <li className="dark:text-gray-300">Управление складскими запасами и координация с отделом логистики.</li>
        </ul>
        <p>Мы предлагаем:</p>
        <ul className="list-disc list-inside space-y-1">
          <li className="dark:text-gray-300">Зарплату и бонусы выше средней в РТ</li>
          <li className="dark:text-gray-300">Достижимые планы продаж и налаженную инфраструктуру</li>
          <li className="dark:text-gray-300">Возможности для профессионального роста</li>
          <li className="dark:text-gray-300">Корпоративные мероприятия и тренинги.</li>
          <li className="dark:text-gray-300">Программы мотивации и поощрения для лучших сотрудников.</li>
          <li className="dark:text-gray-300">Компенсация транспортных расходов и мобильной связи.</li>
          <li className="dark:text-gray-300">Поддержка и наставничество со стороны опытных коллег.</li>
          <li className="dark:text-gray-300">Современные инструменты и ресурсы для эффективной работы.</li>
        </ul>
      </section>

      <h2 className="text-3xl font-bold mt-12 mb-6">Другие вакансии</h2>
      <Link href="/infos" className="inline-block text-amber-500 hover:underline dark:text-amber-400">
        Вернуться к списку вакансий
      </Link>
    </div>
  );
}