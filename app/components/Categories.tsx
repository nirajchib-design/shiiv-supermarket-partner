import type { ReactNode } from "react";

type Cat = { icon: ReactNode; title: string; desc: string; tag: string };

const cats: Cat[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
        <path d="M3 2l2 20h14L21 2H3z" />
        <path d="M9 2v2a3 3 0 0 0 6 0V2" />
      </svg>
    ),
    title: "Grocery & Pantry",
    desc: "Ambient foods, condiments, oils, sauces, snacks, and staples ready for private label.",
    tag: "High Volume",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
        <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    title: "Health & Wellness",
    desc: "Vitamins, supplements, protein, collagen, and functional food products.",
    tag: "Fast Growing",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: "Beauty & Personal Care",
    desc: "Skincare, haircare, cosmetics, and body care — all private label ready.",
    tag: "High Margin",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: "Household & Cleaning",
    desc: "Cleaning products, laundry, dishwashing, and home essentials.",
    tag: "Repeat Purchase",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>
    ),
    title: "Baby & Infant",
    desc: "Baby food, personal care, and nursery products meeting Australian safety standards.",
    tag: "Premium Segment",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    title: "Pet Care",
    desc: "Pet food, treats, and accessories across dog, cat, and small animal categories.",
    tag: "Growth Category",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    title: "Beverages",
    desc: "Water, juices, functional drinks, teas, and specialty beverages.",
    tag: "High Frequency",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#C9A86A" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-4 0v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    title: "General Merchandise",
    desc: "Seasonal, stationery, kitchenware, and non-food consumer goods.",
    tag: "Broad Range",
  },
];

export default function Categories() {
  return (
    <section className="categories" id="categories">
      <div className="inner">
        <div className="section-eyebrow">Product Portfolio</div>
        <h2 className="section-h2">
          700+ Products Across<br />Every Supermarket Category
        </h2>
        <div className="gold-rule"></div>
        <p className="section-lead">
          From ambient grocery to personal care — our catalogue covers the full breadth of a supermarket ranging requirement.
        </p>
        <div className="cat-grid">
          {cats.map((c) => (
            <div key={c.title} className="cat-card">
              <div className="cat-icon">{c.icon}</div>
              <div className="cat-title">{c.title}</div>
              <div className="cat-desc">{c.desc}</div>
              <span className="cat-tag">{c.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
