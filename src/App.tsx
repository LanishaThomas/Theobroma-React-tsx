import { useEffect } from "react"
import "./index.css"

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
      <div id="main">
        <div id="header">
          <div id="top">
            Upto Rs. 200 OFF on the First Order. T&C apply.
          </div>
          <hr />

          <div id="nav">
            <div id="hamburger">&#9776;</div>

            <div id="logo">
              <img src="/assets/theologo.png" alt="logo" />
            </div>

            <div id="nav-links" className="mobile-panel">
              <ul>
                <li><a href="#content">ABOUT US</a></li>
                <li><a href="#menu">PRODUCTS</a></li>
                <li><a href="#best">SPECIALITY CAKES</a></li>
                <li><a href="#footer">FIND US</a></li>
                <li><a href="#footer">CONTACT US</a></li>
              </ul>
            </div>

            <div id="search">
              <button className="btn-search">
                <span className="label">SEARCH</span>
                <span className="icon">
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <path d="M21 21l-4.35-4.35m1.85-5.65a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"
                      stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                </span>
              </button>

              <a style={{ textDecoration: "none" }}
                 href="https://order.theobroma.in/order/theobroma-pali-hill-mumbai">
                <button className="btn-order">
                  ORDER ONLINE
                </button>
              </a>
            </div>
          </div>

          <hr />
        </div>

        <div id="hero">
          <div className="slider-track" id="sliderTrack">
            <img src="/assets/Cake-Wesbite-Desktop.png" alt="" />
            <img src="/assets/Dessert-Wesbite-Desktop.png" alt="" />
            <img src="/assets/Gifting-Wesbite-Desktop.png" alt="" />
            <img src="/assets/strawberry-cake.png" alt="" />
            <img src="/assets/chocolate.png" alt="" />
            <img src="/assets/fruits-cake.jpg" alt="" />
          </div>
        </div>
      </div>

      <div id="content">
        <div id="head">
          <h1>Food of The Gods, Freshly Baked!</h1>
          <p>Since 2004, we've been serving our guests the best quality treats, traditionally made and presented with care.</p>
        </div>

        <div id="content2">
          <div id="one">
            <h2>AUTHENTIC RECIPES</h2>
            <p>Our products are based ontraditional home-style recipes using fresh ingredients.</p>
            <h2>BAKED WITH LOVE</h2>
            <p>Our passion for baking is poured intoevery recipe, serving smiles on a plate everyday.</p>
          </div>

          <div id="two">
            <img src="/assets/theo-home.png" alt="img" />
          </div>

          <div id="three">
            <h2>COMMITTED TO QUALITY</h2>
            <p>From our ingredients to ourkitchen operations & guest services, we always prioritize quality.</p>
            <h2>HONESTLY PRICED</h2>
            <p>We constantly strive to offer the best products at the right prices.</p>
          </div>
        </div>
      </div>

      <div id="Know">
        <a href="https://theobroma.in/pages/about">KNOW MORE</a>
      </div>

      <div id="menu">
        <div id="menu-head">
          <h2>OUR PRODUCTS</h2>
        </div>

        <div id="photos">

          <div className="photo">
            <img src="/assets/redvelvet-theo.png" alt="img" />
            <h3>CAKES</h3>
          </div>

          <div className="photo">
            <img src="/assets/brownies-theo.png" alt="img" />
            <h3>BROWNIES</h3>
          </div>

          <div className="photo">
            <img src="/assets/cupcakes-theo.png" alt="img" />
            <h3>DESSERTS & CUPCAKES</h3>
          </div>

          <div className="photo">
            <img src="/assets/pastries-theo.png" alt="img" />
            <h3>PASTRIES</h3>
          </div>

          <div className="photo">
            <img src="/assets/Delicacies-08_1a5c1fba-004d-48ba-90af-9f6764e33b11_grande.png" alt="img" />
            <h3>Croissants & Danishes</h3>
          </div>

          <div className="photo">
            <img src="/assets/Delicacies-10_grande.png" alt="img" />
            <h3>Sandwiches & Savouries</h3>
          </div>

          <div className="photo">
            <img src="/assets/Delicacies-11_grande.png" alt="img" />
            <h3>Beverages</h3>
          </div>

          <div className="photo">
            <img src="/assets/Yule_Log_1_grande.png" alt="img" />
            <h3>Christmas Specials</h3>
          </div>

        </div>

        <div id="Know3">
          <a href="#menu" id="viewMoreBtn">VIEW MORE</a>
          <a href="#menu" id="viewLessBtn" style={{ display: "none" }}>VIEW LESS</a>
        </div>
      </div>

      <div id="gift">
        <div id="gift-head">
          <h2>Packed with love & <br /> all your favourites!</h2>
          <p>Now gift your loved ones our special hampers curated with our signature products.</p>
          <a href="https://theobroma.in/collections/gifting">KNOW MORE</a>
        </div>

        <div id="gift-img">
          <img src="/assets/Hamper_Gifting.png" alt="img" />
        </div>
      </div>

      <div id="tea">
        <div id="gif">
          <img src="/assets/Tea-Cakes.gif" alt="img" />
        </div>

        <div id="Tea-Time">
          <h2>Tea-Time Delights</h2>
          <p>Pick the perfect companion for your tea (or coffee!) from a range of tea cakes & more.</p>
          <div id="Know2">
            <a href="https://theobroma.in/collections/tea-cakes">KNOW MORE</a>
          </div>
        </div>

        <img src="/assets/teapot.png" alt="Teapot" className="teapot" />
      </div>

      <div id="review-wrapper">
        <img src="/assets/cupcake-1.png" className="cupcake left" alt="" />
        <img src="/assets/cupcake-2.png" className="cupcake right" alt="" />

        <div id="review">
          <h2>Testimonials</h2>

          <div className="review-photo">
            <img src="/assets/double-quotes.png" alt="quotes" />
          </div>

          <div className="testimonial-window">
            <div className="testimonial-track" id="testimonialTrack">

              <div className="testimonial">
                <p>I love all the Theobroma products but the chocolate overload brownie has been my all time favourite and truly justifies its name with its rich chocolate gooeyness. Theobroma is truly my favourite place.</p>
                <h3>Meenakshi Verma, Pune</h3>
              </div>

              <div className="testimonial">
                <p>The red velvet cake was unbelievably soft and fresh. Every bite felt premium and comforting. This is my go-to place for every celebration.</p>
                <h3>Rahul Sharma, Mumbai</h3>
              </div>

              <div className="testimonial">
                <p>The pastries are always perfectly balanced, not too sweet and never dry. You can taste the quality in every layer.</p>
                <h3>Ananya Iyer, Bengaluru</h3>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div id="best">
        <h2>Our Best-Sellers</h2>

        <div id="imgg">

          {[
            ["FreshCreamPineappleCake.jpg","pineapple2.png","Fresh Cream Pineapple Cake"],
            ["OverloadBrownie.jpg","brownie3.jpg","Overload Brownie"],
            ["DenseLoaf.jpg","DesnseLoaf2.png","Dense Loaf"],
            ["BakedVadaPav.png","BakedVadaPav.png","Baked Vada Pav"],
            ["BlueberryCheesecakeCup.jpg","Cheesecake2.png","Blueberry Cheesecake Cup"],
            ["ChocoholicPastry.jpg","ChocoholicPastry.jpg","Choco Fudge Cake"],
            ["ChocolateChipCookies.png","HIGHRESEgglessChocolateChipCookies-Square.png","Chocolate Chip Cookies"],
            ["ButterPalmier.png","ButterPalmier02.jpg","Butter Palmiers"]
          ].map(([a,b,t]) => (
            <div className="best-img" key={t}>
              <img src={`/assets/${a}`} alt="" className="img1"/>
              <img src={`/assets/${b}`} alt="" className="img2"/>
              <h4>{t}</h4>
            </div>
          ))}

        </div>

        <div id="margin">
          <h3 id="like">Like Our Products?</h3>
          <p id="like-description">Treat yourself to your favourite Theobroma products or surprise your loved ones with an edible gift.</p>

          <div id="Order-online">
            <a href="https://order.theobroma.in/order/theobroma-pali-hill-mumbai">Order Online</a>
          </div>

          <div className="best-extra">
            <img src="/assets/horse.png" alt="horse" />
          </div>
        </div>
      </div>

      <hr />

      <div id="footer">
        <div>
          <img src="/assets/theo-logo-2.png" alt="theo" />
        </div>

        <div id="links">
          <a href="#">OUR STORY</a>
          <a href="#">OUR PRODUCTS</a>
          <a href="#">SPECIALITY CAKES</a>
          <a href="#">BLOGS</a>
          <a href="#">CSR</a>
          <a href="#">HTML SITEMAP</a>
        </div>

        <div>
          <a href="#">PRIVACY POLICY</a>
          <a href="#">COOKIE POLICY</a>
          <a href="#">REFUND POLICY</a>
          <a href="#">FAQs</a>
          <a href="#">NUTRITIONAL INFORMATION</a>
        </div>

        <div className="top-bar">

          <div className="contact-info">
            <div className="contact-item">
              <i className="fa-solid fa-phone"></i>
              <span>+91 8182-881881</span>
            </div>

            <div className="contact-item">
              <i className="fa-solid fa-envelope"></i>
              <span>contact@theobroma.in</span>
            </div>
          </div>

          <br />

          <div className="social-icons">
            <a href="https://www.youtube.com/channel/UCoT6FW4ITrBtZU08cy-VoyA/featured" className="social-btn">
              <i className="fa-brands fa-youtube"></i>
            </a>
            <a href="https://www.instagram.com/Theobromapatisserie/" className="social-btn">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://www.facebook.com/theobromaindia" className="social-btn">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
          </div>

        </div>

        <div>
          <label htmlFor="gmail">Sign Up for Updates</label>
          <input type="email" id="gmail" placeholder="Enter your email..." />
          <a href="#">SIGN UP</a>

          <p>
            OUR STORES - <br />
            Agra | Ahmedabad | Ambala | Anand | Bengaluru | Chandigarh-Mohali | Chennai | Coimbatore | Dehradun | Delhi | Faridabad | Ghaziabad | Gurgaon | Goa | Hyderabad | Indore | Jaipur | Jalandhar | Kanpur | Karnal | Lucknow | Ludhiana | Meerut | Mumbai | Mysore | Nagpur | Nashik | Navi Mumbai | Noida | Patiala | Prayagraj | Pune | Raipur | Rajkot | Rohtak | Surat | Thane | Vadodara | Varanasi | Vijaywada
          </p>

          <p>
            FRANCHISE DISCLAIMER - Theobroma does not offer any franchise, dealership or distributorship opportunities. Any claim to the contrary is unauthorised and fraudulent. Theobroma disclaims all liability arising from it.
          </p>
        </div>
      </div>
    </div>
  )
}
