import { useRef, useState } from 'react'
import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpLeft,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Plus,
  MoveUpLeft,
  Truck,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Card, SectionHead } from '../components/UI'
import CollectionSlider from '../components/CollectionSlider'
import { products, number } from '../services/store'
const collections = [
  { name: 'پوشاک مردانه', img: 'men', q: 'پوشاک مردانه', en: 'MENSWEAR' },
  { name: 'پوشاک زنانه', img: 'women', q: 'پوشاک زنانه', en: 'WOMENSWEAR' },
  { name: 'کفش و کتانی', img: 'shoes', q: 'کفش', en: 'FOOTWEAR' },
  { name: 'اکسسوری', img: 'accessories', q: 'اکسسوری', en: 'ACCESSORIES' },
]
const slides = [
  {
    pre: 'کالکشن جدید',
    title: 'خیابان،',
    accent: 'قلمرو توست.',
    desc: 'روایتی از استایل خیابانی؛ برای آن‌هایی که مسیر خودشان را می‌سازند.',
    img: 'hero',
    link: '/shop?sort=new',
  },
  {
    pre: 'کالکشن زنانه',
    title: 'ریتم شهر،',
    accent: 'استایل تو.',
    desc: 'انتخاب‌هایی برای روزمره، با امضای شخصی تو.',
    img: 'category-women',
    link: '/shop?category=پوشاک زنانه',
  },
  {
    pre: 'مجموعه کفش',
    title: 'قدم بعدی،',
    accent: 'با توست.',
    desc: 'کتانی‌های منتخب راد برای خیابان‌های شهر.',
    img: 'category-shoes',
    link: '/shop?category=کفش',
  },
]
function RevealSection(props: ComponentProps<'section'>) {
  const reduced = useReducedMotion()
  return (
    <motion.section
      className={props.className}
      id={props.id}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reduced ? 0 : 0.4, ease: 'easeOut' }}
    >
      {props.children}
    </motion.section>
  )
}
export default function Home() {
  const hero = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ['start start', 'end start'],
  })
  const photoOffset = useTransform(scrollYProgress, [0, 1], [0, 48])
  const [slide, setSlide] = useState(0),
    [tab, setTab] = useState(0),
    s = slides[slide]
  const change = (v: number) => setSlide((slide + v + 3) % 3)
  const groups = [
    products.filter((p) => p.newArrival),
    products.filter((p) => p.bestSeller),
    products.filter((p) => p.salePrice),
  ]
  return (
    <>
      <section className="hero" ref={hero}>
        <motion.img
          key={s.img}
          initial={reduced ? false : { opacity: 0.65 }}
          style={{ y: reduced ? 0 : photoOffset }}
          animate={{ opacity: 1 }}
          className="hero-photo"
          src={'/images/' + s.img + '.webp'}
          alt="عکاسی مد خیابانی از کالکشن راد"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="collection-tag">
            <i />
            {s.pre} <span /> پاییز و زمستان ۱۴۰۵
          </div>
          <h1>
            {s.title}
            <br />
            <em>{s.accent}</em>
          </h1>
          <p>{s.desc}</p>
          <div className="hero-actions">
            <Link className="btn red" to={s.link}>
              کشف کالکشن <ArrowLeft size={17} />
            </Link>
            <Link className="btn ghost" to="/shop">
              ورود به فروشگاه <ArrowUpLeft size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-id" dir="ltr">
          <Crosshair size={15} /> RAD® STUDIO <span>/</span> FW.05
        </div>
        <div className="slide-controls" dir="ltr">
          <button aria-label="اسلاید قبلی" onClick={() => change(-1)}>
            <ChevronLeft size={17} />
          </button>
          <button aria-label="اسلاید بعدی" onClick={() => change(1)}>
            <ChevronRight size={17} />
          </button>
          <span>0{slide + 1}</span>
          <div className="slide-track">
            {slides.map((_, i) => (
              <i key={i} className={slide === i ? 'on' : ''} />
            ))}
          </div>
          <small>03</small>
        </div>
        <div className="hero-index" dir="ltr">
          <div className="barcode" /> COLLECTION SERIES — 005
        </div>
      </section>
      <div className="ticker" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i}>
            RAD STUDIO <b>✳</b> <strong>استایل خیابانی</strong> <b>✳</b> FW / ۰۵{' '}
            <b>✳</b>
          </span>
        ))}
      </div>
      <RevealSection className="wrap section scroll-reveal" id="categories">
        <SectionHead
          label="دسته‌بندی‌ها"
          title="استایل خودت رو پیدا کن"
          to="/shop"
        />
        <CollectionSlider label="دسته‌بندی‌ها">
          {collections.map((c, i) => (
            <Link
              className="category-card"
              to={'/shop?category=' + c.q}
              key={c.img}
            >
              <img
                src={'/images/category-' + c.img + '.webp'}
                loading="lazy"
                alt={c.name}
              />
              <span className="cat-num" dir="ltr">
                / 0{i + 1}
              </span>
              <div className="cat-caption">
                <div>
                  <small>{c.en}</small>
                  <h3>{c.name}</h3>
                </div>
                <MoveUpLeft size={22} />
              </div>
            </Link>
          ))}
        </CollectionSlider>
      </RevealSection>
      <RevealSection className="wrap section scroll-reveal">
        <SectionHead label="منتخب فروشگاه" title="انتخاب‌های راد" to="/shop" />
        <div className="tabs">
          {['تازه‌های فروشگاه', 'پرفروش‌ترین‌ها', 'تخفیف‌دارها'].map((t, i) => (
            <button
              className={i === tab ? 'chosen' : ''}
              onClick={() => setTab(i)}
              key={t}
            >
              {t}
            </button>
          ))}
        </div>
        <CollectionSlider key={tab} label="انتخاب‌های راد">
          {groups[tab].map((p) => (
            <Card key={p.id} p={p} />
          ))}
        </CollectionSlider>
      </RevealSection>
      <RevealSection className="promo wrap scroll-reveal">
        <Plus />
        <div>
          <small>فروش ویژه فصل</small>
          <h2>منتخب‌های تخفیف‌دار راد</h2>
        </div>
        <Link className="btn" to="/shop?discount=1">
          مشاهده تخفیف‌ها <ArrowLeft size={17} />
        </Link>
      </RevealSection>
      {collections.slice(0, 3).map((c) => (
        <RevealSection className="wrap section scroll-reveal" key={c.q}>
          <SectionHead
            title={c.name}
            label="کالکشن راد"
            to={'/shop?category=' + c.q}
          />
          <CollectionSlider label={c.name}>
            {products
              .filter((p) => p.category === c.q || p.subcategory === c.q)
              .map((p) => (
                <Card key={p.id} p={p} />
              ))}
          </CollectionSlider>
        </RevealSection>
      ))}
      <RevealSection className="benefits wrap scroll-reveal">
        {[
          [Truck, 'ارسال به سراسر ایران'],
          [ShieldCheck, 'تضمین کیفیت کالا'],
          [RotateCcw, 'بازگشت تا ' + number(7) + ' روز'],
        ].map(([Icon, t], i) => {
          const I = Icon as typeof Truck
          return (
            <div key={i}>
              <I />
              <strong>{String(t)}</strong>
            </div>
          )
        })}
      </RevealSection>
    </>
  )
}
