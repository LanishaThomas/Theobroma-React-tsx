import { useEffect } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Content from "./components/Content"
import Menu from "./components/Menu"
import Gift from "./components/Gift"
import Tea from "./components/Tea"
import Testimonials from "./components/Testimonials"
import BestSellers from "./components/BestSellers"
import Footer from "./components/Footer"

export default function App() {

  useEffect(() => {

    /* ---------- HERO SLIDER ---------- */
    const sliderTrack = document.getElementById("sliderTrack") as HTMLElement | null
    let sliderIndex = 0
    let sliderTimer: number | undefined

    if (sliderTrack && sliderTrack.children.length > 0) {
      const slides = sliderTrack.children

      sliderTimer = window.setInterval(() => {
        sliderIndex = (sliderIndex + 1) % slides.length
        sliderTrack.style.transform = `translateX(-${sliderIndex * 100}%)`
      }, 2000)
    }


    /* ---------- TESTIMONIAL SLIDER ---------- */
    const testimonialTrack = document.getElementById("testimonialTrack") as HTMLElement | null
    let testiIndex = 0
    let testiTimer: number | undefined

    if (testimonialTrack && testimonialTrack.children.length > 0) {
      const total = testimonialTrack.children.length

      testiTimer = window.setInterval(() => {
        testiIndex = (testiIndex + 1) % total
        testimonialTrack.style.transform =
          `translateX(-${testiIndex * (100 / total)}%)`
      }, 3000)
    }


/* ---------- HAMBURGER + SIDEBAR ---------- */

const hamburger = document.getElementById("hamburger")
const navLinks = document.getElementById("nav-links")
const nav = document.getElementById("nav")

if (!(hamburger instanceof HTMLElement)) return
if (!(navLinks instanceof HTMLElement)) return

const placeNavLinks = () => {
  if (window.innerWidth <= 768) {
    if (navLinks.parentNode !== document.body) {
      document.body.appendChild(navLinks)
    }
  } else if (nav instanceof HTMLElement && navLinks.parentNode !== nav) {
    nav.appendChild(navLinks)
  }
}

placeNavLinks()
window.addEventListener("resize", placeNavLinks)


    /* ---------- OVERLAY ---------- */
    const overlay = document.createElement("div")
    overlay.id = "overlay"
    document.body.appendChild(overlay)

    const openMenu = () => {
      navLinks.classList.add("show")
      overlay.classList.add("show")
    }

    const closeMenu = () => {
      navLinks.classList.remove("show")
      overlay.classList.remove("show")
    }
    const hamburgerHandler = (e: MouseEvent) => {
      e.stopPropagation()

      if (!(navLinks instanceof HTMLElement)) return

      if (navLinks.classList.contains("show")) {
        closeMenu()
      } else {
        openMenu()
      }
    }


    hamburger.addEventListener("click", hamburgerHandler)
    navLinks.addEventListener("click", e => e.stopPropagation())
    overlay.addEventListener("click", closeMenu)
    document.addEventListener("click", closeMenu)


    /* ---------- SMOOTH SCROLL ---------- */
    const navAnchorHandlers: Array<[Element, EventListener]> = []

    document.querySelectorAll("#nav-links a").forEach(link => {
      const handler = (e: Event) => {
        e.preventDefault()
        const href = (link as HTMLAnchorElement).getAttribute("href")
        if (!href) return
        const target = document.querySelector(href)
        target?.scrollIntoView({ behavior: "smooth" })
        closeMenu()
      }
      link.addEventListener("click", handler)
      navAnchorHandlers.push([link, handler])
    })


    /* ---------- STORE LAST SECTION ---------- */
    const sectionHandlers: Array<[Element, EventListener]> = []

    document.querySelectorAll("a[href^='#']").forEach(link => {
      const handler = () => {
        const id = (link as HTMLAnchorElement).getAttribute("href")
        if (id && id.length > 1) {
          localStorage.setItem("lastSection", id)
        }
      }
      link.addEventListener("click", handler)
      sectionHandlers.push([link, handler])
    })


    /* ---------- RESTORE SCROLL ---------- */
    const last = localStorage.getItem("lastSection")
    if (last) {
      const el = document.querySelector(last)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" })
        }, 200)
      }
    }


    /* ---------- VISIT COUNTER BADGE ---------- */
    /* ---------- VISIT COUNTER ---------- */

    const visitsRaw: string | null = localStorage.getItem("visitCount")

    const visitNum: number = visitsRaw !== null
      ? parseInt(visitsRaw, 10) + 1
      : 1

    localStorage.setItem("visitCount", visitNum.toString())

    const badge: HTMLDivElement = document.createElement("div")
    badge.textContent = `Visits: ${visitNum}`

    Object.assign(badge.style, {
      position: "fixed",
      bottom: "12px",
      right: "12px",
      background: "#000",
      color: "#fff",
      padding: "6px 10px",
      borderRadius: "8px",
      fontSize: "12px",
      zIndex: "20000"
    } as CSSStyleDeclaration)

    document.body.appendChild(badge)



    /* ---------- EMAIL SIGNUP ---------- */
    const emailInput = document.getElementById("gmail") as HTMLInputElement | null
    const signupBtn = emailInput?.parentElement?.querySelector("a") as HTMLAnchorElement | null

    const shakeInput = () => {
      if (!emailInput) return
      emailInput.classList.remove("input-shake")
      void emailInput.offsetWidth
      emailInput.classList.add("input-shake")
    }

    emailInput?.addEventListener("input", () => {
      emailInput.setCustomValidity("")
    })

    const signupHandler = (e: Event) => {
      if (!emailInput || !signupBtn) return
      e.preventDefault()

      const email = emailInput.value.trim()
      emailInput.setCustomValidity("")

      if (email === "") {
        emailInput.setCustomValidity("Enter email")
        emailInput.reportValidity()
        shakeInput()
        return
      }

      if (!emailInput.checkValidity()) {
        emailInput.reportValidity()
        shakeInput()
        return
      }

      localStorage.setItem("subscriberEmail", email)

      const label = document.querySelector("label[for='gmail']") as HTMLElement | null
      if (label) label.style.display = "none"
      signupBtn.style.display = "none"

      const msg = document.createElement("div")
      msg.textContent = "Thank you for subscribing!"
      msg.style.fontWeight = "600"
      msg.style.padding = "10px 0"

      emailInput.replaceWith(msg)
    }

    signupBtn?.addEventListener("click", signupHandler)


    /* ---------- BRANCH TOGGLE (STRICTMODE SAFE) ---------- */

