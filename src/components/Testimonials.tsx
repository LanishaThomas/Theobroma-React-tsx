export default function Testimonials() {
  return (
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
  )
}