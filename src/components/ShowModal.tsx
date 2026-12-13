import { useEffect, useRef } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import type { Channel, Show } from '../api/tvmaze'

const STATUS_LABELS: Record<string, string> = {
  Running: 'Виходить',
  Ended: 'Завершено',
  'To Be Determined': 'Невизначено',
  'In Development': 'У розробці',
}

function yearOf(date: string | null | undefined): string {
  return date?.slice(0, 4) ?? ''
}

function formatYears(show: Show): string {
  const start = yearOf(show.premiered)
  if (!start) return ''
  const end = yearOf(show.ended)
  if (end && end !== start) return `${start}–${end}`
  if (show.status === 'Running') return `${start}–`
  return start
}

function formatChannel(channel: Channel | null | undefined): string {
  if (!channel?.name) return ''
  return channel.country?.name ? `${channel.name} (${channel.country.name})` : channel.name
}

function formatRuntime(show: Show): string {
  const minutes = show.runtime ?? show.averageRuntime
  return typeof minutes === 'number' && minutes > 0 ? `${minutes} хв` : ''
}

function htmlToText(html: string | null | undefined): string {
  if (!html) return ''
  const body = new DOMParser().parseFromString(html, 'text/html').body
  // textContent adds no break between blocks, so put a space after each one.
  for (const el of body.querySelectorAll('p, br, li, div, h1, h2, h3, h4, h5, h6')) el.after(' ')
  return (body.textContent ?? '').replace(/\s+/g, ' ').trim()
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export function ShowModal({ show, onClose }: { show: Show; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const close = () => dialogRef.current?.close()

  // Close only when the press and the release are both on the backdrop,
  // so a text selection that ends outside the window does not close it.
  const pressedOnBackdrop = useRef(false)

  const handlePointerDown = (e: PointerEvent<HTMLDialogElement>) => {
    pressedOnBackdrop.current = e.target === e.currentTarget
  }

  const handleClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (pressedOnBackdrop.current && e.target === e.currentTarget) close()
    pressedOnBackdrop.current = false
  }

  const rating = show.rating?.average
  const genres = (show.genres ?? []).filter((g) => g.trim() !== '')
  const summary = htmlToText(show.summary)
  const status = show.status ? (STATUS_LABELS[show.status] ?? show.status) : ''

  const fields = (
    [
      ['Роки показу', formatYears(show)],
      ['Статус', status],
      ['Тип', show.type ?? ''],
      ['Мова', show.language ?? ''],
      ['Канал', formatChannel(show.network ?? show.webChannel)],
      ['Тривалість серії', formatRuntime(show)],
    ] as const
  ).filter(([, value]) => value.trim() !== '')

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      aria-labelledby="show-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-black/60 dark:bg-slate-800 dark:text-slate-100"
    >
      <div className="relative flex max-h-[90vh] flex-col gap-6 overflow-y-auto p-6 sm:flex-row">
        <button
          type="button"
          onClick={close}
          aria-label="Закрити"
          title="Закрити"
          className="absolute top-3 right-3 rounded-lg p-2 text-slate-600 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-slate-500 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <CloseIcon />
        </button>
        {show.image && (
          <img
            src={show.image.medium}
            alt={show.name}
            className="aspect-[210/295] w-40 shrink-0 self-center rounded-lg object-cover sm:w-48 sm:self-start"
          />
        )}
        <div className="min-w-0 flex-1">
          <h2 id="show-modal-title" className="pr-10 text-2xl font-bold">
            {show.name}
          </h2>
          {typeof rating === 'number' && (
            <p className="mt-2 text-sm font-medium text-amber-600 dark:text-amber-400">
              <span aria-hidden="true">★</span> {rating} / 10
            </p>
          )}
          {genres.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Жанри">
              {genres.map((genre) => (
                <li
                  key={genre}
                  className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                >
                  {genre}
                </li>
              ))}
            </ul>
          )}
          {fields.length > 0 && (
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              {fields.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-slate-500 dark:text-slate-400">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {summary && <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{summary}</p>}
        </div>
      </div>
    </dialog>
  )
}
