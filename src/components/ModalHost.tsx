import {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { Dispatch, ReactNode, SetStateAction } from 'react'
import { AnimatePresence, usePresence } from 'motion/react'
import { X } from 'lucide-react'

type ModalProps = { title: string; close: () => void; children: ReactNode }
type DisplayedModal = ModalProps & { id: string }
const ModalContext = createContext<Dispatch<
  SetStateAction<DisplayedModal | null>
> | null>(null)

export function Modal(props: ModalProps) {
  const display = useContext(ModalContext)!
  const id = useId()
  useLayoutEffect(() => {
    display({ ...props, id })
    return () => display((current) => (current?.id === id ? null : current))
  }, [display, id, props])
  return null
}

function DialogFrame({ title, close, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [present, remove] = usePresence()
  useLayoutEffect(() => {
    const el = dialog.current!
    if (present) {
      el.showModal()
      return () => el.close()
    }
    // Native dismissal releases focus immediately. Keep the visual frame
    // until the browser finishes its opacity and top-layer transitions.
    let active = true
    const animations = el.getAnimations()
    Promise.allSettled(animations.map((animation) => animation.finished)).then(
      () => {
        if (active) remove?.()
      },
    )
    return () => {
      active = false
    }
  }, [present, remove])
  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-label={title}
      inert={!present}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="modal-inner">
        <div className="row">
          <h2>{title}</h2>
          <button aria-label="بستن" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export function ModalHost({ children }: { children: ReactNode }) {
  const [modal, display] = useState<DisplayedModal | null>(null)
  return (
    <ModalContext.Provider value={display}>
      {children}
      <AnimatePresence>
        {modal && <DialogFrame key={modal.id} {...modal} />}
      </AnimatePresence>
    </ModalContext.Provider>
  )
}
