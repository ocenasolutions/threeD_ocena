import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Ocena <span>&</span>
          <br /> delivery focus
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Systems</h4>
                <h5>Automation &amp; agents</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building AI-assisted workflows, intelligent support systems,
              internal tooling, and automation layers for businesses that need
              faster execution with less manual overhead.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Products</h4>
                <h5>Web, app, dashboard delivery</h5>
              </div>
              <h3>CORE</h3>
            </div>
            <p>
              Shipping product experiences from strategy to launch with frontend,
              backend, APIs, admin systems, and responsive interfaces designed
              for real users and ongoing growth.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Blockchain</h4>
                <h5>Wallets, exchanges, dApps</h5>
              </div>
              <h3>WEB3</h3>
            </div>
            <p>
              Creating blockchain-facing products with a strong focus on trust,
              usability, fast interactions, and clear product architecture.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Operational Systems</h4>
                <h5>CRM, ERP, business tooling</h5>
              </div>
              <h3>SCALE</h3>
            </div>
            <p>
              Designing internal platforms that improve reporting, lead flow,
              business visibility, and daily execution across teams.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
