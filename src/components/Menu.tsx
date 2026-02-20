export default function Menu() {
  return (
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
  )
}