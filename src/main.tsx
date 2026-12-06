import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './responsive.css'
import './motion.css'
import App from './App.tsx'

document.addEventListener(
  'invalid',
  (event) => {
    const field = event.target
    if (!(
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement ||
      field instanceof HTMLSelectElement
    ))
      return
    field.setCustomValidity(
      field.validity.valueMissing
        ? 'این فیلد را تکمیل کنید.'
        : field instanceof HTMLInputElement && field.type === 'email'
          ? 'آدرس ایمیل معتبر وارد کنید.'
          : 'مقدار واردشده معتبر نیست.',
    )
  },
  true,
)
document.addEventListener('input', (event) => {
  const field = event.target
  if (
    field instanceof HTMLInputElement ||
    field instanceof HTMLTextAreaElement ||
    field instanceof HTMLSelectElement
  )
    field.setCustomValidity('')
})
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
