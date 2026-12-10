
import React, { useEffect, useMemo, useState } from "react";

import {
  Users,
  Package,
  Heart,
  ClipboardCheck,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  RefreshCw,
} from "lucide-react";

import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";

import { getSurveyResponses } from "../services/api";

const COLORS = [
  "#245ca6",
  "#4e83c4",
  "#8db1dc",
  "#c5d9ef",
  "#6ba6a0",
  "#d5a45b",
];

export default function Dashboard() {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch responses from Django database
  const loadResponses = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSurveyResponses();

      // Supports both normal arrays and paginated API responses
      const records = Array.isArray(data)
        ? data
        : Array.isArray(data.results)
        ? data.results
        : [];

      setResponses(records);
    } catch (err) {
      console.error("Dashboard API Error:", err);
      setError(
        "Unable to load dashboard data. Please check that the Django backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResponses();
  }, []);

  // Calculate statistics from actual database records
  const stats = useMemo(() => {
    const total = responses.length;

    const repeatCount = responses.filter(
      (item) =>
        String(item.repeatPurchase || "").toLowerCase() === "yes"
    ).length;

    const satisfiedCount = responses.filter((item) => {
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
      ? Math.round((satisfiedCount / total) * 100)
      : 0;

    const products = [
      ...new Set(
        responses
          .map((item) => item.product)
          .filter(Boolean)
      ),
    ];

    return {
      total,
      repeatCount,
      satisfiedCount,
      repeatPercentage,
      satisfactionPercentage,
      productCount: products.length,
    };
  }, [responses]);

  // Monthly response chart using Django created_at field
  const monthlyData = useMemo(() => {
    const today = new Date();
    const months = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - i,
        1
      );

      const year = date.getFullYear();
      const month = date.getMonth();

      const monthResponses = responses.filter((item) => {
        const responseDate = new Date(
          item.created_at || item.date
        );

        return (
          !isNaN(responseDate.getTime()) &&
          responseDate.getFullYear() === year &&
          responseDate.getMonth() === month
        );
      });

      const repeatPurchases = monthResponses.filter(
        (item) =>
          String(item.repeatPurchase || "").toLowerCase() === "yes"
      ).length;

      months.push({
        month: date.toLocaleDateString("en-IN", {
          month: "short",
        }),
        responses: monthResponses.length,
        repeatPurchases,
      });
    }

    return months;
  }, [responses]);

  // Product interest chart
  const categoryData = useMemo(() => {
    const productCounts = {};

    responses.forEach((item) => {
      if (item.product) {
        productCounts[item.product] =
          (productCounts[item.product] || 0) + 1;
      }
    });

    return Object.entries(productCounts)
      .map(([name, value]) => ({
        name,
        value,
      }))
      .sort((a, b) => b.value - a.value);
  }, [responses]);

  return (
    <div className="dashboard-page">
      <PageHeader
        title="Research Dashboard"
        subtitle="A central overview of the study on consumer buying behaviour and brand loyalty towards Amul products."
        action={
          <span className="date-pill">
            MBA MINOR PROJECT · 2026
          </span>
        }
      />

      {/* Welcome Banner */}
      <section className="welcome-banner">
        <div className="welcome-copy">
          <div className="banner-kicker">
            <Sparkles size={14} />
            YOUR RESEARCH WORKSPACE
          </div>

          <h2>Welcome to Your Research Dashboard.</h2>

          <p>
            Explore consumer preferences, understand brand loyalty,
            and present your actual research findings in one place.
          </p>

          <Link to="/about" className="banner-link">
            Explore project
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="banner-art">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />

          <div className="art-stat">
            <span>RESEARCH FOCUS</span>
            <strong>Amul</strong>
            <small>Consumer insights</small>
          </div>
        </div>
      </section>

      {/* Loading and Error */}
      {loading && (
        <div className="dashboard-empty">
          <RefreshCw size={24} />
          <p>Loading research data from database...</p>
        </div>
      )}

      {error && (
        <div className="survey-error">
          <strong>Dashboard Error</strong>
          <p>{error}</p>
          <button onClick={loadResponses}>
            Try Again
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="stats-grid">
        <StatCard
          label="Survey responses"
          value={loading ? "..." : stats.total}
          detail="Total responses from database"
          icon={Users}
        />

        <StatCard
          label="Product categories"
          value={loading ? "..." : stats.productCount}
          detail="Different products selected"
          icon={Package}
          tone="violet"
        />

        <StatCard
          label="Brand loyalty"
          value={loading ? "..." : `${stats.repeatPercentage}%`}
          detail={`${stats.repeatCount} respondents chose repeat purchase`}
          icon={Heart}
          tone="green"
        />

        <StatCard
          label="Customer satisfaction"
          value={
            loading
              ? "..."
              : `${stats.satisfactionPercentage}%`
          }
          detail={`${stats.satisfiedCount} satisfied respondents`}
          icon={ClipboardCheck}
          tone="amber"
        />
      </div>

      {/* Charts */}
      <div className="dashboard-grid">

        {/* Monthly Response Chart */}
        <section className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Survey Response Overview</h3>
              <p>Actual responses and repeat purchase selections</p>
            </div>

            <span className="small-select">
              Last 6 months
            </span>
          </div>

          {!loading && stats.total > 0 && !error ? (
            <>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient
                        id="responseFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#2d69b2"
                          stopOpacity={0.22}
                        />
                        <stop
                          offset="100%"
                          stopColor="#2d69b2"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#e9eef5"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#8492a6", fontSize: 12 }}
                    />

                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#8492a6", fontSize: 12 }}
                    />

                    <Tooltip />

                    <Area
                      type="monotone"
                      dataKey="responses"
                      name="Survey responses"
                      stroke="#245ca6"
                      strokeWidth={3}
                      fill="url(#responseFill)"
                    />

                    <Area
                      type="monotone"
                      dataKey="repeatPurchases"
                      name="Repeat purchases"
                      stroke="#6ba6a0"
                      strokeWidth={3}
                      fill="transparent"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-legend">
                <span>
                  <i className="legend-blue" />
                  Survey responses
                </span>

                <span>
                  <i className="legend-green" />
                  Repeat purchases
                </span>
              </div>
            </>
          ) : !loading && !error ? (
            <div className="dashboard-empty">
              <Users size={38} />
              <h4>No survey data available</h4>
              <p>
                Submit survey responses to display the monthly
                research chart.
              </p>
              <Link to="/survey" className="empty-link">
                Go to Survey <ArrowRight size={15} />
              </Link>
            </div>
          ) : null}
        </section>

        {/* Product Interest Chart */}
        <section className="panel category-panel">
          <div className="panel-heading">
            <div>
              <h3>Product Interest Mix</h3>
              <p>Based on actual respondent selections</p>
            </div>
          </div>

          {!loading && categoryData.length > 0 && !error ? (
            <>
              <div className="donut-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={62}
                      outerRadius={88}
                      paddingAngle={4}
                    >
                      {categoryData.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>

                <div className="donut-center">
                  <strong>{stats.total}</strong>
                  <span>Responses</span>
                </div>
              </div>

              <div className="category-legend">
                {categoryData.map((item, index) => (
                  <div key={item.name}>
                    <span>
                      <i
                        style={{
                          background: COLORS[index % COLORS.length],
                        }}
                      />
                      {item.name}
                    </span>

                    <b>{item.value}</b>
                  </div>
                ))}
              </div>
            </>
          ) : !loading && !error ? (
            <div className="dashboard-empty">
              <Package size={38} />
              <h4>No product data available</h4>
              <p>
                Product preferences will appear here after
                respondents submit the survey.
              </p>
            </div>
          ) : null}
        </section>
      </div>

      {/* Research Workspace */}
      <section className="panel quick-panel">
        <div className="panel-heading">
          <div>
            <h3>Research Workspace</h3>
            <p>Continue with a project section</p>
          </div>
        </div>

        <div className="quick-links">
          {[
            [
              "Consumer Behaviour",
              "Explore purchase drivers",
              "/consumer-behaviour",
            ],
            [
              "Survey",
              "Collect respondent feedback",
              "/survey",
            ],
            [
              "Analysis",
              "Review charts and findings",
              "/analysis",
            ],
          ].map(([title, description, link]) => (
            <Link
              to={link}
              className="quick-link"
              key={title}
            >
              <div>
                <strong>{title}</strong>
                <small>{description}</small>
              </div>

              <ArrowRight size={18} />
            </Link>
          ))}
        </div>
      </section>

      {/* Research Integrity Note */}
      <div className="notice">
        <strong>Research integrity note:</strong>{" "}
        All dashboard statistics and charts are calculated from
        survey responses retrieved from the Django database.
        Only submitted responses are included.
      </div>
    </div>
  );
}
