export default function Header() {
  return (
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
    </div>
  )
}