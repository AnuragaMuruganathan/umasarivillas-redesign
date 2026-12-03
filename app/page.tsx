import Header from "@/components/Header";
import HeroSlideshow from "@/components/HeroSlideshow";
import RoomExplorer from "@/components/RoomExplorer";
import ResponsivePicture from "@/components/ResponsivePicture";
import FooterHeight from "@/components/FooterHeight";
import { bookingUrl, experiences, facilities, gallery, mapsUrl, navigation, reviewUrl, whatsappUrl } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero frame" id="home" aria-labelledby="hero-title">
          <HeroSlideshow />
          <div className="hero-name-band">
            <h1 id="hero-title">Umasari</h1>
            <div className="hero-intro">
              <p>Rice Terrace Villa in Tabanan, Bali</p>
              <a className="button" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay</a>
            </div>
          </div>
        </section>

        <section className="about frame section-pad" id="about" aria-labelledby="about-title">
          <div className="about-layout">
            <ResponsivePicture name="joglo-villa" alt="Rice terrace path beside a traditional Joglo villa" sizes="(max-width: 700px) 100vw, 55vw" />
            <div className="about-copy">
              <h2 id="about-title">Bali, at a slower pace</h2>
              <p>Stay among Tabanan’s rice terraces, where Balinese hospitality and the rhythms of nature shape each day.</p>
              <ul className="about-facts">
                <li><strong>20 rooms</strong><span>Traditional houses and contemporary suites</span></li>
                <li><strong>Tabanan</strong><span>Rice fields, river, and tropical gardens</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="villas frame section-pad" id="villas" aria-labelledby="villas-title">
          <div className="section-heading">
            <h2 id="villas-title">Find your villa</h2>
            <p>Five room types, each with a furnished terrace and a semi-open bathroom.</p>
          </div>
          <RoomExplorer />
        </section>

        <section className="facilities frame section-pad" id="facilities" aria-labelledby="facilities-title">
          <div className="facilities-layout">
            <div className="facility-intro">
              <h2 id="facilities-title">Space to unwind</h2>
              <ResponsivePicture name="yoga-hall" alt="Yoga class in Umasari's open-air hall" sizes="(max-width: 700px) 100vw, 25vw" />
            </div>
            <ResponsivePicture name="riverside-pool" alt="Riverside infinity pool among the palms" className="facility-main-image" sizes="(max-width: 700px) 100vw, 38vw" />
            <div className="facility-list">
              {facilities.map((facility) => (
                <article key={facility.name}>
                  <h3>{facility.name}</h3>
                  <p>{facility.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="dining frame" id="dining" aria-labelledby="dining-title">
          <ResponsivePicture name="welcome" alt="Open-air Riverside Restaurant with timber furnishings" sizes="(max-width: 700px) 100vw, 58vw" />
          <div className="dining-copy">
            <h2 id="dining-title">Riverside dining</h2>
            <p>Fresh local ingredients and rich Balinese flavours, served in an open-air restaurant beside the river.</p>
            <ul>
              <li>Local ingredients</li>
              <li>Open-air river setting</li>
            </ul>
            <a className="button" href={`${whatsappUrl}&text=${encodeURIComponent("Hello Umasari, I would like to reserve a table at Riverside Restaurant.")}`} target="_blank" rel="noreferrer">Reserve a table</a>
          </div>
        </section>

        <section className="experiences frame section-pad" id="experiences" aria-labelledby="experiences-title">
          <div className="section-heading">
            <h2 id="experiences-title">Experience Bali</h2>
            <p>On-site activities that bring local culture, food, and movement into your stay.</p>
          </div>
          <div className="experience-rail">
            {experiences.map((experience) => (
              <article className="experience-card" key={experience.name}>
                <ResponsivePicture name={experience.image} alt={experience.name} sizes="(max-width: 700px) 50vw, 30vw" />
                <h3>{experience.name}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery frame section-pad" id="gallery" aria-labelledby="gallery-title">
          <div className="section-heading">
            <h2 id="gallery-title">Around Umasari</h2>
            <p>Rice terraces, timber interiors, tropical gardens, and quiet water.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item) => (
              <ResponsivePicture key={`${item.image}-${item.className}`} name={item.image} alt={item.alt} className={item.className} sizes="(max-width: 700px) 50vw, 40vw" />
            ))}
          </div>
        </section>

        <section className="reviews frame section-pad" id="reviews" aria-labelledby="reviews-title">
          <div className="review-layout">
            <div className="review-copy">
              <h2 id="reviews-title">Words of delight</h2>
              <blockquote>“The view from the hotel is wonderful and peaceful.”</blockquote>
              <p>Roving67851064541</p>
              <a className="text-link" href={reviewUrl} target="_blank" rel="noreferrer">Write a review</a>
            </div>
            <ResponsivePicture name="hero-rice" alt="Umasari pool glowing beside the rice terraces at dusk" sizes="(max-width: 700px) 100vw, 50vw" />
          </div>
        </section>

        <section className="contact frame" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <h2 id="contact-title">Find your way here</h2>
            <address>Dusun Umabian, Desa Peken<br />Marga, Tabanan, Bali</address>
            <div className="contact-details">
              <a href="tel:+6282237731818">+62 822 3773 1818</a>
              <a href="mailto:bali@umasarivilla.com">bali@umasarivilla.com</a>
            </div>
            <div className="contact-actions">
              <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              <a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
            </div>
          </div>
          <ResponsivePicture name="hero-pool" alt="Umasari's pool and tropical gardens in daylight" sizes="(max-width: 700px) 100vw, 50vw" />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="footer-wordmark" href="#home">Umasari</a>
            <p>Rice Terrace Villa, Tabanan</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.slice(1, 5).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="footer-social">
            <a href="https://www.facebook.com/umasarivillabali" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/umasaririceterracevilla/" target="_blank" rel="noreferrer">Instagram</a>
            <a href={reviewUrl} target="_blank" rel="noreferrer">TripAdvisor</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Umasari Rice Terrace Villa</p>
          <p>Managed by Agata Hospitality Management</p>
        </div>
      </footer>
      <FooterHeight />
    </>
  );
}
