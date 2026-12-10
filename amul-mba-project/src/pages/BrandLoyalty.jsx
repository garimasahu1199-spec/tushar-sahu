
import React, { useEffect, useMemo, useState } from "react";
import { getResponses } from "../data/researchData";
import "../styles/BrandLoyalty.css";

/* =========================================
   BRAND LOYALTY FACTORS
========================================= */

const loyaltyFactors = [
  {
    number: "01",
    icon: "🤝",
    title: "Brand Trust",
    description:
      "Brand trust develops when consumers feel confident about a brand's identity, product information and consistency. Amul's long association with dairy products and its farmer cooperative background form an important part of its brand identity.",
    example:
      "Consumer confidence in the Amul brand and its dairy product range.",
  },
  {
    number: "02",
    icon: "⭐",
    title: "Customer Satisfaction",
    description:
      "Customer satisfaction refers to the extent to which a product meets or fulfils consumer expectations. Taste, freshness, quality, packaging, availability and value for money can influence satisfaction.",
    example:
      "A consumer's experience after purchasing Amul milk, butter or cheese.",
  },
  {
    number: "03",
    icon: "🔁",
    title: "Repeat Purchase",
    description:
      "Repeat purchase occurs when a customer buys the same brand again. Regular household requirements and a satisfactory previous experience may encourage consumers to continue purchasing a brand.",
    example:
      "Buying Amul milk or butter repeatedly for household use.",
  },
  {
    number: "04",
    icon: "💬",
    title: "Brand Recommendation",
    description:
      "Recommendation refers to a consumer's willingness to suggest a brand to friends, relatives or other people. Positive product experiences may encourage word-of-mouth communication.",
    example:
      "Suggesting an Amul product to family members or friends.",
  },
  {
    number: "05",
    icon: "🛒",
    title: "Brand Preference",
    description:
      "Brand preference means choosing one brand over competing alternatives. Consumers may consider taste, price, product quality, availability, packaging and personal experience before making a choice.",
    example:
      "Choosing an Amul product when similar dairy brands are available.",
  },
  {
    number: "06",
    icon: "❤️",
    title: "Emotional Connection",
    description:
      "An emotional connection develops when consumers associate a brand with familiarity, personal experiences or household habits. Such associations can contribute to a long-term relationship with a brand.",
    example:
      "A family continuing to purchase a familiar dairy brand over time.",
  },
];

/* =========================================
   LOYALTY STAGES
========================================= */

const loyaltyStages = [
  {
    step: "01",
    title: "Brand Awareness",
    description:
      "Consumers become familiar with Amul through its products, packaging, advertising and availability in the market.",
  },
  {
    step: "02",
    title: "First Purchase",
    description:
      "Consumers try a product based on their needs, price, availability, recommendations or previous brand awareness.",
  },
  {
    step: "03",
    title: "Product Experience",
    description:
      "Consumers evaluate their experience in terms of taste, quality, freshness, price and satisfaction.",
  },
  {
    step: "04",
    title: "Repeat Purchase",
    description:
      "A satisfactory experience may encourage consumers to choose the same brand during subsequent purchases.",
  },
  {
    step: "05",
    title: "Brand Recommendation",
    description:
      "Satisfied consumers may recommend the brand to others, contributing to positive word-of-mouth.",
  },
];

/* =========================================
   CHART HELPERS
========================================= */

const loyaltyColors = [
  "#244a78",
  "#3976ae",
  "#68a2d2",
  "#91bddf",
  "#b5d5ed",
  "#527fa9",
];

const getLabel = (value) => {
  if (value === undefined || value === null) return "";
  return String(value).trim();
};

const makeCounts = (responses, field) => {
  const counts = {};

  responses.forEach((response) => {
    const label = getLabel(response[field]);

    if (label) {
      counts[label] = (counts[label] || 0) + 1;
    }
  });

  return Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
};

const getTotal = (items) =>
  items.reduce((sum, item) => sum + item.count, 0);

