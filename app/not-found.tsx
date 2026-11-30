import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow"><span className="eyebrow-line" /> 404 — SAYFA BULUNAMADI</p>
      <h1>Bu sayfa burada <em>yok.</em></h1>
      <p>Aradığınız içerik taşınmış veya kaldırılmış olabilir. Hizmet alanlarına göz atarak devam edin.</p>
      <Link className="button button-dark" href="/#hizmetler">Hizmetleri keşfet <span className="arrow" aria-hidden="true">↗</span></Link>
    </section>
  );
}
