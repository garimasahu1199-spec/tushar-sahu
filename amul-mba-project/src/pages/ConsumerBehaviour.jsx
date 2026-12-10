
import React, { useEffect, useMemo, useState } from "react";
import { getResponses } from "../data/researchData";
import "../styles/ConsumerBehaviour.css";

/* =========================================
   FACTOR CARDS
========================================= */

const factors = [
  {
    number: "01",
    icon: "₹",
    title: "Price",
    description:
      "Consumers may compare product prices with alternatives before making a purchase decision.",
    detail: "Pricing & affordability",
  },
  {
    number: "02",
    icon: "✦",
    title: "Quality",
    description:
      "Perceived freshness, taste, product quality and consistency can influence consumer preferences.",
    detail: "Product experience",
  },
  {
    number: "03",
    icon: "⌖",
    title: "Availability",
    description:
      "Easy availability of products at nearby retail stores can affect purchasing decisions.",
    detail: "Retail accessibility",
  },
  {
    number: "04",
    icon: "★",
    title: "Brand Image",
    description:
      "Brand familiarity, reputation and consumer trust may influence product selection.",
    detail: "Brand perception",
  },
  {
    number: "05",
    icon: "♧",
    title: "Family Preference",
    description:
      "Household habits and family recommendations can shape buying behaviour.",
    detail: "Household influence",
  },
  {
    number: "06",
    icon: "◉",
    title: "Advertising",
    description:
      "Promotional activities and advertisements can increase awareness and product interest.",
    detail: "Marketing influence",
  },
];

/* =========================================
   BUYING PROCESS
========================================= */

const buyingSteps = [
  {
    number: "01",
    title: "Need Recognition",
    description:
      "The consumer identifies a need or requirement for a dairy product.",
  },
  {
    number: "02",
    title: "Information Search",
    description:
      "The consumer gathers information about available products and brands.",
  },
  {
    number: "03",
    title: "Evaluation of Alternatives",
    description:
      "Different products are compared on factors such as price, quality and availability.",
  },
  {
    number: "04",
    title: "Purchase Decision",
    description:
      "The consumer selects and purchases the preferred product.",
  },
  {
    number: "05",
    title: "Post-Purchase Experience",
    description:
      "The consumer evaluates satisfaction, which may influence future purchases.",
  },
];

/* =========================================
   CHART SETTINGS
========================================= */

const chartColors = [
  "#244a78",
  "#3976ae",
  "#68a2d2",
  "#91bddf",
  "#b5d5ed",
  "#d2e5f4",
  "#527fa9",
];

const cleanLabel = (value) => {
  if (
    value === undefined ||
    value === null ||
    String(value).trim() === ""
  ) {
    return "";
  }

  return String(value).trim();
};

