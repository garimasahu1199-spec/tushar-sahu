
import React, { useEffect, useMemo, useState } from "react";

import {
  getAnalysis,
  getSurveyResponses,
} from "../services/api";

import {
  Users,
  ShoppingBasket,
  Heart,
  Repeat,
  TrendingUp,
  BarChart3,
  ClipboardList,
  Activity,
  RefreshCw,
  UserRound,
  ThumbsUp,
} from "lucide-react";

import "../styles/Analysis.css";

const COLORS = [
  "#245da5",
  "#4389dc",
  "#75a9e8",
  "#8bb8e8",
  "#a9c9ef",
  "#5b91c9",
  "#6ba6a0",
  "#d5a45b",
];

function Analysis() {
  const [analysisData, setAnalysisData] = useState({});
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load actual research data from Django
  const loadAnalysis = async () => {
    try {
      setLoading(true);
      setError("");

      const [analysisResult, responseResult] = await Promise.all([
        getAnalysis(),
        getSurveyResponses(),
      ]);

      const records = Array.isArray(responseResult)
        ? responseResult
        : Array.isArray(responseResult.results)
        ? responseResult.results
        : [];

      setAnalysisData(analysisResult || {});
      setResponses(records);
    } catch (err) {
      console.error("Analysis API Error:", err);
      setError(
        "Unable to load research analysis. Please check your Django backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalysis();
  }, []);

  // Convert API arrays into objects for bar visualization
  const getCategoryObject = (category) => {
    const data = analysisData[category];

    if (!Array.isArray(data)) return {};

    return data.reduce((result, item) => {
      result[item.name] = Number(item.value) || 0;
      return result;
    }, {});
  };

  // Actual research statistics
  const stats = useMemo(() => {
    const total = responses.length;

    const repeatCount = responses.filter(
      (item) =>
        String(item.repeatPurchase || "").toLowerCase() === "yes"
    ).length;

    const satisfactionCount = responses.filter((item) => {
      const value = String(item.satisfaction || "").toLowerCase();

      return (
        value === "satisfied" ||
        value === "very satisfied"
      );
    }).length;

    const repeatPercentage = total
      ? Math.round((repeatCount / total) * 100)
      : 0;

    const satisfactionPercentage = total
      ? Math.round((satisfactionCount / total) * 100)
      : 0;

    return {
      total,
      repeatCount,
      satisfactionCount,
      repeatPercentage,
      satisfactionPercentage,
      products: getCategoryObject("products"),
      ageGroups: getCategoryObject("ageGroups"),
      gender: getCategoryObject("gender"),
      frequencies: getCategoryObject("purchaseFrequency"),
      purchaseFactors: getCategoryObject("purchaseFactors"),
      satisfaction: getCategoryObject("satisfaction"),
      repeatPurchase: getCategoryObject("repeatPurchase"),
      recommendation: getCategoryObject("recommendation"),
    };
  }, [responses, analysisData]);

  // Bar chart renderer
  const renderBars = (data) => {
    const entries = Object.entries(data || {})
      .filter(([, count]) => Number(count) > 0)
      .sort((a, b) => b[1] - a[1]);

    if (!entries.length || stats.total === 0) {
      return (
        <div className="analysis-empty">
          <BarChart3 size={35} />
          <p>No responses available yet.</p>
        </div>
      );
    }

    return (
      <div className="analysis-bars">
        {entries.map(([name, count], index) => {
          const percentage = Math.round(
            (count / stats.total) * 100
          );

          return (
            <div className="analysis-bar-item" key={name}>
              <div className="analysis-bar-info">
                <span>{name}</span>

                <strong>
                  {count} <small>({percentage}%)</small>
                </strong>
              </div>

              <div className="analysis-bar-track">
                <div
                  className="analysis-bar-fill"
                  style={{
                    width: `${Math.min(percentage, 100)}%`,
                    background: COLORS[index % COLORS.length],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const cards = [
    {
      title: "Total Responses",
      value: stats.total,
      subtitle: "Survey participants",
      icon: <Users />,
      color: "blue",
    },
    {
      title: "Product Categories",
      value: Object.keys(stats.products).length,
      subtitle: "Products preferred",
      icon: <ShoppingBasket />,
      color: "purple",
    },
    {
      title: "Customer Satisfaction",
      value: `${stats.satisfactionPercentage}%`,
      subtitle: "Satisfied respondents",
      icon: <Heart />,
      color: "green",
    },
    {
      title: "Repeat Purchase",
      value: `${stats.repeatPercentage}%`,
      subtitle: "Repeat purchasers",
      icon: <Repeat />,
      color: "orange",
    },
  ];

  return (
    <div className="analysis-page">

      {/* Hero Section */}
      <div className="analysis-hero">
        <div>
          <span className="analysis-eyebrow">
            <Activity size={15} />
            RESEARCH ANALYTICS
          </span>

          <h1>Research Analysis</h1>

          <p>
            Statistical analysis of consumer buying behaviour and
            brand loyalty towards Amul products.
          </p>
        </div>

        <div className="analysis-hero-icon">
          <BarChart3 size={76} strokeWidth={1.3} />
          <span>DATA INSIGHTS</span>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="analysis-empty">
          <RefreshCw size={25} />
          <p>Loading research data from database...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="analysis-empty">
          <Activity size={30} />
          <p>{error}</p>
          <button onClick={loadAnalysis}>Try Again</button>
        </div>
      )}

      {/* Overview */}
      <div className="analysis-section-heading">
        <div>
          <h2>Research Overview</h2>
          <p>Key indicators based on actual database responses</p>
        </div>

        <span className="analysis-live-status">
          <span /> Live Data
        </span>
      </div>

      <div className="analysis-stats">
        {cards.map((card, index) => (
          <div
            className={`analysis-stat-card ${card.color}`}
            key={card.title}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="analysis-stat-top">
              <div className="analysis-stat-icon">
                {card.icon}
              </div>

              <TrendingUp
                size={18}
                className="analysis-trend-icon"
              />
            </div>

            <h3>{card.title}</h3>
            <h2>{loading ? "..." : card.value}</h2>
            <p>{card.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Data Visualizations */}
      <div className="analysis-section-heading">
        <div>
          <h2>Survey Data Visualization</h2>
          <p>
            Distribution of responses across different research factors
          </p>
        </div>
      </div>

      <div className="analysis-chart-grid">

        {/* Product Preference */}
        <div className="analysis-panel">
          <div className="analysis-panel-heading">
            <div className="analysis-panel-icon">
              <ShoppingBasket size={19} />
            </div>

            <div>
              <h3>Product Preference</h3>
              <p>Most preferred Amul products</p>
            </div>
          </div>

          {!loading && !error && renderBars(stats.products)}
        </div>

        {/* Age Group */}
        <div className="analysis-panel">
          <div className="analysis-panel-heading">
            <div className="analysis-panel-icon">
              <Users size={19} />
            </div>

            <div>
              <h3>Age Group Distribution</h3>
              <p>Respondents by age group</p>
            </div>
          </div>

          {!loading && !error && renderBars(stats.ageGroups)}
        </div>

        {/* Gender */}
        <div className="analysis-panel">
          <div className="analysis-panel-heading">
            <div className="analysis-panel-icon">
              <UserRound size={19} />
            </div>

            <div>
              <h3>Gender Distribution</h3>
              <p>Respondent demographic distribution</p>
            </div>
          </div>

          {!loading && !error && renderBars(stats.gender)}
        </div>

        {/* Purchase Frequency */}
        <div className="analysis-panel">
          <div className="analysis-panel-heading">
            <div className="analysis-panel-icon">
              <Activity size={19} />
            </div>

            <div>
              <h3>Purchase Frequency</h3>
              <p>Consumer purchasing habits</p>
            </div>
          </div>

          {!loading && !error && renderBars(stats.frequencies)}
        </div>

        {/* Satisfaction */}
        <div className="analysis-panel">
          <div className="analysis-panel-heading">
            <div className="analysis-panel-icon">
              <Heart size={19} />
            </div>

            <div>
              <h3>Customer Satisfaction</h3>
              <p>Consumer satisfaction levels</p>
            </div>
          </div>

          {!loading && !error && renderBars(stats.satisfaction)}
        </div>

        {/* Purchase Factors */}
        <div className="analysis-panel">
          <div className="analysis-panel-heading">
            <div className="analysis-panel-icon">
              <BarChart3 size={19} />
            </div>

            <div>
              <h3>Purchase Decision Factors</h3>
              <p>Factors influencing consumer choice</p>
            </div>
          </div>

          {!loading && !error && renderBars(stats.purchaseFactors)}
        </div>

        {/* Repeat Purchase */}
        <div className="analysis-panel">
          <div className="analysis-panel-heading">
            <div className="analysis-panel-icon">
              <Repeat size={19} />
            </div>

            <div>
              <h3>Repeat Purchase Behaviour</h3>
              <p>Consumer repurchase intention</p>
            </div>
          </div>

          {!loading && !error && renderBars(stats.repeatPurchase)}
        </div>

        {/* Recommendation */}
        <div className="analysis-panel">
          <div className="analysis-panel-heading">
            <div className="analysis-panel-icon">
              <ThumbsUp size={19} />
            </div>

            <div>
              <h3>Brand Recommendation</h3>
              <p>Willingness to recommend Amul products</p>
            </div>
          </div>

          {!loading && !error && renderBars(stats.recommendation)}
        </div>

      </div>

      {/* Research Summary */}
      <div className="analysis-summary">
        <div className="analysis-summary-heading">
          <div className="analysis-summary-icon">
            <ClipboardList size={22} />
          </div>

          <div>
            <h2>Research Summary</h2>
            <p>
              Overall findings from the collected questionnaire
            </p>
          </div>
        </div>

        <div className="analysis-summary-grid">
          <div>
            <span>Total Survey Responses</span>
            <strong>{loading ? "..." : stats.total}</strong>
          </div>

          <div>
            <span>Repeat Purchasers</span>
            <strong>
              {loading ? "..." : stats.repeatCount}
            </strong>
          </div>

          <div>
            <span>Satisfied Respondents</span>
            <strong>
              {loading ? "..." : stats.satisfactionCount}
            </strong>
          </div>
        </div>

        {!loading && !error && (
          stats.total === 0 ? (
            <p className="analysis-no-data">
              Please submit survey responses to view research findings.
            </p>
          ) : (
            <p className="analysis-summary-text">
              The current dataset contains {stats.total} survey
              responses. Out of these, {stats.repeatCount} respondents
              selected repeat purchase and {stats.satisfactionCount}
              reported being satisfied or very satisfied.
              The visualizations summarize product preferences,
              demographics, purchasing frequency and brand loyalty.
            </p>
          )
        )}
      </div>

      {/* Disclaimer */}
      <div className="analysis-disclaimer">
        <Activity size={17} />

        <span>
          Data is retrieved directly from the Django database.
          Charts update when the Analysis page is refreshed.
          Only submitted survey responses are included.
        </span>
      </div>

    </div>
  );
}

export default Analysis;
