import { Modal } from "./ModalHost";
import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Search,
  ShoppingBag,
  UserRound,
  Heart,
  Menu,
  X,
  ChevronDown,
  ArrowLeft,
  Globe,
  Send,
} from "lucide-react";
import { toast } from "react-toastify";
import { Brand } from "./UI";
import { useShop, number, products } from "../services/store";
const developerUrl = "https://www.parsadm.ir";
const categories = [...new Set(products.map((product) => product.category))];
const links: [string, string | null][] = [
  ["صفحه اصلی", "/"],
  ["فروشگاه", "/shop"],
  ["دسته‌بندی‌ها", null],
  ["تخفیف‌ها", "/shop?discount=1"],
  ["درباره ما", "/about"],
];

function CategoryMenu({
  label,
  onSelect,
}: {
  label: string;
  onSelect?: () => void;
}) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const close = () => disclosure.current?.removeAttribute("open");

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      if (!disclosure.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, []);

  return (
    <details
      ref={disclosure}
      className="category-menu"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.currentTarget.querySelector("summary")?.focus();
          close();
        }
      }}
    >
      <summary>
        {label} <ChevronDown size={14} />
      </summary>
      <div>
        {categories.map((category) => (
          <Link
            key={category}
            to={"/shop?category=" + encodeURIComponent(category)}
            onClick={() => {
              close();
              onSelect?.();
            }}
          >
            {category}
          </Link>
        ))}
      </div>
    </details>
  );
}

export default function Layout() {
  const l = useLocation(),
    nav = useNavigate(),
    { db, update } = useShop();
  const [panel, set] = useState(""),
    [email, E] = useState("");
  const close = () => set("");
  useEffect(() => {
    if (l.hash === "#categories") {
      const id = setTimeout(
        () => document.getElementById("categories")?.scrollIntoView(),
        100,
      );
      return () => clearTimeout(id);
    }
    window.scrollTo(0, 0);
  }, [l.pathname, l.hash]);
  useEffect(() => {
    document.title =
      (document.querySelector("main h1")?.textContent ||
        "فروشگاه پوشاک خیابانی") + " | راد استور";
  }, [l.pathname]);
  const menu = (onSelect?: () => void) =>
    links.map(([name, url]) =>
      !url ? (
        <CategoryMenu key={name} label={name} onSelect={onSelect} />
      ) : (
        <NavLink
          key={url}
          onClick={onSelect}
          className={
            (url === "/" && l.pathname === "/" && !l.hash) ||
            (url !== "/" && l.pathname + l.search + l.hash === url)
              ? "selected"
              : ""
          }
          to={url}
        >
          {name}
        </NavLink>
      ),
    );
  return (
    <>
      <header>
        <div className="wrap head">
          <div className="brand-group">
            <button
              className="mobile-only"
              onClick={() => set("menu")}
              aria-label="منوی اصلی"
            >
              <Menu />
            </button>
            <Brand />
          </div>
          <nav className="desktop-nav">{menu()}</nav>
          <div className="tools">
            <button onClick={() => set("search")} aria-label="جستجو">
              <Search />
            </button>
            <Link to="/favorites" aria-label="علاقه‌مندی‌ها">
              <Heart />
            </Link>
            <button
              aria-label="حساب کاربری"
              onClick={() => (db.session ? set("account") : nav("/login"))}
            >
              <UserRound />
            </button>
            <i />
            <Link className="bag" to="/cart" aria-label="سبد خرید">
              <ShoppingBag />
              <b>{number(db.cart.reduce((n, i) => n + i.qty, 0))}</b>
            </Link>
          </div>
        </div>
      </header>
      <main>
        <div className="page-enter" key={l.pathname}>
          <Outlet />
        </div>
      </main>
      <footer>
        <div className="wrap footer-grid">
          <div>
            <Brand />
            <p>
              پوشاک و کتانی با نگاهی به فرهنگ خیابانی، برای ساختن استایلی که از
              خودت شروع می‌شود.
            </p>
            <div className="social">
              <a
                href={developerUrl}
                aria-label="وب‌سایت توسعه‌دهنده"
                target="_blank"
                rel="noreferrer"
              >
                <Globe />
              </a>
              <Link to="/contact" aria-label="فرم تماس با راد">
                <Send />
              </Link>
            </div>
          </div>
          <div>
            <h3>دسترسی سریع</h3>
            {[
              ["فروشگاه", "/shop"],
              ["حساب کاربری", "/dashboard"],
              ["تماس با ما", "/contact"],
              ["درباره ما", "/about"],
            ].map(([a, b]) => (
              <Link to={b} key={b}>
                {a}
              </Link>
            ))}
          </div>
          <div>
            <h3>دسته‌بندی‌ها</h3>
            {categories.map((v) => (
              <Link to={"/shop?category=" + v} key={v}>
                {v}
              </Link>
            ))}
          </div>
          <div>
            <h3>خبرنامه راد</h3>
            <p>از کالکشن‌های تازه و فروش ویژه باخبر شو.</p>
            <form
              className="inline-form"
              onSubmit={(e) => {
                e.preventDefault();
                const n = email.trim().toLowerCase();
                if (db.subscriptions.includes(n))
                  return void toast.info("این ایمیل قبلاً ثبت شده است");
                update((d) => {
                  d.subscriptions.push(n);
                });
                toast.success("ایمیل شما ثبت شد");
                E("");
              }}
            >
              <input
                type="email"
                required
                aria-label="ایمیل خبرنامه"
                placeholder="آدرس ایمیل"
                value={email}
                onChange={(e) => E(e.target.value)}
              />
              <button aria-label="عضویت">
                <ArrowLeft />
              </button>
            </form>
          </div>
        </div>
        <div className="wrap footnote">
          <span>
            طراحی و توسعه توسط{" "}
            <a href={developerUrl} target="_blank" rel="noreferrer">
              Parsa Dokht Mohammadi
            </a>
          </span>
        </div>
      </footer>
      {panel && (
        <Modal
          key={panel}
          close={close}
          title={
            panel === "search"
              ? "جستجو در فروشگاه"
              : panel === "menu"
                ? "منوی اصلی"
                : "حساب کاربری"
          }
        >
          {panel === "search" ? (
            <form
              className="inline-form"
              onSubmit={(e) => {
                e.preventDefault();
                const q = String(new FormData(e.currentTarget).get("q") ?? "");
                close();
                nav("/search?q=" + encodeURIComponent(q));
              }}
            >
              <input autoFocus name="q" placeholder="نام محصول یا برند" />
              <button aria-label="جستجو">
                <Search />
              </button>
            </form>
          ) : panel === "menu" ? (
            <div className="stack">{menu(close)}</div>
          ) : panel === "logout" ? (
            <>
              <p>از حساب خود خارج می‌شوید؟</p>
              <button
                className="btn red"
                onClick={() => {
                  close();
                  update((d) => {
                    d.session = null;
                  });
                  nav("/");
                  toast.success("از حساب خارج شدید");
                }}
              >
                تأیید خروج
              </button>
            </>
          ) : (
            <div className="stack">
              <Link onClick={close} to="/dashboard">
                پیشخوان حساب
              </Link>
              <button onClick={() => set("logout")}>
                <X size={15} /> خروج از حساب
              </button>
            </div>
          )}
        </Modal>
      )}
    </>
  );
}
