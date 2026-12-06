import { ModalHost } from './components/ModalHost'
import { Component, lazy, Suspense, useEffect } from 'react'
import type { ReactNode } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { MotionConfig } from 'motion/react'
import Layout from './components/Layout'
import Home from './pages/Home'
import ProtectedRoute from './components/ProtectedRoute'
import { Empty } from './components/UI'
const Shop = lazy(() => import('./pages/Shop')),
  ProductPage = lazy(() => import('./pages/Product')),
  Auth = lazy(() => import('./pages/Auth')),
  Commerce = lazy(() => import('./pages/Commerce')),
  Dashboard = lazy(() => import('./pages/Dashboard')),
  Info = lazy(() => import('./pages/Info'))
const Favorites = lazy(() =>
    import('./pages/Dashboard').then((m) => ({ default: m.Favorites })),
  ),
  Order = lazy(() =>
    import('./pages/Dashboard').then((m) => ({ default: m.OrderDetail })),
  )
class Boundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false }
  static getDerivedStateFromError() {
    return { error: true }
  }
  render() {
    return this.state.error ? (
      <div className="empty">
        <h1>نمایش صفحه با خطا روبه‌رو شد</h1>
        <a className="btn" href="/">
          بازگشت به صفحه اصلی
        </a>
      </div>
    ) : (
      this.props.children
    )
  }
}
function PageTitle() {
  const loc = useLocation()
  useEffect(() => {
    const main = document.querySelector('main')
    const change = () => {
      document.title =
        (main?.querySelector('h1')?.textContent || 'فروشگاه پوشاک خیابانی') +
        ' | راد استور'
    }
    change()
    if (!main) return
    const observer = new MutationObserver(change)
    observer.observe(main, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [loc.pathname])
  return null
}
export default function App() {
  return (
    <Boundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ModalHost>
            <PageTitle />
            <Suspense
              fallback={
                <div className="skeleton" aria-label="در حال بارگذاری" />
              }
            >
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  {['shop', 'category/:category', 'search'].map((path) => (
                    <Route key={path} path={path} element={<Shop />} />
                  ))}
                  <Route path="product/:slug" element={<ProductPage />} />
                  <Route path="cart" element={<Commerce />} />
                  <Route
                    path="favorites"
                    element={
                      <div className="wrap page">
                        <h1>علاقه‌مندی‌ها</h1>
                        <Favorites />
                      </div>
                    }
                  />
                  <Route path="login" element={<Auth />} />
                  <Route element={<ProtectedRoute />}>
                    <Route path="checkout" element={<Commerce checkout />} />
                    <Route path="dashboard/:section?" element={<Dashboard />} />
                    <Route path="dashboard/orders/:id" element={<Order />} />
                    <Route
                      path="confirmation/:id"
                      element={<Order confirmation />}
                    />
                  </Route>
                  <Route path="about" element={<Info />} />
                  <Route path="contact" element={<Info contact />} />
                  <Route
                    path="*"
                    element={
                      <Empty
                        title="۴۰۴ · صفحه پیدا نشد"
                        to="/"
                        action="بازگشت به خانه"
                      />
                    }
                  />
                </Route>
              </Routes>
            </Suspense>
          </ModalHost>
          <ToastContainer
            rtl
            theme="dark"
            position="top-center"
            autoClose={3500}
          />
        </BrowserRouter>
      </MotionConfig>
    </Boundary>
  )
}
