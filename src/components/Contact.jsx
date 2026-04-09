import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h1>CONTACT US</h1>

      <div className="contact-box">
        <p>
          <strong>Name:</strong> Vijayaragavan Rao
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          <a
            href="https://wa.me/919080869303"
            target="_blank"
            rel="noopener noreferrer"
          >
            9080869303
          </a>
        </p>

        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:njvv150@gmail.com?subject=Kombucha Inquiry&body=Hey, I want to know more about your products!">
            njvv150@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;
