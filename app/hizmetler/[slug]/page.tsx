import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceBySlug, services } from "@/lib/services";
import { withBasePath } from "@/lib/public-path";

const siteUrl = "https://marasdestek.com";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const title = service.name;
  return {
    title,
    description: service.summary,
    keywords: service.keywords,
    alternates: { canonical: `/hizmetler/${service.slug}` },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: `${siteUrl}/hizmetler/${service.slug}`,
      siteName: "Maraş Destek",
      title,
      description: service.summary,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.description,
      serviceType: service.shortName,
      provider: {
        "@type": "Organization",
        name: "Maraş Destek",
        url: siteUrl,
      },
      url: `${siteUrl}/hizmetler/${service.slug}`,
      inLanguage: "tr-TR",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Hizmetler", item: `${siteUrl}/#hizmetler` },
        { "@type": "ListItem", position: 3, name: service.shortName, item: `${siteUrl}/hizmetler/${service.slug}` },
      ],
    },
  ];

  const relatedServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <div className="breadcrumb-wrap">
        <nav aria-label="İçerik yolu" className="breadcrumb">
          <Link href="/">Ana sayfa</Link><span aria-hidden="true">/</span>
          <Link href="/#hizmetler">Hizmetler</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{service.shortName}</span>
        </nav>
      </div>
      <section className="service-hero">
        <div className="service-hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> {service.eyebrow.toLocaleUpperCase("tr-TR")}</p>
          <h1>{service.name}<em> için doğru başlangıç.</em></h1>
          <p>{service.summary}</p>
          <div className="service-hero-actions">
            <Link className="button button-dark" href="#hizmet-detaylari">
              Hizmet detaylarını incele <span className="arrow" aria-hidden="true">↓</span>
            </Link>
            <Link className="service-hero-link" href="#sikca-sorulanlar">Sık sorulan sorular</Link>
          </div>
        </div>
        <div className="service-hero-visual">
          <Image
            alt=""
            aria-hidden="true"
            className="service-hero-photo"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 45vw"
            src={withBasePath(service.image ?? `/images/${service.slug}.jpg`)}
          />
          <span className="service-photo-shade" />
          <div className="service-visual-topline">
            <span className="visual-brand"><span aria-hidden="true">✳</span> HİZMET ALANI</span>
            <span className="visual-index">{String(services.findIndex((item) => item.slug === service.slug) + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
          </div>
          <div className="visual-info-card">
            <span>DOĞRU UZMANLA</span>
            <strong>{service.shortName}</strong>
            <span>İHTİYACINIZA GÖRE EŞLEŞME</span>
          </div>
        </div>
      </section>
      <section className="service-content section-pad" id="hizmet-detaylari">
        <div className="service-main-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> HİZMET HAKKINDA</p>
          <h2>İhtiyacınızı <em>anlayarak</em> başlayalım.</h2>
          <p>{service.description}</p>
          <div className="service-benefits">
            {service.benefits.map((benefit, index) => (
              <div className="benefit-row" key={benefit}>
                <span>0{index + 1}</span><p>{benefit}</p><b aria-hidden="true">↗</b>
              </div>
            ))}
          </div>
        </div>
        <aside className="service-note">
          <span className="note-icon" aria-hidden="true">✳</span>
          <p className="eyebrow">ÖNCE NETLİK</p>
          <h3>Koşulları başlamadan konuşun.</h3>
          <p>Hizmet kapsamını, ücretlendirmeyi, zamanlamayı ve sağlayıcının yetkinliklerini işe başlamadan önce doğrudan teyit edin.</p>
          <Link href="/#nasil-calisir">Süreci incele <span aria-hidden="true">→</span></Link>
        </aside>
      </section>
      <section className="service-detail-section">
        <div className="section-pad">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> HİZMETİN KAPSAMI</p>
              <h2>{service.shortName} <em>hakkında bilmeniz gerekenler.</em></h2>
            </div>
            <p>İhtiyacınızı doğru tarif etmek, hizmet kapsamını ve beklentileri baştan netleştirmeyi kolaylaştırır.</p>
          </div>
          <div className="service-detail-grid">
            {service.details.map((detail, index) => (
              <article className="service-detail-card" key={detail.title}>
                <span className="detail-card-index">0{index + 1}</span>
                <h3>{detail.title}</h3>
                <p>{detail.description}</p>
                <ul>
                  {detail.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="pricing-section section-pad">
        <div className="pricing-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> ÜCRETİ ETKİLEYENLER</p>
          <h2>Fiyat, <em>kapsam</em> netleşince belirlenir.</h2>
          <p>Bu hizmet için sabit bir ücret belirtilmemiştir. Talep öncesinde aşağıdaki başlıkları sağlayıcıyla konuşup yazılı teklif isteyin.</p>
        </div>
        <ul className="pricing-list">
          {service.pricingFactors.map((factor, index) => (
            <li key={factor}><span>0{index + 1}</span><p>{factor}</p><b aria-hidden="true">↗</b></li>
          ))}
        </ul>
      </section>
      <section className="service-steps-section">
        <div className="section-pad">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" /> ÜÇ KÜÇÜK ADIM</p><h2>Nasıl <em>ilerliyoruz?</em></h2></div>
            <p>Hizmet alanına göre ayrıntılar değişebilir; başlangıç her zaman ihtiyacınızı anlamak.</p>
          </div>
          <div className="service-steps">
            {service.steps.map((step, index) => (
              <article className="service-step" key={step}>
                <span>0{index + 1}</span><p>{step}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="service-faq-section section-pad" id="sikca-sorulanlar">
        <div className="faq-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> {service.shortName.toLocaleUpperCase("tr-TR")}</p>
          <h2>Sıkça sorulan <em>sorular.</em></h2>
        </div>
        <div className="faq-list">
          {service.faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="related-section section-pad">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line" /> DİĞER HİZMETLER</p><h2>Başka bir konuda <em>destek?</em></h2></div>
          <Link className="text-link" href="/#hizmetler">Tüm hizmetleri görün <span aria-hidden="true">→</span></Link>
        </div>
        <div className="related-grid">
          {relatedServices.map((item) => (
            <Link className="related-card" href={`/hizmetler/${item.slug}`} key={item.slug}>
              <span>{item.eyebrow}</span><strong>{item.shortName}</strong><b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
      </section>
      <section className="closing-cta">
        <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> {service.shortName.toLocaleUpperCase("tr-TR")}</p>
        <h2>İlk adım, ihtiyacınızı<br /><em>anlatmak.</em></h2>
        <Link className="button button-light" href="/#hizmetler">Diğer hizmetleri keşfet <span className="arrow" aria-hidden="true">↗</span></Link>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
