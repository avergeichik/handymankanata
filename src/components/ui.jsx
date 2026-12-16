import add from '@material-symbols/svg-400/rounded/add.svg?raw'
import addPhoto from '@material-symbols/svg-400/rounded/add_a_photo.svg?raw'
import arrow from '@material-symbols/svg-400/rounded/arrow_forward.svg?raw'
import call from '@material-symbols/svg-400/rounded/call.svg?raw'
import chair from '@material-symbols/svg-400/rounded/chair.svg?raw'
import check from '@material-symbols/svg-400/rounded/check_circle.svg?raw'
import close from '@material-symbols/svg-400/rounded/close.svg?raw'
import compare from '@material-symbols/svg-400/rounded/compare_arrows.svg?raw'
import construction from '@material-symbols/svg-400/rounded/construction.svg?raw'
import dark from '@material-symbols/svg-400/rounded/dark_mode.svg?raw'
import del from '@material-symbols/svg-400/rounded/delete.svg?raw'
import handyman from '@material-symbols/svg-400/rounded/handyman.svg?raw'
import toolbox from '@material-symbols/svg-400/rounded/home_repair_service.svg?raw'
import light from '@material-symbols/svg-400/rounded/light_mode.svg?raw'
import truck from '@material-symbols/svg-400/rounded/local_shipping.svg?raw'
import pin from '@material-symbols/svg-400/rounded/location_on.svg?raw'
import mail from '@material-symbols/svg-400/rounded/mail.svg?raw'
import menu from '@material-symbols/svg-400/rounded/menu.svg?raw'
import person from '@material-symbols/svg-400/rounded/person.svg?raw'
import camera from '@material-symbols/svg-400/rounded/photo_camera.svg?raw'
import reviews from '@material-symbols/svg-400/rounded/reviews.svg?raw'
import sms from '@material-symbols/svg-400/rounded/sms.svg?raw'
import star from '@material-symbols/svg-400/rounded/star.svg?raw'
import { href } from '../content'

const icons = {
  add, add_a_photo: addPhoto, arrow_forward: arrow, call, chair, check_circle: check, close,
  compare_arrows: compare, construction, dark_mode: dark, delete: del, handyman,
  home_repair_service: toolbox, light_mode: light, local_shipping: truck, location_on: pin,
  mail, menu, person, photo_camera: camera, reviews, sms, star,
}

export function Icon({ name, className = 'size-6' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 fill-current [&>svg]:size-full ${className}`}
      dangerouslySetInnerHTML={{ __html: icons[name] ?? icons.handyman }}
    />
  )
}

export function Logo({ brand }) {
  return (
    <a href={href('/')} className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 48" className="size-10" aria-hidden="true">
        <rect width="48" height="48" rx="16" className="fill-primary" />
        <path d="M11 23 24 12l13 11v13a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2Z" fill="none" strokeWidth="3" strokeLinejoin="round" className="stroke-on-primary" />
        <path d="m18 27 4.5 4.5L31 23" fill="none" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent" />
      </svg>
      <span className="font-display text-lg font-semibold leading-none tracking-tight sm:text-xl">{brand}</span>
    </a>
  )
}

export function SectionHead({ eyebrow, title, text, center = false }) {
  return (
    <div className={`reveal max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-section mt-4">{title}</h2>
      {text && <p className="lead mt-5">{text}</p>}
    </div>
  )
}
