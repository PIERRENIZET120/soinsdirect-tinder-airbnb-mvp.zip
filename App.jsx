import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, X, Star, MapPin, Filter, Calendar, Euro, Users } from "lucide-react";

const CATEGORIES = [
  "Soins à domicile",
  "Artisans",
  "Coaching",
  "Bien-être",
  "Services ménagers",
  "Freelance Tech",
  "Expériences locales",
];

const MOCK_ITEMS = [
  {
    id: "p1",
    title: "Infirmière diplômée — soins à domicile",
    category: "Soins à domicile",
    city: "Liège",
    price: 60,
    unit: "visite",
    rating: 4.9,
    reviews: 132,
    tags: ["pansements", "injections", "post-op"],
    photo: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?q=80&w=1600&auto=format&fit=crop",
    availability: "Aujourd'hui 17:00–20:00",
    blurb: "15 ans d'expérience. Intervention rapide, coordination avec votre médecin.",
  },
  {
    id: "p2",
    title: "Plombier chauffagiste — urgences 24/7",
    category: "Artisans",
    city: "Bruxelles",
    price: 85,
    unit: "h",
    rating: 4.7,
    reviews: 201,
    tags: ["chaudière", "fuite", "entretien"],
    photo: "https://images.unsplash.com/photo-1581093458791-9d09f49b1f83?q=80&w=1600&auto=format&fit=crop",
    availability: "Demain 08:00–12:00",
    blurb: "Intervention en 2h en moyenne, pièces garanties, devis transparent.",
  },
  {
    id: "p3",
    title: "Coach carrière & productivité (premium)",
    category: "Coaching",
    city: "Namur",
    price: 120,
    unit: "session",
    rating: 5.0,
    reviews: 56,
    tags: ["dirigeants", "transition", "focus"],
    photo: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1600&auto=format&fit=crop",
    availability: "Lun–Ven, 9:00–18:00",
    blurb: "Méthode en 6 semaines. ROI mesurable, plan d'action personnalisé.",
  },
  {
    id: "p4",
    title: "Massage sportif & récupération",
    category: "Bien-être",
    city: "Anvers",
    price: 70,
    unit: "h",
    rating: 4.8,
    reviews: 88,
    tags: ["deep tissue", "sport", "récup"],
    photo: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=1600&auto=format&fit=crop",
    availability: "Ce week-end",
    blurb: "Idéal avant/après compétition. Déplacement possible à domicile.",
  },
  {
    id: "p5",
    title: "Développeur IA no-code — automatisations PME",
    category: "Freelance Tech",
    city: "Gand",
    price: 95,
    unit: "h",
    rating: 4.9,
    reviews: 74,
    tags: ["Zapier", "ChatGPT", "CRM"],
    photo: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1600&auto=format&fit=crop",
    availability: "Sous 72h",
    blurb: "Réduit 40% de tâches répétitives en 30 jours. Offres packagées.",
  },
  {
    id: "p6",
    title: "Aide ménagère vérifiée",
    category: "Services ménagers",
    city: "Charleroi",
    price: 22,
    unit: "h",
    rating: 4.6,
    reviews: 310,
    tags: ["titres-services", "repas léger", "repassage"],
    photo: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop",
    availability: "Tous les mercredis",
    blurb: "Fiable et ponctuelle. Matériel écologique sur demande.",
  },
  {
    id: "p7",
    title: "Guide privé — Bruges gourmande",
    category: "Expériences locales",
    city: "Bruges",
    price: 55,
    unit: "pers",
    rating: 4.8,
    reviews: 142,
    tags: ["chocolat", "bières", "histoire"],
    photo: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop",
    availability: "Sam–Dim",
    blurb: "Parcours secret hors des foules, dégustations incluses.",
  },
];

function classNames(...c) {
  return c.filter(Boolean).join(" ");
}