const normalize = (value) =>
  getLabel(value).toLowerCase().replace(/\s+/g, " ");

/* Counts positive satisfaction responses without
   accidentally counting "Dissatisfied" as positive. */

const isPositiveSatisfaction = (value) => {
  const label = normalize(value);

  return (
    label === "satisfied" ||
    label === "very satisfied"
  );
};

const isYes = (value) => normalize(value) === "yes";

/* =========================================
   EMPTY CHART
========================================= */

function LoyaltyEmptyChart() {
  return (
    <div className="loyalty-empty-chart">
      <div className="loyalty-empty-icon">▥</div>
      <h3>No survey responses available</h3>
      <p>
        Submit responses through the Survey page to display
        actual brand loyalty analysis.
      </p>
    </div>
  );
}

/* =========================================
   CHART HEADER
========================================= */

function LoyaltyChartHeader({ title, subtitle, total }) {
  return (
    <div className="loyalty-chart-heading">
      <div>
        <span className="loyalty-chart-kicker">
          SURVEY ANALYSIS
        </span>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>

      <span className="loyalty-chart-total">
        {total} responses
      </span>
    </div>
  );
}

/* =========================================
   BAR CHART
========================================= */

function LoyaltyBarChart({
  title,
  subtitle,
  items,
  total,
}) {
  if (!total || !items.length) {
    return (
      <article className="loyalty-chart-card">
        <LoyaltyChartHeader
          title={title}
          subtitle={subtitle}
          total={0}
        />
        <LoyaltyEmptyChart />
      </article>
    );
  }

  const max = Math.max(...items.map((item) => item.count), 1);

  return (
    <article className="loyalty-chart-card">
      <LoyaltyChartHeader title={title} subtitle={subtitle} total={total} />

      <div className="loyalty-bar-chart">
        {items.map((item, index) => {
          const percentage = (item.count / total) * 100;

          return (
            <div className="loyalty-bar-row" key={item.label}>
              <div className="loyalty-bar-label">
                <span>{item.label}</span>
                <strong>
                  {item.count} ({percentage.toFixed(1)}%)
                </strong>
              </div>

              <div className="loyalty-bar-track">
                <div
                  className="loyalty-bar-fill"
                  style={{
                    width: `${(item.count / max) * 100}%`,
                    background:
                      loyaltyColors[index % loyaltyColors.length],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

/* =========================================
   PIE / DOUGHNUT CHART
========================================= */

function LoyaltyPieChart({
  title,
  subtitle,
  items,
  total,
  donut = false,
}) {
  if (!total || !items.length) {
    return (
      <article className="loyalty-chart-card">
        <LoyaltyChartHeader
          title={title}
          subtitle={subtitle}
          total={0}
        />
        <LoyaltyEmptyChart />
      </article>
    );
  }

  let current = 0;

  const gradient = items
    .map((item, index) => {
      const start = current;
      current += (item.count / total) * 100;

      return `${loyaltyColors[index % loyaltyColors.length]} ${start}% ${current}%`;
    })
    .join(", ");

  return (
    <article className="loyalty-chart-card">
      <LoyaltyChartHeader title={title} subtitle={subtitle} total={total} />

      <div className="loyalty-pie-layout">
        <div
          className={`loyalty-pie-visual ${
            donut ? "loyalty-donut" : ""
          }`}
          style={{
            background: `conic-gradient(${gradient})`,
          }}
        >
          {donut && (
            <div className="loyalty-donut-center">
              <strong>{total}</strong>
              <span>Responses</span>
            </div>
          )}
        </div>

        <div className="loyalty-chart-legend">
          {items.map((item, index) => {
            const percentage = (item.count / total) * 100;

            return (
              <div className="loyalty-legend-item" key={item.label}>
                <span
                  className="loyalty-legend-dot"
                  style={{
                    background:
                      loyaltyColors[index % loyaltyColors.length],
                  }}
                />

                <span className="loyalty-legend-name">
                  {item.label}
                </span>

                <strong>{item.count}</strong>
                <small>{percentage.toFixed(1)}%</small>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}

/* =========================================
   COMPARATIVE BAR CHART
========================================= */

function LoyaltyComparisonChart({ items, total }) {
  if (!total || !items.length) {
    return (
      <article className="loyalty-chart-card">
        <LoyaltyChartHeader
          title="Brand Preference Indicators"
          subtitle="Comparison of positive loyalty indicators"
          total={0}
        />
        <LoyaltyEmptyChart />
      </article>
    );
  }

  return (
    <article className="loyalty-chart-card loyalty-comparison-card">
      <LoyaltyChartHeader
        title="Brand Preference Indicators"
        subtitle="Comparison of positive responses across key loyalty measures"
        total={total}
      />

      <div className="loyalty-comparison-chart">
        {items.map((item, index) => (
          <div className="loyalty-comparison-item" key={item.label}>
            <div className="loyalty-comparison-top">
              <span>{item.label}</span>
              <strong>
                {item.count} / {item.total}
              </strong>
            </div>

            <div className="loyalty-comparison-track">
              <div
                className="loyalty-comparison-fill"
                style={{
                  width: `${item.percentage}%`,
                  background:
                    loyaltyColors[index % loyaltyColors.length],
                }}
              />
            </div>

            <div className="loyalty-comparison-bottom">
              <span>Positive responses</span>
              <strong>{item.percentage.toFixed(1)}%</strong>
            </div>
          </div>
        ))}
      </div>

      <p className="loyalty-comparison-note">
        Percentages are calculated separately using the valid
        answers available for each survey question.
      </p>
    </article>
  );
}

/* =========================================
   MAIN BRAND LOYALTY PAGE
========================================= */

function BrandLoyalty() {
  const [responses, setResponses] = useState(
    () => getResponses() || []
  );

  /* Automatically refresh after survey submission */

  useEffect(() => {
    const refreshData = () => {
      setResponses(getResponses() || []);
    };

    window.addEventListener(
      "amul-survey-updated",
      refreshData
    );

    window.addEventListener("storage", refreshData);

    return () => {
      window.removeEventListener(
        "amul-survey-updated",
        refreshData
      );

      window.removeEventListener("storage", refreshData);
    };
  }, []);

  /* Actual survey chart calculations */

  const chartData = useMemo(() => {
    const satisfaction = makeCounts(responses, "satisfaction");
    const repeatPurchase = makeCounts(responses, "repeatPurchase");
    const recommendation = makeCounts(responses, "recommendation");

    const validSatisfaction = responses.filter(
      (item) => getLabel(item.satisfaction)
    );

    const positiveSatisfaction = validSatisfaction.filter(
      (item) => isPositiveSatisfaction(item.satisfaction)
    ).length;

    const validRepeat = responses.filter(
      (item) => getLabel(item.repeatPurchase)
    );

    const positiveRepeat = validRepeat.filter(
      (item) => isYes(item.repeatPurchase)
    ).length;

    const validRecommendation = responses.filter(
      (item) => getLabel(item.recommendation)
    );

    const positiveRecommendation = validRecommendation.filter(
      (item) => isYes(item.recommendation)
    ).length;

    const comparison = [
      {
        label: "Customer Satisfaction",
        count: positiveSatisfaction,
        total: validSatisfaction.length,
      },
      {
        label: "Repeat Purchase Intention",
        count: positiveRepeat,
        total: validRepeat.length,
      },
      {
        label: "Brand Recommendation",
        count: positiveRecommendation,
        total: validRecommendation.length,
      },
    ]
      .filter((item) => item.total > 0)
      .map((item) => ({
        ...item,
        percentage: (item.count / item.total) * 100,
      }));

    return {
      satisfaction,
      repeatPurchase,
      recommendation,
      comparison,
    };
  }, [responses]);

  return (
    <div className="brand-loyalty-page">

      {/* HERO SECTION */}

      <section className="loyalty-hero">
        <div className="loyalty-hero-content">
          <span className="loyalty-eyebrow">
            BRAND RELATIONSHIP & CONSUMER RESEARCH
          </span>

          <h1>
            Brand Loyalty
            <span> Towards Amul Products</span>
          </h1>

          <p>
            A study of consumer trust, satisfaction, brand preference,
            repeat purchasing and recommendation behaviour towards
            Amul dairy products.
          </p>

          <div className="loyalty-hero-tags">
            <span>Brand Trust</span>
            <span>Customer Satisfaction</span>
            <span>Repeat Purchase</span>
          </div>
        </div>

        <div className="loyalty-hero-visual">
          <div className="loyalty-circle">
            <span className="loyalty-heart">♥</span>
            <strong>AMUL</strong>
            <small>Brand Relationship</small>
          </div>

          <div className="loyalty-floating-card">
            <span>★</span>
            Consumer Loyalty
          </div>
        </div>
      </section>

      {/* MEANING */}

      <section className="loyalty-intro research-panel">
        <div className="loyalty-section-label">
          UNDERSTANDING THE CONCEPT
        </div>

        <h2>Meaning of Brand Loyalty</h2>

        <p>
          Brand loyalty refers to a consumer's favourable attitude and
          continued preference for a particular brand over competing
          brands. It is reflected through repeated purchases, brand
          preference, positive recommendations and willingness to
          continue using the brand.
        </p>

        <p>
          In the dairy industry, brand loyalty can be influenced by
          product quality, taste, freshness, price, availability,
          customer satisfaction and consumer trust. However, loyalty
          may differ from one customer to another depending on
          individual needs and purchasing experiences.
        </p>
      </section>

      {/* ACTUAL SURVEY CHARTS */}

      <section className="loyalty-analytics-section">
        <div className="loyalty-analytics-heading">
          <div>
            <span className="loyalty-section-label">
              PRIMARY DATA / SURVEY RESULTS
            </span>

            <h2>Brand Loyalty – Survey Analysis</h2>

            <p>
              Actual graphical analysis of customer satisfaction,
              repeat purchase intention and brand recommendation.
            </p>
          </div>

          <div className="loyalty-response-counter">
            <strong>{responses.length}</strong>
            <span>Total Responses</span>
          </div>
        </div>

        <div className="loyalty-chart-grid">

          <LoyaltyBarChart
            title="Customer Satisfaction"
            subtitle="Respondents' satisfaction levels towards Amul products"
            items={chartData.satisfaction}
            total={getTotal(chartData.satisfaction)}
          />

          <LoyaltyPieChart
            title="Repeat Purchase Intention"
            subtitle="Whether consumers intend to purchase Amul products again"
            items={chartData.repeatPurchase}
            total={getTotal(chartData.repeatPurchase)}
            donut
          />

          <LoyaltyPieChart
            title="Brand Recommendation"
            subtitle="Respondents' willingness to recommend Amul products"
            items={chartData.recommendation}
            total={getTotal(chartData.recommendation)}
          />

          <LoyaltyComparisonChart
            items={chartData.comparison}
            total={responses.length}
          />

        </div>

        <div className="loyalty-chart-note">
          <strong>Research Note:</strong> These charts use responses
          saved through the project survey. Positive satisfaction
          includes "Satisfied" and "Very Satisfied". Positive repeat
          purchase and recommendation include "Yes" responses.
          Each indicator uses its own valid response count.
        </div>
      </section>

      {/* AMUL BRAND CONTEXT */}

      <section className="loyalty-amul-section">
        <div className="loyalty-section-heading">
          <span>BRAND BACKGROUND</span>
          <h2>Understanding Amul's Brand Identity</h2>
          <p>
            The cooperative background and product portfolio provide
            important context for studying consumer relationships
            with the Amul brand.
          </p>
        </div>

        <div className="loyalty-amul-grid">
          <article className="loyalty-amul-card">
            <span className="loyalty-card-icon">🏛️</span>
            <h3>Cooperative Foundation</h3>
            <p>
              The Amul cooperative movement began in Anand, Gujarat,
              in 1946. Its development is associated with the
              collective efforts of milk producers.
            </p>
          </article>

          <article className="loyalty-amul-card">
            <span className="loyalty-card-icon">👨‍🌾</span>
            <h3>Farmer-Based Model</h3>
            <p>
              Amul operates through a cooperative network connecting
              village dairy societies, district milk unions and
              Gujarat Cooperative Milk Marketing Federation (GCMMF).
            </p>
          </article>

          <article className="loyalty-amul-card">
            <span className="loyalty-card-icon">🥛</span>
            <h3>Diverse Product Range</h3>
            <p>
              Its dairy portfolio includes milk, butter, cheese,
              ghee, paneer, curd, ice cream and other dairy-based
              products.
            </p>
          </article>

          <article className="loyalty-amul-card">
            <span className="loyalty-card-icon">📢</span>
            <h3>Brand Communication</h3>
            <p>
              Amul uses brand communication and advertising to
              maintain consumer awareness and strengthen its
              brand identity.
            </p>
          </article>
        </div>
      </section>

      {/* LOYALTY FACTORS */}

      <section className="loyalty-factors-section">
        <div className="loyalty-section-heading">
          <span>KEY DIMENSIONS</span>
          <h2>Factors Influencing Brand Loyalty</h2>
          <p>
            These factors help explain why consumers may continue
            purchasing a particular dairy brand.
          </p>
        </div>

        <div className="loyalty-factor-grid">
          {loyaltyFactors.map((factor) => (
            <article
              className="loyalty-factor-card"
              key={factor.number}
            >
              <div className="loyalty-factor-top">
                <span className="loyalty-factor-icon">
                  {factor.icon}
                </span>

                <span className="loyalty-factor-number">
                  {factor.number}
                </span>
              </div>

              <h3>{factor.title}</h3>
              <p>{factor.description}</p>

              <div className="loyalty-example">
                <strong>Amul Study Example</strong>
                <span>{factor.example}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LOYALTY PROCESS */}

      <section className="loyalty-process-section">
        <div className="loyalty-section-heading">
          <span>CONSUMER JOURNEY</span>
          <h2>How Brand Loyalty May Develop</h2>
          <p>
            A conceptual sequence showing how awareness and product
            experience may contribute to customer loyalty.
          </p>
        </div>

        <div className="loyalty-timeline">
          {loyaltyStages.map((stage) => (
            <div
              className="loyalty-timeline-item"
              key={stage.step}
            >
              <div className="loyalty-timeline-number">
                {stage.step}
              </div>

              <div className="loyalty-timeline-content">
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH APPLICATION */}

      <section className="loyalty-research-panel">
        <div className="loyalty-research-icon">📊</div>

        <div>
          <span>APPLICATION IN THE PRESENT STUDY</span>
          <h2>Brand Loyalty Towards Amul Products</h2>

          <p>
            The present study examines brand loyalty towards Amul
            products by considering customer satisfaction, repeat
            purchase intention, brand preference and willingness
            to recommend the brand.
          </p>

          <p>
            Primary data collected through the consumer questionnaire
            will help understand the opinions and purchasing
            behaviour of the selected respondents. The findings
            will represent only the respondents included in the
            study and will not automatically represent all Amul
            customers.
          </p>

          <div className="loyalty-research-tags">
            <span>Customer Satisfaction</span>
            <span>Repeat Purchase Intention</span>
            <span>Brand Preference</span>
            <span>Recommendation</span>
          </div>
        </div>
      </section>

      {/* CONCLUSION */}

      <section className="loyalty-conclusion">
        <h2>Conclusion</h2>
        <p>
          Brand loyalty is an important aspect of consumer behaviour
          because it helps understand the relationship between
          customers and a brand. In the case of Amul, factors such
          as its cooperative background, product range, consumer
          experience, price and product availability provide useful
          areas for investigation. The actual level of loyalty among
          the selected consumers will be assessed through the
          responses collected during this research.
        </p>
      </section>

    </div>
  );
}

export default BrandLoyalty;
