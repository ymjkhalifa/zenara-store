
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

import {
  AnnouncementBar,
  CollectionSection,
  NewArrivals,
  BrandStory,
  Newsletter,
} from '../components/HomeSections';

import './Home.css';

function Home() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />

      <main>
        <section className="hero-section">
          <div className="hero-image">
            <img
              src="/images/zenara-hero.png"
              alt="ZÉNARA contemporary fashion campaign featuring diverse models in tailored outfits"
            />
          </div>

          <div className="hero-content">
            <span className="eyebrow">CONTEMPORARY FASHION</span>
            <h1>Wear your story.<br />Own your expression.</h1>
            <p>
              A modern perspective on style, shaped by culture
              and created for the world.
            </p>
            <a href="#collections" className="dark-button">
              Explore the collection
              <span>→</span>
            </a>
          </div>

          <div className="hero-caption">
            <span>THE ZÉNARA EDIT</span>
            <span>CAMPAIGN 01</span>
          </div>
        </section>

        <CollectionSection />
        <NewArrivals />
        <BrandStory />
        <Newsletter />
      </main>

      <SiteFooter />
    </>
  );
}

export default Home;