export default function App() {
  const [tab, setTab] = useState("browse"); // browse | swipe
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState(200);
  const [likes, setLikes] = useState([]);
  const [dismissed, setDismissed] = useState([]);

  const visible = useMemo(() => {
    return MOCK_ITEMS.filter((it) => {
      const matchQ = q
        ? it.title.toLowerCase().includes(q.toLowerCase()) ||
          it.tags.join(" ").toLowerCase().includes(q.toLowerCase())
        : true;
      const matchCity = city ? it.city.toLowerCase().includes(city.toLowerCase()) : true;
      const matchCat = category ? it.category === category : true;
      const matchPrice = it.price <= maxPrice;
      return matchQ && matchCity && matchCat && matchPrice;
    }).filter((it) => !dismissed.includes(it.id));
  }, [q, city, category, maxPrice, dismissed]);

  const topCard = visible[0];

  const onLike = (id) => {
    setLikes((s) => Array.from(new Set([...s, id])));
    setDismissed((s) => Array.from(new Set([...s, id])));
  };

  const onSkip = (id) => setDismissed((s) => Array.from(new Set([...s, id])));
  const onReset = () => {
    setLikes([]);
    setDismissed([]);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="text-2xl font-bold tracking-tight">SoinsDirect</div>
          <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 border hidden sm:inline">MVP • Tinder x Airbnb</span>
          <div className="ml-auto flex gap-2">
            <button
              onClick={() => setTab("browse")}
              className={classNames(
                "px-3 py-1.5 rounded-full text-sm border",
                tab === "browse" ? "bg-black text-white" : "bg-white"
              )}
            >
              Parcourir
            </button>
            <button
              onClick={() => setTab("swipe")}
              className={classNames(
                "px-3 py-1.5 rounded-full text-sm border",
                tab === "swipe" ? "bg-black text-white" : "bg-white"
              )}
            >
              Swipe
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 pt-5">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          <label className="md:col-span-2 flex items-center gap-2 bg-white rounded-2xl border px-3 py-2">
            <Search className="w-4 h-4" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un service, ex: injection, massage, fuite…"
              className="w-full outline-none text-sm"
            />
          </label>
          <label className="flex items-center gap-2 bg-white rounded-2xl border px-3 py-2">
            <MapPin className="w-4 h-4" />
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ville / code postal"
              className="w-full outline-none text-sm"
            />
          </label>
          <label className="flex items-center gap-2 bg-white rounded-2xl border px-3 py-2">
            <Filter className="w-4 h-4" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-transparent text-sm"
            >
              <option value="">Catégorie</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 bg-white rounded-2xl border px-3 py-2">
            <Euro className="w-4 h-4" />
            <input
              type="range"
              min={10}
              max={200}
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="text-sm w-16 text-right">≤ {maxPrice}€</div>
          </label>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {tab === "browse" ? (
          <BrowseGrid items={visible} onLike={onLike} likes={likes} />
        ) : (
          <SwipeDeck item={topCard} onLike={onLike} onSkip={onSkip} onReset={onReset} likes={likes} />
        )}
      </main>

      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-neutral-500 flex flex-col md:flex-row gap-2 md:gap-6 items-center">
          <div>© {new Date().getFullYear()} SoinsDirect — MVP démo</div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Booking instantané (démo)
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" /> {likes.length} favoris
          </div>
        </div>
      </footer>
    </div>
  );
}

function BrowseGrid({ items, onLike, likes }) {
  if (!items.length) {
    return (
      <div className="text-center py-20 text-neutral-500">
        Aucun résultat avec ces filtres. Essayez d'élargir la recherche.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((it) => (
        <article key={it.id} className="bg-white rounded-2xl border overflow-hidden shadow-sm">
          <div className="relative">
            <img src={it.photo} alt={it.title} className="h-44 w-full object-cover" />
            <div className="absolute top-2 left-2 text-xs bg-white/90 px-2 py-1 rounded-full border">
              {it.category}
            </div>
          </div>
          <div className="p-4 space-y-3">
            <h3 className="font-semibold leading-tight line-clamp-2">{it.title}</h3>
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <MapPin className="w-4 h-4" /> {it.city}
            </div>
            <p className="text-sm text-neutral-700 line-clamp-2">{it.blurb}</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4" />
                <span className="text-sm font-medium">{it.rating}</span>
                <span className="text-xs text-neutral-500">({it.reviews})</span>
              </div>
              <div className="ml-auto text-sm font-medium">
                {it.price}€/{it.unit}
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-600">
              {it.tags.map((t) => (
                <span key={t} className="px-2 py-1 bg-neutral-100 rounded-full border">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onLike(it.id)}
                className={
                  "flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl border " +
                  (likes.includes(it.id) ? "bg-black text-white" : "bg-white hover:bg-neutral-50")
                }
              >
                <Heart className="w-4 h-4" /> {likes.includes(it.id) ? "Ajouté" : "Ajouter"}
              </button>
              <button className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl border bg-neutral-900 text-white">
                <Calendar className="w-4 h-4" /> Réserver
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function SwipeDeck({ item, onLike, onSkip, onReset, likes }) {
  return (
    <div className="max-w-xl mx-auto">
      {!item ? (
        <div className="text-center py-20">
          <div className="text-2xl font-semibold mb-2">Plus rien à proposer</div>
          <p className="text-neutral-600 mb-6">Modifiez vos filtres ou recommencez.</p>
          <button onClick={onReset} className="px-4 py-2 rounded-xl border">Réinitialiser</button>
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-3xl border overflow-hidden shadow-md"
          >
            <div className="relative">
              <img src={item.photo} alt={item.title} className="h-80 w-full object-cover" />
              <div className="absolute top-3 left-3 text-xs bg-white/90 px-2 py-1 rounded-full border">
                {item.category}
              </div>
            </div>
            <div className="p-5 space-y-4">
              <h3 className="text-xl font-semibold leading-tight">{item.title}</h3>
              <div className="flex items-center gap-3 text-sm text-neutral-600">
                <MapPin className="w-4 h-4" /> {item.city}
                <span className="ml-auto flex items-center gap-1">
                  <Star className="w-4 h-4" /> {item.rating} <span className="text-neutral-500">({item.reviews})</span>
                </span>
              </div>
              <p className="text-sm text-neutral-700">{item.blurb}</p>
              <div className="flex items-center gap-2 text-xs text-neutral-600">
                {item.tags.map((t) => (
                  <span key={t} className="px-2 py-1 bg-neutral-100 rounded-full border">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="text-sm font-medium">{item.price}€/{item.unit}</div>
                <div className="ml-auto text-sm text-neutral-600">Dispo : {item.availability}</div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button onClick={() => onSkip(item.id)} className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-2xl border">
                  <X className="w-5 h-5" /> Passer
                </button>
                <button onClick={() => onLike(item.id)} className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-2xl border bg-neutral-900 text-white">
                  <Heart className="w-5 h-5" /> J'aime
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
      {!!likes.length && (
        <div className="mt-6 text-sm text-neutral-600 text-center">
          {likes.length} favoris — visibles dans le pied de page
        </div>
      )}
    </div>
  );
}