const makeCounts = (responses, field) => {
  const counts = {};

  responses.forEach((response) => {
    const label = cleanLabel(response[field]);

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

const frequencyOrder = [
  "Daily",
  "Every day",
  "Several times a week",
  "Weekly",
  "Once a week",
  "Monthly",
  "Once a month",
  "Occasionally",
  "Rarely",
];

const sortFrequency = (items) => {
  return [...items].sort((a, b) => {
    const indexA = frequencyOrder.findIndex(
      (item) => item.toLowerCase() === a.label.toLowerCase()
    );

    const indexB = frequencyOrder.findIndex(
      (item) => item.toLowerCase() === b.label.toLowerCase()
    );

    if (indexA === -1 && indexB === -1) {
      return b.count - a.count;
    }

    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    return indexA - indexB;
  });
};

/* =========================================
   DEMO SURVEY DATA
   30 illustrative sample responses
========================================= */

const generateDemoResponses = () => {
  const demoOptions = [
    {
      ageGroup: "18–25",
      gender: "Female",
      product: "Milk",
      purchaseFrequency: "Daily",
      purchaseFactor: "Quality",
      satisfaction: "Very Satisfied",
      repeatPurchase: "Yes",
      recommendation: "Yes",
    },
    {
      ageGroup: "26–35",
      gender: "Male",
      product: "Butter",
      purchaseFrequency: "Weekly",
      purchaseFactor: "Price",
      satisfaction: "Satisfied",
      repeatPurchase: "Yes",
      recommendation: "Yes",
    },
    {
      ageGroup: "36–45",
      gender: "Female",
      product: "Cheese",
      purchaseFrequency: "Monthly",
      purchaseFactor: "Quality",
      satisfaction: "Very Satisfied",
      repeatPurchase: "Yes",
      recommendation: "Yes",
    },
    {
      ageGroup: "18–25",
      gender: "Male",
      product: "Ice Cream",
      purchaseFrequency: "Occasionally",
      purchaseFactor: "Brand Image",
      satisfaction: "Satisfied",
      repeatPurchase: "Yes",
      recommendation: "Yes",
    },
    {
      ageGroup: "46 and above",
      gender: "Female",
      product: "Milk",
      purchaseFrequency: "Daily",
      purchaseFactor: "Availability",
      satisfaction: "Neutral",
      repeatPurchase: "No",
      recommendation: "Maybe",
    },
    {
      ageGroup: "26–35",
      gender: "Female",
      product: "Paneer",
      purchaseFrequency: "Weekly",
      purchaseFactor: "Quality",
      satisfaction: "Very Satisfied",
      repeatPurchase: "Yes",
      recommendation: "Yes",
    },
    {
      ageGroup: "36–45",
      gender: "Male",
      product: "Ghee",
      purchaseFrequency: "Monthly",
      purchaseFactor: "Price",
      satisfaction: "Satisfied",
      repeatPurchase: "Yes",
      recommendation: "Maybe",
    },
    {
      ageGroup: "18–25",
      gender: "Female",
      product: "Chocolate",
      purchaseFrequency: "Occasionally",
      purchaseFactor: "Advertising",
      satisfaction: "Dissatisfied",
      repeatPurchase: "No",
      recommendation: "No",
    },
    {
      ageGroup: "26–35",
      gender: "Male",
      product: "Milk",
      purchaseFrequency: "Daily",
      purchaseFactor: "Family Preference",
      satisfaction: "Very Satisfied",
      repeatPurchase: "Yes",
      recommendation: "Yes",
    },
    {
      ageGroup: "46 and above",
      gender: "Male",
      product: "Butter",
      purchaseFrequency: "Weekly",
      purchaseFactor: "Availability",
      satisfaction: "Satisfied",
      repeatPurchase: "Yes",
      recommendation: "Yes",
    },
  ];

  return Array.from({ length: 30 }, (_, index) => ({
    id: `demo-${index + 1}`,
    date: new Date().toISOString(),
    name: `Demo Respondent ${index + 1}`,
    ...demoOptions[index % demoOptions.length],
  }));
};

/* =========================================
   EMPTY CHART
========================================= */

function EmptyChart() {
  return (
    <div className="cb-empty-chart">
      <div className="cb-empty-icon">▥</div>
      <h3>No survey responses yet</h3>
      <p>
        Load demo data or submit responses through the Survey
        page to display the charts.
      </p>
    </div>
  );
}

/* =========================================
   CHART LEGEND
========================================= */

function ChartLegend({ items, total }) {
  return (
    <div className="cb-chart-legend">
      {items.map((item, index) => {
        const percentage = total
          ? (item.count / total) * 100
          : 0;

        return (
          <div className="cb-legend-item" key={item.label}>
            <span
              className="cb-legend-dot"
              style={{
                background:
                  chartColors[index % chartColors.length],
              }}
            />

            <span className="cb-legend-name">
              {item.label}
            </span>

            <strong>{item.count}</strong>

            <small>{percentage.toFixed(1)}%</small>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================
   PIE / DONUT CHART
========================================= */

function PieChart({
  title,
  subtitle,
  items,
  total,
  donut = false,
}) {
  if (!total || !items.length) {
    return (
      <article className="cb-chart-card">
        <div className="cb-chart-heading">
          <div>
            <span className="cb-chart-kicker">
              SURVEY ANALYSIS
            </span>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
        </div>

        <EmptyChart />
      </article>
    );
  }

  let current = 0;

  const gradient = items
    .map((item, index) => {
      const start = current;
      current += (item.count / total) * 100;

      return `${chartColors[index % chartColors.length]} ${start}% ${current}%`;
    })
    .join(", ");

  return (
    <article className="cb-chart-card">
      <div className="cb-chart-heading">
        <div>
          <span className="cb-chart-kicker">
            SURVEY ANALYSIS
          </span>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>

        <span className="cb-chart-total">
          {total} responses
        </span>
      </div>

      <div className="cb-pie-layout">
        <div
          className={`cb-pie-visual ${donut ? "is-donut" : ""}`}
          style={{
            background: `conic-gradient(${gradient})`,
          }}
        >
          {donut && (
            <div className="cb-donut-center">
              <strong>{total}</strong>
              <span>Responses</span>
            </div>
          )}
        </div>

        <ChartLegend items={items} total={total} />
      </div>
    </article>
  );
}

/* =========================================
   BAR CHART
========================================= */

function BarChart({
  title,
  subtitle,
  items,
  total,
  horizontal = false,
}) {
  if (!total || !items.length) {
    return (
      <article className="cb-chart-card">
        <div className="cb-chart-heading">
          <div>
            <span className="cb-chart-kicker">
              SURVEY ANALYSIS
            </span>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
        </div>

        <EmptyChart />
      </article>
    );
  }

  const max = Math.max(
    ...items.map((item) => item.count),
    1
  );

  return (
    <article className="cb-chart-card cb-wide-chart">
      <div className="cb-chart-heading">
        <div>
          <span className="cb-chart-kicker">
            SURVEY ANALYSIS
          </span>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>

        <span className="cb-chart-total">
          {total} responses
        </span>
      </div>

      {horizontal ? (
        <div className="cb-horizontal-bars">
          {items.map((item, index) => {
            const percentage = (item.count / total) * 100;

            return (
              <div
                className="cb-horizontal-row"
                key={item.label}
              >
                <div className="cb-horizontal-label">
                  <span>{item.label}</span>

                  <strong>
                    {item.count} ({percentage.toFixed(1)}%)
                  </strong>
                </div>

                <div className="cb-horizontal-track">
                  <div
                    className="cb-horizontal-fill"
                    style={{
                      width: `${(item.count / max) * 100}%`,
                      background:
                        chartColors[index % chartColors.length],
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="cb-column-chart">
          <div className="cb-column-grid">
            {[100, 75, 50, 25, 0].map((value) => (
              <div className="cb-grid-line" key={value}>
                <span>
                  {Math.round((max * value) / 100)}
                </span>
              </div>
            ))}
          </div>

          <div className="cb-columns">
            {items.map((item, index) => {
              const height = (item.count / max) * 100;

              return (
                <div
                  className="cb-column-item"
                  key={item.label}
                >
                  <strong className="cb-column-value">
                    {item.count}
                  </strong>

                  <div className="cb-column-track">
                    <div
                      className="cb-column-fill"
                      style={{
                        height: `${height}%`,
                        background:
                          chartColors[index % chartColors.length],
                      }}
                    />
                  </div>

                  <span className="cb-column-label">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </article>
  );
}

/* =========================================
   MAIN PAGE
========================================= */

function ConsumerBehaviour() {
  const [responses, setResponses] = useState(
    () => getResponses() || []
  );

  const [demoActive, setDemoActive] = useState(
    () => localStorage.getItem("amulDemoDataActive") === "true"
  );

  /* Refresh charts when survey data changes */

  useEffect(() => {
    const refreshResponses = () => {
      setResponses(getResponses() || []);
      setDemoActive(
        localStorage.getItem("amulDemoDataActive") === "true"
      );
    };

    window.addEventListener(
      "amul-survey-updated",
      refreshResponses
    );

    window.addEventListener("storage", refreshResponses);

    return () => {
      window.removeEventListener(
        "amul-survey-updated",
        refreshResponses
      );

      window.removeEventListener(
        "storage",
        refreshResponses
      );
    };
  }, []);

  /* Generate chart data */

  const chartData = useMemo(() => {
    const products = makeCounts(responses, "product");

    const frequency = sortFrequency(
      makeCounts(responses, "purchaseFrequency")
    );

    const purchaseFactors = makeCounts(
      responses,
      "purchaseFactor"
    );

    const ageGroups = makeCounts(
      responses,
      "ageGroup"
    );

    const gender = makeCounts(
      responses,
      "gender"
    );

    const satisfaction = makeCounts(
      responses,
      "satisfaction"
    );

    const repeatPurchase = makeCounts(
      responses,
      "repeatPurchase"
    );

    const recommendation = makeCounts(
      responses,
      "recommendation"
    );

    return {
      products,
      frequency,
      purchaseFactors,
      ageGroups,
      gender,
      satisfaction,
      repeatPurchase,
      recommendation,
    };
  }, [responses]);

  const totalResponses = responses.length;

  /* Load demo data */

  const loadDemoData = () => {
    const confirmed = window.confirm(
      "Demo data will replace the responses currently saved in this browser. Continue?"
    );

    if (!confirmed) return;

    const demoResponses = generateDemoResponses();

    localStorage.setItem(
      "amulSurveyResponses",
      JSON.stringify(demoResponses)
    );

    localStorage.setItem(
      "amulDemoDataActive",
      "true"
    );

    setResponses(demoResponses);
    setDemoActive(true);

    window.dispatchEvent(
      new Event("amul-survey-updated")
    );
  };

  /* Clear current demo data */

  const clearDemoData = () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear the demo responses?"
    );

    if (!confirmed) return;

    localStorage.removeItem("amulSurveyResponses");
    localStorage.removeItem("amulDemoDataActive");

    setResponses([]);
    setDemoActive(false);

    window.dispatchEvent(
      new Event("amul-survey-updated")
    );
  };

  return (
    <div className="consumer-page">

      {/* HERO */}

      <section className="consumer-hero">
        <div className="consumer-hero-content">
          <span className="consumer-eyebrow">
            CONSUMER STUDY / BUYING PATTERNS
          </span>

          <h1>Consumer Buying Behaviour</h1>

          <p>
            Understanding the factors, preferences and
            decision-making processes that influence consumers
            while purchasing Amul products.
          </p>

          <div className="consumer-hero-tag">
            <span>●</span> MBA MARKETING RESEARCH
          </div>
        </div>

        <div className="consumer-hero-visual">
          <div className="consumer-visual-circle">
            <span>CB</span>
          </div>

          <div className="consumer-visual-label">
            <strong>Consumer</strong>
            <span>Decision Journey</span>
          </div>

          <div className="consumer-visual-decoration decoration-one" />
          <div className="consumer-visual-decoration decoration-two" />
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="consumer-intro-panel">
        <div className="consumer-section-icon">01</div>

        <div className="consumer-intro-content">
          <span className="consumer-section-label">
            CONCEPT OVERVIEW
          </span>

          <h2>Meaning of Consumer Buying Behaviour</h2>

          <p>
            Consumer buying behaviour refers to the process
            through which individuals or households identify
            needs, evaluate alternatives, purchase products
            and assess their experience after consumption.
            It helps understand why consumers choose a
            particular product or brand.
          </p>

          <div className="consumer-concept-tags">
            <span>Consumer Needs</span>
            <span>Purchase Decisions</span>
            <span>Product Preferences</span>
            <span>Post-Purchase Experience</span>
          </div>
        </div>
      </section>

      {/* SURVEY ANALYTICS */}

      <section className="cb-analytics-section">
        <div className="cb-analytics-heading">
          <div>
            <span className="consumer-section-label">
              PRIMARY DATA / SURVEY RESULTS
            </span>

            <h2>Consumer Behaviour – Survey Analysis</h2>

            <p>
              Graphical representation of survey responses
              collected through the project questionnaire.
            </p>

            {demoActive && (
              <p style={{
                color: "#b36b16",
                fontWeight: "700",
                marginTop: "9px",
              }}>
                Demo mode: Illustrative sample data, not actual
                respondent findings.
              </p>
            )}
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}>
            <button
              onClick={loadDemoData}
              style={{
                padding: "12px 16px",
                background: "#244a78",
                color: "#fff",
                border: "none",
                borderRadius: "9px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Load Demo Data
            </button>

            <button
              onClick={clearDemoData}
              style={{
                padding: "12px 16px",
                background: "#fff",
                color: "#244a78",
                border: "1px solid #d6e6f4",
                borderRadius: "9px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Clear Data
            </button>

            <div className="cb-response-counter">
              <strong>{totalResponses}</strong>
              <span>Total Responses</span>
            </div>
          </div>
        </div>

        <div className="cb-chart-grid">

          <BarChart
            title="Product Preference"
            subtitle="Preferred Amul product categories"
            items={chartData.products}
            total={getTotal(chartData.products)}
          />

          <BarChart
            title="Purchase Frequency"
            subtitle="How frequently respondents purchase dairy products"
            items={chartData.frequency}
            total={getTotal(chartData.frequency)}
          />

          <BarChart
            title="Factors Influencing Purchase"
            subtitle="Main factors considered while buying Amul products"
            items={chartData.purchaseFactors}
            total={getTotal(chartData.purchaseFactors)}
            horizontal
          />

          <PieChart
            title="Age Group Distribution"
            subtitle="Age profile of survey respondents"
            items={chartData.ageGroups}
            total={getTotal(chartData.ageGroups)}
            donut
          />

          <PieChart
            title="Gender Distribution"
            subtitle="Gender profile of survey respondents"
            items={chartData.gender}
            total={getTotal(chartData.gender)}
          />

          <BarChart
            title="Customer Satisfaction"
            subtitle="Respondents' satisfaction with Amul products"
            items={chartData.satisfaction}
            total={getTotal(chartData.satisfaction)}
            horizontal
          />

          <PieChart
            title="Repeat Purchase Behaviour"
            subtitle="Respondents' intention to purchase again"
            items={chartData.repeatPurchase}
            total={getTotal(chartData.repeatPurchase)}
            donut
          />

          <PieChart
            title="Brand Recommendation"
            subtitle="Willingness to recommend Amul products"
            items={chartData.recommendation}
            total={getTotal(chartData.recommendation)}
          />

        </div>

        <p className="cb-chart-footnote">
          Note: Charts are calculated from the responses saved
          in this browser. Each chart uses the number of valid
          answers available for that question. Demo responses
          are illustrative and must not be treated as actual
          research findings.
        </p>
      </section>

      {/* FACTORS */}

      <section className="consumer-section">
        <div className="consumer-section-heading">
          <div>
            <span className="consumer-section-label">
              KEY PURCHASE INFLUENCES
            </span>

            <h2>Factors Affecting Buying Behaviour</h2>

            <p>
              Important considerations that may influence
              consumer choices towards Amul products.
            </p>
          </div>

          <div className="consumer-factor-count">
            <strong>06</strong>
            <span>Key Factors</span>
          </div>
        </div>

        <div className="consumer-factor-grid">
          {factors.map((factor) => (
            <article
              className="consumer-factor-card"
              key={factor.number}
            >
              <div className="consumer-factor-top">
                <div className="consumer-factor-icon">
                  {factor.icon}
                </div>

                <span className="consumer-factor-number">
                  {factor.number}
                </span>
              </div>

              <h3>{factor.title}</h3>

              <p>{factor.description}</p>

              <div className="consumer-factor-footer">
                <span>{factor.detail}</span>
                <span className="consumer-factor-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BUYING PROCESS */}

      <section className="consumer-process-panel">
        <div className="consumer-section-heading process-heading">
          <div>
            <span className="consumer-section-label">
              CONSUMER DECISION JOURNEY
            </span>

            <h2>Buying Behaviour Process</h2>

            <p>
              The major stages through which a consumer may
              proceed before and after purchasing a product.
            </p>
          </div>
        </div>

        <div className="consumer-timeline">
          {buyingSteps.map((step, index) => (
            <div
              className="consumer-timeline-item"
              key={step.number}
            >
              <div className="consumer-timeline-marker">
                {step.number}
              </div>

              <div className="consumer-timeline-content">
                <span>STAGE {step.number}</span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>

              {index !== buyingSteps.length - 1 && (
                <div className="consumer-timeline-line" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH CONNECTION */}

      <section className="consumer-research-note">
        <div className="consumer-research-icon">⌕</div>

        <div>
          <span className="consumer-section-label">
            CONNECTION WITH THE PRESENT STUDY
          </span>

          <h2>
            Understanding Consumer Preferences Through Survey
          </h2>

          <p>
            The questionnaire collects information about
            product preferences, purchase frequency, purchase
            factors, customer satisfaction, repeat purchase
            intention and brand recommendation. The responses
            are analysed to understand buying behaviour and
            brand loyalty towards Amul products.
          </p>

          <div className="consumer-research-tags">
            <span>Product Preference</span>
            <span>Purchase Frequency</span>
            <span>Customer Satisfaction</span>
            <span>Brand Loyalty</span>
          </div>
        </div>
      </section>

    </div>
  );
}

export default ConsumerBehaviour;
