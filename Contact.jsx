import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <h2>Contact Me</h2>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <input type="Message"placeholder="Message" />
        <input type="Send" placeholder="Send"/>
      </form>
    </section>
  );
}

export default Contact;