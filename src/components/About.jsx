import "./About.css";

function About() {
  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="about">
        {/* LEFT TEXT */}
        <div className="about-text">
          <h1>ABOUT</h1>

          <p>
            Kombucha isn’t new. It’s been around for over 2,000 years, often
            called the “Elixir of Life.”
          </p>

          <p>At its core, it’s simple: tea, sugar, and time.</p>

          <p>
            Through a natural fermentation process, a culture of bacteria and
            yeast (called SCOBY) transforms sweet tea into something completely
            different - slightly tangy, lightly fizzy, and alive with good
            bacteria.
          </p>

          <p>That’s where the magic happens.</p>

          <p>
            Kombucha is known for supporting gut health, improving digestion,
            and giving a light, natural boost without the crash.
          </p>

          <p className="about-end">
            Still curious? Check out the Why Us section - that’s where we
            actually talk.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="about-image">
          <img src="/assets/kombucha-benefits.jpg" alt="Kombucha benefits" />
        </div>
      </section>

      {/* WHY US SECTION (SEPARATE) */}
      <section id="why" className="why-us-section">
        <div className="why-us">
          <h1>WHY US</h1>

          <p>
            We didn’t start Ayurbrew Kombucha just to give you another drink.
          </p>

          <p>We started it because plain drinks are boring.</p>

          <p>
            Somewhere between ancient fermentation and late-night “what if we
            made this better?” ideas, Ayurbrew happened.
          </p>

          <p>
            We took something that’s been around for 2,000 years and gave it
            better flavors, better vibes, and a personality that actually
            matches your mood.
          </p>

          <p>No overthinking. No fake stuff. No trying too hard.</p>

          <p>
            Just real fermentation, real ingredients, and a drink that doesn’t
            feel like a compromise.
          </p>

          <p>
            Sip it when you’re tired. <br />
            Sip it when you’re thriving. <br />
            Sip it just because you can.
          </p>

          <p>
            This isn’t just about what you drink. It’s about how it makes you
            feel.
          </p>

          <p className="about-end">
            And honestly? You’ll get it after the first sip.
          </p>
        </div>
      </section>
    </>
  );
}

export default About;
