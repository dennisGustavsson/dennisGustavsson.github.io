import { useRef, useState } from "react";
import useEmail from "./assets/hooks/useEmailHook";
import portraitWithCat from "./assets/2609120404.jpg";
import tattooPortrait from "./assets/2609120627 1.jpg";
import monochromePortrait from "./assets/2609120642.jpg";
import studioPortraitOne from "./assets/CapCatOne 163.jpg";
import studioPortraitTwo from "./assets/CapCatOne 227 1.jpg";
import studioPortraitThree from "./assets/CapCatOne0035.jpg";
import "./style/photography.css";

const photographs = [
  {
    src: portraitWithCat,
    alt: "Porträtt av tatuerad man som håller i en katt",
  },
  {
    src: tattooPortrait,
    alt: "Porträtt av kvinna med tatueringar i färg",
  },
  {
    src: monochromePortrait,
    alt: "Svartvitt närporträtt av rakad kvinna",
  },
  {
    src: studioPortraitOne,
    alt: "Svartvitt porträtt av en man i studio",
  },
  {
    src: studioPortraitTwo,
    alt: "Svartvitt porträtt av en man med skuggspel",
  },
  {
    src: studioPortraitThree,
    alt: "Porträtt av vit hund mot ljus bakgrund",
  },
];

function PhotographyPage() {
  const email = useEmail("ZGVubmlzZ3VzdGF2c3Nvbjg3QGdtYWlsLmNvbQ==");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const menuButtonRef = useRef(null);
  const lightboxRef = useRef(null);

  const handleMenuKeyDown = (event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  };

  return (
    <div className="photography">
      <header className="site-header" id="top" onKeyDown={handleMenuKeyDown}>
        <h1 className="site-title"><span>Dennis</span>{" "}<span>Gustavsson</span></h1>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? "Stäng" : "Meny"}</span>
          <span className="menu-icon" aria-hidden="true"><span></span><span></span></span>
        </button>
        <nav id="site-nav" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Huvudmeny">
          <a href="#fotografier" onClick={() => setMenuOpen(false)}>Fotografier</a>
          <a href="#om" onClick={() => setMenuOpen(false)}>Om</a>
          <a href="#kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a>
        </nav>
      </header>

      <main>
        <p className="hero">Porträttfotografi med editorial känsla.</p>

        <section className="work section-wrap" id="fotografier" aria-labelledby="work-title">
          <h2 id="work-title">Fotografier</h2>
          {photographs.length > 0 ? (
            <div className="photo-grid">
              {photographs.map((photo) => (
                <figure key={photo.src}>
                  <button
                    className="photo-button"
                    type="button"
                    aria-label={`Visa större bild: ${photo.alt}`}
                    onClick={() => {
                      setSelectedPhoto(photo);
                      lightboxRef.current.showModal();
                    }}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </button>
                  {photo.caption && <figcaption>{photo.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : (
            <div className="work-placeholder">
              <p>Bildgalleri kommer snart.</p>
            </div>
          )}
        </section>

        <section className="about section-wrap" id="om" aria-labelledby="about-title">
          <h2 id="about-title">Om</h2>
          <div className="about-copy">
            <p>
              Jag heter Dennis och skapar porträtt med inspiration från modets
              bildvärld. Min ambition är att ta med den redaktionella känslan
              in i personliga porträtt, där du får stå i centrum.
            </p>
            <p>
              Min bakgrund som retuschör inom reklam och mode, där jag
              bland annat har arbetat med Vogue, har format mitt öga för ljus, detaljer
              och det som gör en bild levande.
            </p>
          </div>
        </section>

        <section className="contact section-wrap" id="kontakt" aria-labelledby="contact-title">
          <h2 id="contact-title">Kontakt</h2>
          <div>
            <p>Har du en idé eller vill du veta mer om en fotografering? Hör gärna av dig.</p>
            {email && <a className="contact-link" href={`mailto:${email}`}>Skriv till mig</a>}
          </div>
        </section>
      </main>

      <dialog
        ref={lightboxRef}
        className="lightbox"
        aria-label="Förstorad bild"
        onClose={() => setSelectedPhoto(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            lightboxRef.current.close();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            lightboxRef.current.close();
          }
        }}
      >
        <button
          className="lightbox-close"
          type="button"
          aria-label="Stäng bilden"
          onClick={() => lightboxRef.current.close()}
        >
          <span aria-hidden="true">&times;</span>
        </button>
        {selectedPhoto && <img src={selectedPhoto.src} alt={selectedPhoto.alt} />}
      </dialog>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Dennis Gustavsson</span>
        <a href="/dev/">Utvecklarportfolio</a>
      </footer>
    </div>
  );
}

export default PhotographyPage;
