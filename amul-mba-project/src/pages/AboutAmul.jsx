
import React from "react";
import {
  Building2,
  Users,
  Package,
  Award,
  Target,
  Network,
  Milk,
  TrendingUp,
} from "lucide-react";
import "../styles/AboutAmul.css";

const highlights = [
  {
    icon: Users,
    title: "Cooperative Model",
    description:
      "A cooperative structure connecting milk producers with processing, marketing and distribution activities.",
  },
  {
    icon: Package,
    title: "Wide Product Range",
    description:
      "A diverse portfolio including milk, butter, cheese, ghee, paneer, curd and ice cream.",
  },
  {
    icon: Award,
    title: "Brand Identity",
    description:
      "Recognised for dairy products, memorable advertising and an established retail presence.",
  },
  {
    icon: TrendingUp,
    title: "Consumer Relevance",
    description:
      "An appropriate brand for studying product preferences, customer satisfaction and repeat purchasing.",
  },
];

function AboutAmul() {
  return (
    <div className="research-page about-amul-page">
      <div className="research-heading">
        <span>COMPANY PROFILE</span>
        <h1>About Amul</h1>
        <p>
          An overview of Amul, its cooperative structure, product portfolio
          and relevance to consumer buying behaviour.
        </p>
      </div>

      {/* Company Overview */}
      <section className="amul-overview">
        <div className="amul-overview-content">
          <span className="amul-eyebrow">COMPANY OVERVIEW</span>
          <h2>Understanding the Amul Brand</h2>

          <p>
            Amul is a well-known Indian dairy brand associated with the
            Gujarat Cooperative Milk Marketing Federation (GCMMF). It
            represents a cooperative model in which milk producers work
            together through a network of dairy cooperatives.
          </p>

          <p>
            The brand offers a wide range of dairy products and has
            established a familiar presence in the Indian food market.
          </p>

          <div className="amul-overview-tag">
            <Building2 size={17} />
            <span>Gujarat Cooperative Milk Marketing Federation</span>
          </div>
        </div>

        <div className="amul-overview-visual">
          <div className="amul-logo-circle">
            <Milk size={58} strokeWidth={1.5} />
          </div>
          <h3>AMUL</h3>
          <span>THE TASTE OF INDIA</span>
          <div className="amul-visual-line" />
          <p>Indian Dairy Cooperative Brand</p>
        </div>
      </section>

      {/* Company Highlights */}
      <section className="amul-section">
        <div className="amul-section-heading">
          <div>
            <span>KEY HIGHLIGHTS</span>
            <h2>What Makes Amul Relevant?</h2>
          </div>
          <p>
            Important aspects of the brand considered in this research.
          </p>
        </div>

        <div className="analysis-grid amul-highlights-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="research-panel amul-highlight-card" key={index}>
                <div className="amul-highlight-icon">
                  <Icon size={23} />
                </div>
                <span className="amul-card-number">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cooperative Model */}
      <section className="research-panel amul-cooperative">
        <div className="amul-section-heading">
          <div>
            <span>ORGANISATIONAL STRUCTURE</span>
            <h2>Understanding the Cooperative Model</h2>
          </div>
        </div>

        <p className="amul-cooperative-intro">
          The cooperative system connects milk producers with the wider
          dairy value chain. It supports organised milk collection,
          processing and marketing.
        </p>

        <div className="amul-process">
          <div className="amul-process-item">
            <div className="amul-process-icon">
              <Users size={24} />
            </div>
            <h4>Milk Producers</h4>
            <p>Farmers contribute milk to cooperative societies.</p>
          </div>

          <div className="amul-process-arrow">→</div>

          <div className="amul-process-item">
            <div className="amul-process-icon">
              <Network size={24} />
            </div>
            <h4>Dairy Cooperatives</h4>
            <p>Milk collection and organised processing network.</p>
          </div>

          <div className="amul-process-arrow">→</div>

          <div className="amul-process-item">
            <div className="amul-process-icon">
              <Building2 size={24} />
            </div>
            <h4>Marketing Federation</h4>
            <p>Brand marketing and product distribution activities.</p>
          </div>
        </div>
      </section>

      {/* Product Portfolio */}
      <section className="research-panel amul-product-section">
        <div className="amul-section-heading">
          <div>
            <span>PRODUCT PORTFOLIO</span>
            <h2>Major Product Categories</h2>
          </div>
        </div>

        <div className="amul-product-tags">
          {[
            "Milk",
            "Butter",
            "Cheese",
            "Ghee",
            "Ice Cream",
            "Paneer",
            "Curd",
            "Buttermilk",
          ].map((product) => (
            <span key={product}>{product}</span>
          ))}
        </div>
      </section>

      {/* Research Purpose */}
      <section className="amul-research-purpose">
        <div className="amul-purpose-icon">
          <Target size={29} />
        </div>

        <div>
          <span>RESEARCH CONNECTION</span>
          <h2>Purpose of Studying Amul</h2>
          <p>
            This project aims to understand consumer awareness, product
            preferences, buying frequency, satisfaction and loyalty towards
            Amul products. The research findings and conclusions will be
            based on the primary survey responses collected for this study.
          </p>
        </div>
      </section>
    </div>
  );
}

export default AboutAmul;
