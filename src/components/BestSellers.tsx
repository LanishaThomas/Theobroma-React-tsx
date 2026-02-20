export default function BestSellers() {
  return (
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
  )
}