export default function Footer() {
  return (
    <>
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
    </>
  )
}