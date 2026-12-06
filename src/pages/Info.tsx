import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
export default function Info({ contact = false }: { contact?: boolean }) {
  return (
    <div className="wrap page narrow">
      <div className="eyebrow">
        <i /> استودیو راد
      </div>
      <h1>{contact ? 'تماس با ما' : 'درباره راد'}</h1>
      {contact ? (
        <form
          className="box stack"
          onSubmit={(e) => {
            e.preventDefault()
            e.currentTarget.reset()
            toast.success('پیام شما به‌صورت آزمایشی ثبت شد')
          }}
        >
          <p>
            برای پرسش درباره محصولات، سایزبندی و تجربه خرید با ما در ارتباط باش.
          </p>
          <label>
            نام و نام خانوادگی
            <input required />
          </label>
          <label>
            ایمیل
            <input type="email" required />
          </label>
          <label>
            پیام شما
            <textarea required rows={5} />
          </label>
          <small>این فرم برای نمایش تجربه ارسال پیام طراحی شده است.</small>
          <button className="btn red">ثبت پیام</button>
        </form>
      ) : (
        <>
          <img
            className="about-photo"
            src="/images/hero.webp"
            alt="عکاسی کالکشن راد"
          />
          <h2>از خیابان تا کمد لباس</h2>
          <p>
            راد استور با تمرکز بر پوشاک روزمره، کتانی و استایل خیابانی طراحی شده
            است. در این فروشگاه می‌توانی کالکشن‌ها را مرور کنی و رنگ و سایز
            مناسب خودت را پیدا کنی.
          </p>
          <p>
            این فروشگاه یک نمونه‌کار فرانت‌اند است. حساب کاربری، موجودی و
            سفارش‌ها در مرورگر خودت نگهداری می‌شوند و تمام مراحل خرید آزمایشی
            هستند.
          </p>
          <Link className="btn" to="/shop">
            مشاهده کالکشن‌ها
          </Link>
        </>
      )}
    </div>
  )
}