const signupBox = emailInput?.parentElement

if (signupBox) {

  // ✅ reuse if already created (prevents double-run duplication)
  let wrapper = signupBox.querySelector("#branch-wrapper") as HTMLDivElement | null
  let toggleBtn = signupBox.querySelector("#branch-toggle-btn") as HTMLButtonElement | null

  if (!wrapper) {
    const infoParas = signupBox.querySelectorAll("p")

    wrapper = document.createElement("div")
    wrapper.id = "branch-wrapper"
    wrapper.className = "slide-hidden"

    infoParas.forEach(p => wrapper!.appendChild(p))
    signupBox.appendChild(wrapper)
  }

  if (!toggleBtn) {
    toggleBtn = document.createElement("button")
    toggleBtn.id = "branch-toggle-btn"
    toggleBtn.className = "branch-toggle-btn"
    toggleBtn.innerHTML =
      '<i class="fa-solid fa-eye"></i> View Our Branches'

    signupBox.insertBefore(toggleBtn, wrapper)
  }

  let open = false

  const toggleHandler = () => {
    open = !open

    if (!wrapper || !toggleBtn) return

    if (open) {
      wrapper.className = "slide-open"
      toggleBtn.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i> Hide Branches'
    } else {
      wrapper.className = "slide-hidden"
      toggleBtn.innerHTML =
        '<i class="fa-solid fa-eye"></i> View Our Branches'
    }
  }

  toggleBtn.addEventListener("click", toggleHandler)
}


    /* ---------- VIEW MORE / LESS ---------- */
    const moreBtn = document.getElementById("viewMoreBtn") as HTMLElement | null
    const lessBtn = document.getElementById("viewLessBtn") as HTMLElement | null
    const extraPhotos = document.querySelectorAll("#photos .photo:nth-child(n+5)")

    const moreHandler = (e: Event) => {
      e.preventDefault()
      extraPhotos.forEach(el => (el as HTMLElement).style.display = "flex")
      if (moreBtn) moreBtn.style.display = "none"
      if (lessBtn) lessBtn.style.display = "inline"
    }

    const lessHandler = (e: Event) => {
      e.preventDefault()
      extraPhotos.forEach(el => (el as HTMLElement).style.display = "none")
      if (lessBtn) lessBtn.style.display = "none"
      if (moreBtn) moreBtn.style.display = "inline"
    }

    moreBtn?.addEventListener("click", moreHandler)
    lessBtn?.addEventListener("click", lessHandler)


    /* ---------- CLEANUP (React discipline) ---------- */
    return () => {
      if (sliderTimer) clearInterval(sliderTimer)
      if (testiTimer) clearInterval(testiTimer)

      window.removeEventListener("resize", placeNavLinks)
      hamburger.removeEventListener("click", hamburgerHandler)
      overlay.remove()

      navAnchorHandlers.forEach(([el, fn]) => el.removeEventListener("click", fn))
      sectionHandlers.forEach(([el, fn]) => el.removeEventListener("click", fn))

      signupBtn?.removeEventListener("click", signupHandler)
      moreBtn?.removeEventListener("click", moreHandler)
      lessBtn?.removeEventListener("click", lessHandler)
    }

  }, [])

  return (
  <div id="app">
    <Header />
    <Hero />
    <Content />
    <Menu />
    <Gift />
    <Tea />
    <Testimonials />
    <BestSellers />
    <Footer />
  </div>
)
}
