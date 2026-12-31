import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowDown,
  ShoppingBag,
  MapPin,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Check,
  Leaf,
} from "lucide-react";
import { menu, categories, address } from "./data";
import { Logo, Strip, Stamp, Drawing, MapArt } from "./art";
import "@fontsource/anton/latin.css";
import "@fontsource/lobster/latin.css";
import "./style.css";

type Line = { id: number; large: boolean; qty: number };
const storage = "farina-order-v1";
function restore(): Line[] {
  try {
    return JSON.parse(localStorage.getItem(storage) || "[]").filter(
      (l: Line) =>
        Number.isInteger(l.id) &&
        menu[l.id] &&
        typeof l.large === "boolean" &&
        Number.isInteger(l.qty) &&
        l.qty > 0,
    );
  } catch {
    return [];
  }
}
const money = (v: number) => "$" + v.toFixed(2);
const price = (l: Line) => (menu[l.id].price + (l.large ? 6 : 0)) * l.qty;
const links = (
  <>
    <a href="#menu">Our Pizza</a>
    <a href="#story">Our Story</a>
    <a href="#visit">Visit Us</a>
  </>
);
const hours = (
  <>
    Tue – Thu &nbsp; 12–10 pm
    <br />
    Fri – Sat &nbsp; 12–11 pm
    <br />
    Sunday &nbsp; 12–9 pm
    <br />
    Closed Mondays
  </>
);
function FoodMenu({ add }: { add: (id: number) => void }) {
  const [cat, category] = useState(0),
    [id, select] = useState(0),
    [more, expand] = useState(false);
  const dish = menu[id];
  const items = menu.map((_, i) => i).filter((i) => menu[i].cat === cat);
  return (
    <section id="menu">
      <h2>The usual suspects.</h2>
      <div className="cats">
        {categories.map((name, i) => (
          <button
            key={name}
            aria-pressed={cat === i}
            onClick={() => {
              category(i);
              select(menu.findIndex((m) => m.cat === i));
              expand(false);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="spread">
        <div className="preview">
          <div className="plate">
            {items.map((i) => (
              <img
                key={i}
                loading="lazy"
                className={i === id ? "active" : ""}
                src={"./" + menu[i].photo + ".webp"}
                alt={i === id ? dish.name : ""}
              />
            ))}
          </div>
          <div>
            <h3>{dish.name}</h3>
            <p>{dish.desc}</p>
            <button className="btn" onClick={() => add(id)}>
              Add to order · ${dish.price}
              <Plus />
            </button>
          </div>
        </div>
        <div>
          {items.slice(0, !cat && !more ? 8 : undefined).map((i, n) => {
            const m = menu[i];
            return (
              <div
                key={i}
                className={"row " + (id === i ? "chosen" : "")}
                onMouseEnter={() => {
                  if (matchMedia("(hover:hover)").matches) select(i);
                }}
                onFocus={() => select(i)}
              >
                <button aria-pressed={id === i} onClick={() => select(i)}>
                  <small>{String(n + 1).padStart(2, "0")}</small>
                  <span>
                    <b>
                      {m.name}{" "}
                      {m.veg && <Leaf aria-label="Vegetarian" size={16} />}
                    </b>
                    <span>{m.desc}</span>
                  </span>
                  <strong>${m.price}</strong>
                </button>
                <button
                  className="plus"
                  aria-label={"Add " + m.name}
                  onClick={() => {
                    select(i);
                    add(i);
                  }}
                >
                  <Plus size={20} />
                </button>
              </div>
            );
          })}
          {!cat && (
            <>
              <p className="legend">
                <Leaf size={16} /> Vegetarian &nbsp; · &nbsp; 12″ pies. Upgrade
                to 16″ in your bag.
              </p>
              <button
                className="under"
                aria-expanded={more}
                onClick={() => {
                  if (more) {
                    select(0);
                    document.querySelector("#menu")?.scrollIntoView();
                  }
                  expand(!more);
                }}
              >
                {more ? "Show fewer" : "See all 15 pizzas"}{" "}
                {more ? <Minus /> : <Plus />}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
function App() {
  const [nav, toggle] = useState(false),
    [cart, set] = useState(restore),
    [delivery, deliver] = useState(false),
    [step, page] = useState(0);
  const drawer = useRef<HTMLDialogElement>(null);
  const count = cart.reduce((v, l) => v + l.qty, 0),
    sub = cart.reduce((v, l) => v + price(l), 0),
    fee = delivery ? 5 : 0,
    tax = Math.round(sub * 8.875) / 100,
    total = sub + fee + tax;
  useEffect(() => {
    try {
      localStorage.setItem(storage, JSON.stringify(cart));
    } catch {
      /* Continue in memory. */
    }
  }, [cart]);
  function open() {
    toggle(false);
    page(0);
    drawer.current?.showModal();
    drawer.current?.scrollTo(0, 0);
  }
  function advance(n: number) {
    page(n);
    drawer.current?.scrollTo(0, 0);
    drawer.current?.querySelector("h2")?.focus();
  }
  function add(id: number) {
    const found = cart.find((l) => l.id === id && !l.large);
    set(
      found
        ? cart.map((l) => (l === found ? { ...l, qty: l.qty + 1 } : l))
        : [...cart, { id, qty: 1, large: false }],
    );
    open();
  }
  function change(line: Line, qty: number, large = line.large) {
    const match = cart.find(
      (l) => l !== line && l.id === line.id && l.large === large,
    );
    set(
      cart
        .map((l) =>
          l === match
            ? { ...l, qty: l.qty + qty }
            : l === line
              ? { ...l, qty: match ? 0 : qty, large }
              : l,
        )
        .filter((l) => l.qty),
    );
  }
  function close() {
    drawer.current?.close();
  }
  return (
    <>
      <header
        id="top"
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <Logo />
        <nav className={nav ? "show" : ""} onClick={() => toggle(false)}>
          {links}
        </nav>
        <div className="actions">
          <a className="btn" href="#menu" onClick={() => toggle(false)}>
            Order Now <ArrowUpRight />
          </a>
          <button
            className="bag"
            onClick={open}
            aria-label={"Open bag, " + count + " items"}
          >
            <ShoppingBag />
            <span key={count}>{count}</span>
          </button>
          <button
            className="hamb"
            aria-expanded={nav}
            aria-label="Navigation"
            onClick={() => toggle(!nav)}
          >
            {nav ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main onClick={() => toggle(false)}>
        <section className="hero">
          <h1>
            The Art
            <br />
            of the
            <br />
            Slice.
          </h1>
          <Stamp />
          <img
            className="pizza"
            src="./hero.webp"
            srcSet="./small.webp 840w, ./hero.webp 1500w"
            sizes="(max-width:680px) 90vw, 65vw"
            fetchPriority="high"
            alt="Wood-fired Margherita with fresh basil and one slice pulled loose"
          />
          <div className="note">
            La Margherita
            <svg
              viewBox="0 0 100 55"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              <path d="M4 3Q12 53 94 35M79 26L95 35L82 48" />
            </svg>
          </div>
          <div className="support">
            <p>Hand-stretched dough. Hot ovens. No shortcuts.</p>
            <div>
              <a className="btn" href="#menu">
                Explore the Menu <ArrowDown />
              </a>
              <a className="find" href="#visit">
                <MapPin />
                Find us in Brooklyn
              </a>
            </div>
          </div>
        </section>
        <Strip />
        <FoodMenu add={add} />
        <section className="ingredients">
          <div>
            <h2>
              Nothing
              <br />
              to hide.
            </h2>
            <p>
              Flour. Water. Salt. Time. The rest is knowing what to do with
              them.
            </p>
          </div>
          <figure>
            <img
              loading="lazy"
              src="./ingredients.webp"
              alt="San Marzano tomatoes, olive oil, flour, basil and mozzarella"
            />
            <span>San Marzano</span>
            <span>Fior di latte</span>
          </figure>
        </section>
        <section id="story">
          <figure>
            <img
              loading="lazy"
              src="./story0.webp"
              alt="Brother and sister outside the original pizzeria"
            />
            <figcaption>Via Napoli, Brooklyn · 1987</figcaption>
            <img
              loading="lazy"
              src="./story1.webp"
              alt="Stretching a round of dough by hand"
            />
          </figure>
          <div>
            <h2>
              Brooklyn born.
              <br />
              Italian raised.
            </h2>
            <p>
              In 1987, Rosa and her little brother Enzo rented a narrow
              storefront in Williamsburg. They brought their mother’s dough
              recipe from Naples and borrowed six tables from the social club
              down the block.
            </p>
            <p>
              The tables went back. The neighbors kept coming. These days our
              kids work the peel, and Rosa still gets the first pie of the
              afternoon.
            </p>
            <em>Rosa & Enzo</em>
          </div>
          <div className="archive">
            <figure>
              <img
                loading="lazy"
                src="./story2.webp"
                alt="Friends sharing a pie at a checkered table"
              />
              <figcaption>Friday night at the corner table.</figcaption>
            </figure>
            <figure>
              <img
                loading="lazy"
                src="./story3.webp"
                alt="Olive oil drizzled over a pie in a takeaway box"
              />
              <figcaption>One for the road.</figcaption>
            </figure>
          </div>
        </section>
        <section className="oven">
          <img
            loading="lazy"
            src="./oven.webp"
            alt="A blistered pizza emerging from the wood fire"
          />
          <h2>
            90 seconds in the oven.
            <br />
            48 hours in the making.
          </h2>
        </section>
        <section id="visit">
          <div>
            <h2>Come on in.</h2>
            <p>{address}</p>
            <div className="info">
              <div>
                <b>Hours</b>
                {hours}
              </div>
              <div>
                <b>Contact</b>(718) 555-0187
                <br />
                ciao@farinaefuoco.example
                <br />
                Pickup at the side counter.
              </div>
            </div>
            <a href="#menu" className="btn">
              Order Now <ArrowUpRight />
            </a>
          </div>
          <div>
            <MapArt />
            <a
              className="under"
              target="_blank"
              rel="noreferrer"
              href="https://www.google.com/maps/dir/?api=1&destination=Bedford+Avenue+Station+Brooklyn+NY"
            >
              Directions to Bedford Ave station <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <footer>
        <div>
          <div>
            {address}
            <br />
            <em>See you for another slice.</em>
          </div>
          <Drawing n={1} />
          <div>{hours}</div>
          <nav>
            {links}
            <button onClick={open}>Your Bag ({count})</button>
          </nav>
        </div>
        <Logo />
        <div>
          Fictional restaurant · Portfolio concept only · No real orders
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
      <dialog
        ref={drawer}
        aria-labelledby="title"
        onClick={(e) => {
          if (
            e.target === drawer.current &&
            e.clientX < drawer.current!.getBoundingClientRect().left
          )
            close();
        }}
        onClose={() => page(0)}
      >
        <div className="bar">
          <h2 tabIndex={-1} id="title">
            {["Your bag", "Checkout", "Grazie!"][step]}
          </h2>
          <button onClick={close} aria-label="Close bag">
            <X />
          </button>
        </div>
        {!count ? (
          <div className="empty">
            <Drawing n={step === 2 ? 2 : 1} />
            <h3>{step === 2 ? "Demo complete!" : "Your bag is empty."}</h3>
            <p>
              {step === 2
                ? "No order was sent and no payment was taken."
                : "Let’s get a pie in there."}
            </p>
            <a className="btn" href="#menu" onClick={close}>
              Back to menu <ArrowRight />
            </a>
          </div>
        ) : (
          <>
            <div className="cats">
              {["Pickup", "Delivery"].map((s, i) => (
                <button
                  key={s}
                  aria-pressed={!!i === delivery}
                  onClick={() => deliver(!!i)}
                >
                  {s}
                </button>
              ))}
            </div>
            <p>
              {delivery
                ? "Brooklyn delivery · 40–55 min"
                : address + " · 20–30 min"}
            </p>
            {cart.map((l) => (
              <div key={l.id + String(l.large)} className="line">
                <div>
                  <b>{menu[l.id].name}</b>
                  <b>{money(price(l))}</b>
                </div>
                {step === 0 ? (
                  <div>
                    {!menu[l.id].cat && (
                      <div className="sizes">
                        {["12″", "16″ +$6"].map((s, i) => (
                          <button
                            key={s}
                            aria-pressed={!!i === l.large}
                            onClick={() => change(l, l.qty, !!i)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="qty">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => change(l, l.qty - 1)}
                      >
                        <Minus />
                      </button>
                      {l.qty}
                      <button
                        aria-label="Increase quantity"
                        onClick={() => change(l, l.qty + 1)}
                      >
                        <Plus />
                      </button>
                    </div>
                    <button
                      aria-label={"Remove " + menu[l.id].name}
                      onClick={() => change(l, 0)}
                    >
                      <Trash2 />
                    </button>
                  </div>
                ) : (
                  <span>
                    {l.qty} ×{" "}
                    {menu[l.id].cat ? "serving" : l.large ? "16″" : "12″"}
                  </span>
                )}
              </div>
            ))}
            <div className="totals">
              <div>
                Subtotal<span>{money(sub)}</span>
              </div>
              <div>
                Estimated tax<span>{money(tax)}</span>
              </div>
              <div>
                Delivery fee<span>{money(fee)}</span>
              </div>
              <div>
                <b>Estimated total</b>
                <b>{money(total)}</b>
              </div>
            </div>
            <p className="demo">
              Demo checkout only. Use fictional details. Nothing is sent,
              ordered or charged.
            </p>
            {step === 0 ? (
              <>
                <button className="btn" onClick={() => advance(1)}>
                  Checkout <ArrowRight />
                </button>
                <a className="under" href="#menu" onClick={close}>
                  Add more items
                </a>
              </>
            ) : (
              <form
                autoComplete="off"
                onSubmit={(e) => {
                  e.preventDefault();
                  set([]);
                  advance(2);
                }}
              >
                <label>
                  First name
                  <input required pattern=".*\S.*" maxLength={40} />
                </label>
                {delivery && (
                  <label>
                    Brooklyn street address
                    <input required pattern=".*\S.{3,}" minLength={5} />
                  </label>
                )}
                <button className="btn">
                  Confirm demo {delivery ? "delivery" : "pickup"} <Check />
                </button>
                <button
                  type="button"
                  className="under"
                  onClick={() => advance(0)}
                >
                  Edit bag
                </button>
              </form>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
