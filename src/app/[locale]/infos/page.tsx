import React from 'react'
import Image from 'next/image'
import imghh from '@/app/images/image 19 (2).svg'
import img7 from '@/app/images/image.svg'
import img8 from '@/app/images/image 19.svg'
import Link from 'next/link'

const Infoss = () => {
  const containerStyle = {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '20px',
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 20,
    marginTop: 40,
  }

  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: 8,
    padding: 16,
    display: 'flex',
    flexDirection: 'column',
    transition: 'border-color 0.3s',
    cursor: 'pointer',
  }

  const imageWrapperStyle = {
    position: 'relative',
    width: '100%',
    height: 160,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 16,
  }

  const headingStyle = {
    fontSize: '2rem',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 24,
  }

  const subheadingStyle = {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 8,
  }

  const paragraphStyle = {
    fontSize: '1rem',
    lineHeight: 1.6,
    marginBottom: 16,
  }

  return (
    <>
      <style>{`
        .card:hover {
          border-color: #facc15;
        }
      `}</style>

      <div style={containerStyle}>
        <Image src={imghh} width={1200} height={500} alt="Компания" />
        <h1 style={headingStyle}>Ведущая торгово-дистрибьюторская компания</h1>

        <section>
          <h4 style={subheadingStyle}>О компании</h4>
          <p style={paragraphStyle}>
            «КАПИТАЛ-Т» - Одна из крупнейших дистрибьюторских компаний на территории Республики Таджикистан, занимающаяся оптовой торговлей и дистрибуцией продуктов питания, парфюмерии и косметики, средств гигиены и др.
          </p>
          <p style={{ ...paragraphStyle, fontWeight: '700' }}>
            С 2000 года компания ООО «КАПИТАЛ-Т» начала динамично развиваться, налаживаются новые партнерские взаимоотношения, растет число клиентов, улучшается материально- техническая база компании, совершенствуется программное обеспечение.
          </p>
          <p style={paragraphStyle}>
            В Компании регулярно проводится большая работа по расширению географии продаж, с целью покрытия отдаленных и труднодоступных районов республики. Меняется организационная структура, активно развивается оптовое и розничное направление продаж, происходит оптимизация работы в структуре отделов продаж и логистики. Улучшается качество дистрибьюции, что подтверждается лидирующими позициями на рынке.
          </p>
        </section>

        <section>
          <h3 style={subheadingStyle}>Ценности</h3>
          <p style={paragraphStyle}>
            Стремление к качественному обслуживанию, укрепление доверия клиентов и постоянное развитие. Мы гордимся своей репутацией лидера и надёжного партнёра, который способствует доступности лучших товаров для бизнеса и населения Таджикистана.
          </p>
        </section>

        <section>
          <h3 style={subheadingStyle}>Цели</h3>
          <ul style={{ ...paragraphStyle, paddingLeft: 20 }}>
            <li>Открытие РЦБ в ГБАО</li>
            <li>Расширение портфеля</li>
            <li>Улучшить сервис обслуживания</li>
            <li>На сегодняшний день компания «Капитал-Т» – современная, динамично развивающаяся компания с большим потенциалом и перспективами.</li>
          </ul>
        </section>

        <div style={gridStyle}>
          {[img8, img7, img8].map((img, idx) => (
            <div key={idx} className="card" style={cardStyle}>
              <div style={imageWrapperStyle}>
                <Image src={img} alt={`Новость ${idx + 1}`} fill style={{ objectFit: 'cover' }} />
              </div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: 8 }}>Title</h3>
              <p style={{ flexGrow: 1, marginBottom: 16, fontSize: '1rem', color: '#333' }}>
                Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
              </p>
              <Link href="/infos" style={{ color: '#facc15', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>
                Подробнее
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Infoss
