
import React, { useEffect, useState } from "react";
import {
  Award,
  TrendingUp,
  Users,
  Heart,
  Repeat,
  Lightbulb,
  Save,
  BookOpen,
  CheckCircle,
  ClipboardCheck,
  Target,
  BarChart3,
} from "lucide-react";
import { getResearchStats } from "../data/researchData";
import "../styles/Conclusion.css";

const getTopProduct = (products) => {
  if (!products) return "Not available";

  const entries = Array.isArray(products)
    ? products
    : Object.entries(products).map(([name, value]) => ({
        name,
        count: typeof value === "number" ? value : value?.count || 0,
      }));

  if (!entries.length) return "Not available";

  const top = [...entries].sort(
    (a, b) => Number(b.count || b.value || 0) - Number(a.count || a.value || 0)
  )[0];

  return top?.name || top?.label || top?.product || "Not available";
};

function Conclusion() {
  const [stats, setStats] = useState(() => getResearchStats());
  const [counts, setCounts] = useState({
    total: 0,
    satisfaction: 0,
    repeat: 0,
  });
  const [suggestion, setSuggestion] = useState(
    () => localStorage.getItem("amulSuggestions") || ""
  );
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const refreshStats = () => setStats(getResearchStats());

    window.addEventListener("amul-survey-updated", refreshStats);
    window.addEventListener("storage", refreshStats);

    return () => {
      window.removeEventListener("amul-survey-updated", refreshStats);
      window.removeEventListener("storage", refreshStats);
    };
  }, []);

  const total = Number(stats.total || 0);
  const satisfaction = Number(stats.satisfactionPercentage || 0);
  const repeat = Number(stats.repeatPercentage || 0);

  useEffect(() => {
    const targets = {
      total,
      satisfaction,
      repeat,
    };

    const duration = 1200;
    const steps = 50;
    const intervalTime = duration / steps;
    let step = 0;

    setCounts({ total: 0, satisfaction: 0, repeat: 0 });

    const timer = setInterval(() => {
      step += 1;
      const progress = Math.min(step / steps, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        total: Math.round(targets.total * easeOut),
        satisfaction: Math.round(targets.satisfaction * easeOut),
        repeat: Math.round(targets.repeat * easeOut),
      });

      if (step >= steps) clearInterval(timer);
    }, intervalTime);

    return () => clearInterval(timer);
  }, [total, satisfaction, repeat]);

  const topProduct = getTopProduct(stats.products);

  const findings = [
    {
      title: "Consumer Participation",
      description: `A total of ${total} survey responses are available for analysis. The findings describe the preferences and opinions recorded in this sample.`,
    },
    {
      title: "Product Preference",
      description: `The most selected product in the available responses is ${topProduct}. Product preference can be influenced by price, quality, availability and household needs.`,
    },
    {
      title: "Customer Satisfaction",
      description: `${satisfaction}% of the recorded responses fall under the satisfaction measure used in this survey. Customer satisfaction is an important factor in building brand loyalty.`,
    },
    {
      title: "Repeat Purchase",
      description: `${repeat}% of respondents indicated repeat-purchase intention according to the recorded survey data. Consistent product quality and availability may support repeat buying.`,
    },
  ];

  const handleSave = () => {
    localStorage.setItem("amulSuggestions", suggestion);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="conclusion-page">
      <section className="conclusion-hero">
        <div className="conclusion-hero-content">
          <span className="conclusion-eyebrow">
            <Award size={14} /> RESEARCH OUTCOME
          </span>

          <h1>Conclusion & Findings</h1>

          <p>
            A summary of the research findings on consumer buying behaviour,
            customer satisfaction and brand loyalty towards Amul products.
          </p>

          <div className="conclusion-hero-tag">
            <CheckCircle size={15} />
            MBA MARKETING RESEARCH PROJECT
          </div>
        </div>

        <div className="conclusion-hero-icon">
          <ClipboardCheck size={58} />
          <span>FINAL REPORT</span>
        </div>
      </section>

      <div className="conclusion-section-heading">
        <div>
          <h2>Research Overview</h2>
          <p>Key figures based on the survey responses currently stored.</p>
        </div>

        <div className="conclusion-data-status">
          <span />
          Data Summary
        </div>
      </div>

      {total > 0 ? (
        <>
          <section className="conclusion-stats">
            <div className="conclusion-stat-card" style={{ "--delay": "0s" }}>
              <div className="conclusion-stat-icon">
                <Users />
              </div>
              <h3>Total Participants</h3>
              <h2 className="count-number">{counts.total.toLocaleString("en-IN")}</h2>
              <p>Total survey responses recorded</p>
            </div>

            <div
              className="conclusion-stat-card purple"
              style={{ "--delay": "0.12s" }}
            >
              <div className="conclusion-stat-icon">
                <Heart />
              </div>
              <h3>Customer Satisfaction</h3>
              <h2 className="count-number">{counts.satisfaction}%</h2>
              <p>Recorded satisfaction percentage</p>
            </div>

            <div
              className="conclusion-stat-card green"
              style={{ "--delay": "0.24s" }}
            >
              <div className="conclusion-stat-icon">
                <Repeat />
              </div>
              <h3>Repeat Purchase</h3>
              <h2 className="count-number">{counts.repeat}%</h2>
              <p>Recorded repeat-purchase intention</p>
            </div>

            <div
              className="conclusion-stat-card orange"
              style={{ "--delay": "0.36s" }}
            >
              <div className="conclusion-stat-icon">
                <Award />
              </div>
              <h3>Top Preferred Product</h3>
              <h2 className="product-count-label">{topProduct}</h2>
              <p>Most selected product in the survey</p>
            </div>
          </section>

          <section className="conclusion-panel">
            <div className="conclusion-panel-heading">
              <div className="conclusion-panel-icon">
                <BarChart3 size={21} />
              </div>
              <div>
                <h3>Major Research Findings</h3>
                <p>Important observations from the collected responses</p>
              </div>
            </div>

            <div className="finding-list">
              {findings.map((finding, index) => (
                <div className="finding-item" key={finding.title}>
                  <div className="finding-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <strong>{finding.title}</strong>
                    <p>{finding.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="conclusion-panel">
            <div className="conclusion-panel-heading">
              <div className="conclusion-panel-icon idea-icon">
                <Lightbulb size={21} />
              </div>
              <div>
                <h3>Suggestions & Recommendations</h3>
                <p>Write recommendations based on your research observations</p>
              </div>
            </div>

            <label className="conclusion-textarea-label">
              Research Suggestions
            </label>

            <textarea
              className="conclusion-textarea"
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              placeholder="Enter your suggestions and recommendations here..."
            />

            <div className="conclusion-save-row">
              <span>Suggestions are saved in this browser.</span>

              <button
                type="button"
                className="conclusion-save-button"
                onClick={handleSave}
              >
                {saved ? <CheckCircle size={16} /> : <Save size={16} />}
                {saved ? "Saved Successfully" : "Save Suggestions"}
              </button>
            </div>
          </section>

          <section className="conclusion-panel final-conclusion">
            <div className="conclusion-panel-heading">
              <div className="conclusion-panel-icon">
                <BookOpen size={21} />
              </div>
              <div>
                <h3>Final Conclusion</h3>
                <p>Overall summary of the research study</p>
              </div>
            </div>

            <p>
              The study titled "A Study on Consumer Buying Behaviour and Brand
              Loyalty Towards Amul Products" aims to understand the factors
              influencing consumer choices and their relationship with brand
              loyalty. The available survey responses provide insights into
              product preferences, purchase frequency, satisfaction and
              repeat-purchase intention. The displayed results indicate the
              patterns found within the collected sample. Factors such as
              product quality, price, availability, brand image and consumer
              trust may influence buying decisions. Maintaining product
              quality, ensuring availability and understanding customer
              expectations can help strengthen consumer relationships and
              brand loyalty.
            </p>

            <div className="conclusion-note">
              <Target size={17} />
              <span>
                Research note: Interpret these results according to your actual
                sample size and survey responses. If demo data is being used,
                replace it with genuine responses before submitting the final
                research report.
              </span>
            </div>
          </section>
        </>
      ) : (
        <div className="conclusion-empty">
          <BarChart3 size={42} />
          <h3>No Survey Data Available</h3>
          <p>
            Submit survey responses first. The research overview and conclusion
            findings will appear here automatically.
          </p>
        </div>
      )}

      <div className="conclusion-footer">
        <TrendingUp size={15} />
        RESEARCH ANALYSIS & CONCLUSION
      </div>
    </div>
  );
}

export default Conclusion;
