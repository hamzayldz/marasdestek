import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import { withBasePath } from "@/lib/public-path";

const homeFaqs = [
  {
    question: "Maraş Destek hangi hizmetleri sunuyor?",
    answer:
      "Ev ve iş yeri temizliği, halı yıkama, koltuk temizleme, petek temizleme, doğalgaz tesisatı, evde hemşirelik, ortaokul ve lise özel dersleri, çevirmenlik, yeminli tercümanlık, Osmanlıca transkripsiyon, e-ticaret danışmanlığı, yazılım geliştirme ve yapay zekâ otomasyonu alanlarında hizmet talebinizi ilgili sağlayıcılarla buluşturuyoruz.",
  },
  {
    question: "Hizmet ücretini nasıl öğrenebilirim?",
    answer:
      "Ücret; ihtiyacınıza, hizmet kapsamına ve sağlayıcının koşullarına göre değişir. İşe başlamadan önce kapsamı, toplam ücreti ve varsa ek maliyetleri sağlayıcıyla netleştirin.",
  },
  {
    question: "Maraş Destek hizmeti doğrudan kendisi mi veriyor?",
    answer:
      "Maraş Destek, farklı hizmet alanlarındaki talepleri bağımsız hizmet sağlayıcılarıyla buluşturan bir platform olarak tasarlanmıştır. Hizmetin kapsamı ve koşulları ilgili sağlayıcıyla belirlenir.",
  },
];

function Arrow({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`arrow ${className}`}>↗</span>;
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> GÜNLÜK HAYATIN HER ALANINDA</p>
            <h1>İyi hizmet,<br /><em>doğru yerden</em> başlar.</h1>
            <p className="hero-lede">
              Evden bakıma, iş süreçlerinden teknolojiye. İhtiyacınızı anlatın, size uygun bağımsız uzmanlarla buluşun.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/#hizmetler">
                Hizmetleri keşfet <Arrow />
              </Link>
              <a className="text-link" href="#nasil-calisir">Nasıl çalıştığımızı görün <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note">
              <span className="note-icon" aria-hidden="true">✳</span>
              <span>Tek bir ihtiyaçtan, doğru çözüme.</span>
            </div>
          </div>
          <div className="hero-art">
            <Image
              alt="Aydınlık ve düzenli modern bir yaşam alanı"
              className="hero-photo"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
              src={withBasePath("/images/hero-living.jpg")}
            />
            <div className="hero-photo-topline"><span>YAŞAM • BAKIM • TEKNOLOJİ</span><span>01 — {String(services.length).padStart(2, "0")}</span></div>
            <div className="hero-photo-caption">
              <span>İhtiyacınız ne olursa olsun</span>
              <strong>iyi bir başlangıç, doğru eşleşme.</strong>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <span>FARKLI ALANLAR. TEK ADRES.</span>
          <a href="#hizmetler">Hizmet alanlarını incele <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="services-section section-pad" id="hizmetler">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> HİZMET ALANLARIMIZ</p>
            <h2>Size bugün <em>ne</em> lazım?</h2>
          </div>
          <p>Her ihtiyacın bir uzmanı var. Aradığınız hizmeti seçin, size özel seçenekleri keşfedin.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <Link className="service-card" href={`/hizmetler/${service.slug}`} key={service.slug}>
              <div className="service-card-image">
                <Image
                  alt=""
                  aria-hidden="true"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                  src={withBasePath(service.image ?? `/images/${service.slug}.jpg`)}
                />
                <span className="service-index">0{index + 1}</span>
                <span className="service-image-arrow" aria-hidden="true"><Arrow /></span>
              </div>
              <span className="service-eyebrow">{service.eyebrow}</span>
              <h3>{service.shortName}</h3>
              <p>{service.summary}</p>
              <span className="service-card-link">Hizmeti incele <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="process-section section-pad" id="nasil-calisir">
        <div className="process-intro">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> KOLAY, AÇIK, SİZE GÖRE</p>
          <h2>İhtiyacınızı anlatın.<br /><em>Gerisini</em> birlikte bulalım.</h2>
          <p>Her hizmet farklıdır. Süreci şeffaf tutuyor, doğru beklentiyle başlamanıza yardımcı oluyoruz.</p>
          <Link className="button button-light" href="/#hizmetler">Hizmetleri keşfet <Arrow /></Link>
        </div>
        <div className="process-list">
          <article className="process-step">
            <span className="step-number">01</span>
            <div><h3>İhtiyacınızı seçin</h3><p>Size gereken hizmet alanını belirleyip beklentinizi kısaca paylaşın.</p></div>
            <span className="step-mark" aria-hidden="true">↗</span>
          </article>
          <article className="process-step">
            <span className="step-number">02</span>
            <div><h3>Seçenekleri değerlendirin</h3><p>İşin kapsamını ve sizin için önemli detayları hizmet sağlayıcıyla konuşun.</p></div>
            <span className="step-mark" aria-hidden="true">↗</span>
          </article>
          <article className="process-step">
            <span className="step-number">03</span>
            <div><h3>Koşulları netleştirin</h3><p>Ücret, zamanlama ve teslimat gibi ayrıntıları başlamadan önce teyit edin.</p></div>
            <span className="step-mark" aria-hidden="true">↗</span>
          </article>
        </div>
      </section>

      <section className="about-section section-pad" id="hakkimizda">
        <div className="about-stamp" aria-hidden="true"><span>İYİ HİZMET</span><b>✳</b><span>İYİ HİSSETTİRİR</span></div>
        <div className="about-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> MARAŞ DESTEK HAKKINDA</p>
          <h2>Her şey, doğru <em>eşleşmeyle</em> başlar.</h2>
          <p>
            Bir hizmet ararken nereden başlayacağınızı bilmek zor olabilir. Maraş Destek; ev, bakım ve iş dünyasındaki farklı ihtiyaçlarınızı ilgili bağımsız hizmet sağlayıcılarıyla buluşturmak için yola çıktı.
          </p>
          <p>Bizim için iyi bir başlangıç, beklentilerin açıkça konuşulması ve her iki tarafın da koşulları bilmesidir.</p>
          <Link className="text-link" href="/#hizmetler">Hizmet alanlarımızı inceleyin <Arrow /></Link>
        </div>
      </section>

      <section className="faq-section section-pad" id="sikca-sorulanlar">
        <div className="faq-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> MERAK EDİLENLER</p>
          <h2>Sıkça sorulan <em>sorular.</em></h2>
        </div>
        <div className="faq-list">
          {homeFaqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="closing-cta">
        <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> İLK ADIM SİZDEN</p>
        <h2>İhtiyacınız ne olursa olsun,<br /><em>buradan başlayın.</em></h2>
        <Link className="button button-light" href="/#hizmetler">Size gereken hizmeti bulun <Arrow /></Link>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Maraş Destek",
            url: "https://marasdestek.com",
            inLanguage: "tr-TR",
            description: "Farklı alanlardaki hizmet taleplerini bağımsız hizmet sağlayıcılarıyla buluşturan platform.",
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
