import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    if (!ScrollTrigger.isTouch) {
      return;
    }

    const containers = [...containerRef.current].filter(
      (container): container is HTMLDivElement => container !== null
    );
    const listeners = new Map<HTMLDivElement, () => void>();

    containers.forEach((container) => {
      container.classList.remove("what-noTouch");
      const handler = () => handleClick(container);
      listeners.set(container, handler);
      container.addEventListener("click", handler);
    });

    return () => {
      listeners.forEach((handler, container) => {
        container.removeEventListener("click", handler);
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            W<span className="do-h2">E BUILD</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line x1="0" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
              <line x1="100%" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
            </svg>
          </div>
          <div className="what-content what-noTouch" ref={(el) => setRef(el, 0)}>
            <div className="what-border1">
              <svg height="100%">
                <line x1="0" y1="0" x2="100%" y2="0" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>AI &amp; AUTOMATION</h3>
              <h4>Workflow Intelligence for Modern Businesses</h4>
              <p>
                Ocena designs AI-powered workflows, copilots, and automation systems that reduce repetitive work and improve response speed,
                operations, and customer experience.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">LLMs &amp; agents</div>
                <div className="what-tags">Workflow design</div>
                <div className="what-tags">Automation orchestration</div>
                <div className="what-tags">RAG systems</div>
                <div className="what-tags">Integrations</div>
                <div className="what-tags">Ops enablement</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div className="what-content what-noTouch" ref={(el) => setRef(el, 1)}>
            <div className="what-border1">
              <svg height="100%">
                <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>PRODUCT ENGINEERING</h3>
              <h4>Full Stack Delivery Built for Launch and Scale</h4>
              <p>
                We build the systems behind ambitious products: frontend, backend, APIs, data, dashboards, blockchain surfaces, and cloud
                infrastructure with production-ready quality.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">React &amp; Next.js</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">Python</div>
                <div className="what-tags">REST &amp; real-time APIs</div>
                <div className="what-tags">MongoDB &amp; SQL</div>
                <div className="what-tags">Cloud &amp; deployment</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
