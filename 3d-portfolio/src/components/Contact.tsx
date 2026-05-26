import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="https://www.linkedin.com/company/ocenasmartsolutions"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — ocenasmartsolutions
              </a>
            </p>
            <h4>Reach us</h4>
            <p>+91 7652992906</p>
            <p>AI, Full Stack, Blockchain, Cloud, and Automation delivery</p>
          </div>
          <div className="contact-box">
            <h4>Links</h4>
            <a
              href="https://www.linkedin.com/company/ocenasmartsolutions"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/ocenasmartsolutions"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
            <a
              href="https://calendar.app.google/pw23w5zRT3ar3JKbA"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Book a Meeting <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Ocena Smart Solutions</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
