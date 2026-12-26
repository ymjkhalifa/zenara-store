
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';


export function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <p>INTRODUCING A NEW EXPRESSION OF AFRICAN STYLE</p>
    </div>
  );
}

const collections = [
  {
    name: 'Women',
    description: 'Modern silhouettes. Timeless expression.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
    id: 'women',
  },
  {
    name: 'Men',
    description: 'Refined essentials for every occasion.',
    image: '/images/colllection-men.avif',
    id: 'men',
  },
  {
    name: 'Accessories',
    description: 'The details that make the difference.',
    image: '/images/collection-accessories.jpg',
    id: 'accessories',
  },
];

export function CollectionSection() {
  return (
    <section className="collections-section section-padding" id="collections">
      <div className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE ZÉNARA</span>
          <h2>Find your expression.</h2>
        </div>
        <a href="#new-arrivals" className="text-link">
          Discover all <ArrowUpRight size={16} />
        </a>
      </div>

 <div className="collection-grid">
  {collections.map((collection) => (
    <Link
      to={`/${collection.id}`}
      className="collection-card"
      key={collection.name}
      id={collection.id}
    >
      <img
        src={collection.image}
        alt={`${collection.name} fashion collection`}
      />

      <div className="collection-overlay">
        <div>
          <h3>{collection.name}</h3>
          <p>{collection.description}</p>
        </div>

        <span className="collection-arrow">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </Link>
  ))}
</div>
    </section>
  );
}




export function NewArrivals() {
  return (
    <section className="new-arrivals-section coming-soon-section" id="new-arrivals">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE NEXT EXPRESSION</span>
          <h2>Something extraordinary is coming.</h2>
          <p className="section-description">
            A new perspective on fashion. A new expression of ZÉNARA.
          </p>
        </div>
      </div>

      <div className="coming-soon-grid">
        <div className="coming-soon-card">
          <img
            src="/images/coming-soon-men.png"
            alt="ZÉNARA upcoming men's fashion collection"
          />
          <div className="coming-soon-overlay">
            <span>01 — THE COLLECTION</span>
            <h3>MEN</h3>
            <p>COMING SOON</p>
          </div>
        </div>

        <div className="coming-soon-card">
          <img
            src="/images/coming-soon-women.jpg"
            alt="ZÉNARA upcoming women's fashion collection"
          />
          <div className="coming-soon-overlay">
            <span>02 — THE COLLECTION</span>
            <h3>WOMEN</h3>
            <p>COMING SOON</p>
          </div>
        </div>
      </div>

      <div className="coming-soon-footer">
        <h3>BEYOND THE ORDINARY.</h3>
        <p>THE NEXT EXPRESSION OF ZÉNARA IS ON ITS WAY.</p>
      </div>
    </section>
  );
}


export function BrandStory() {
  return (
    <section className="brand-story-section" id="story">
      <div className="story-image">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85"
          alt="Contemporary African-inspired fashion editorial"
        />
      </div>

      <div className="story-content">
        <span className="eyebrow">THE ZÉNARA PERSPECTIVE</span>
        <h2>Our roots shape our perspective. Our perspective shapes our style.</h2>
        <p>
          We believe fashion is more than what you wear. It is identity,
          expression and the stories we carry. ZÉNARA brings contemporary
          design together with the richness of cultural influence.
        </p>
        <a href="#editorial" className="dark-button">
          Discover our story <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}

export function EditorialCampaign() {
  return (
    <section className="editorial-section" id="editorial">
      <img
        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=2000&q=90"
        alt="ZÉNARA editorial campaign"
      />

      <div className="editorial-overlay">
        <span className="eyebrow">A NEW EXPRESSION</span>
        <h2>Culture in every detail.</h2>
        <p>Discover a collection shaped by identity and designed for everywhere.</p>
        <a href="#new-arrivals" className="light-button">
          Explore the collection <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section className="newsletter-section">
      <span className="eyebrow">STAY IN THE KNOW</span>
      <h2>A little ZÉNARA in your inbox.</h2>
      <p>Be first to discover new collections, stories and updates.</p>

      <form
        className="newsletter-form"
        onSubmit={(event) => event.preventDefault()}
      >
        <input
          type="email"
          placeholder="Your email address"
          aria-label="Your email address"
          required
        />
        <button type="submit">Subscribe <ArrowRight size={16} /></button>
      </form>
      <small>By subscribing, you agree to receive updates from ZÉNARA.</small>
    </section>
  );
}
