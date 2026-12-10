
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, FileText, Users } from "lucide-react";
import { getResponses } from "../data/researchData";
import "../styles/GlobalSearch.css";

const pages = [
  { name: "Dashboard", path: "/" },
  { name: "About Amul", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Consumer Behaviour", path: "/consumer-behaviour" },
  { name: "Brand Loyalty", path: "/brand-loyalty" },
  { name: "Research Methodology", path: "/methodology" },
  { name: "Survey", path: "/survey" },
  { name: "Analysis", path: "/analysis" },
  { name: "Conclusion", path: "/conclusion" },
  { name: "Contact", path: "/contact" },
  { name: "Student Profile", path: "/profile" },
];

function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [responses, setResponses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = () => setResponses(getResponses() || []);

    loadData();
    window.addEventListener("amul-survey-updated", loadData);
    window.addEventListener("storage", loadData);

    return () => {
      window.removeEventListener("amul-survey-updated", loadData);
      window.removeEventListener("storage", loadData);
    };
  }, []);

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) return { pages: [], responses: [] };

    const matchingPages = pages.filter((page) =>
      page.name.toLowerCase().includes(value)
    );

    const matchingResponses = responses
      .map((item, index) => ({ ...item, originalIndex: index }))
      .filter((item) => {
        const searchableText = [
          item.name,
          item.ageGroup,
          item.gender,
          item.product,
          item.purchaseFrequency,
          item.purchaseFactor,
          item.satisfaction,
          item.repeatPurchase,
          item.recommendation,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(value);
      })
      .slice(0, 8);

    return {
      pages: matchingPages,
      responses: matchingResponses,
    };
  }, [query, responses]);

  const hasResults =
    results.pages.length > 0 || results.responses.length > 0;

  const openPage = (path) => {
    navigate(path);
    setQuery("");
  };

  return (
    <div className="global-search">
      <div className="global-search-input">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search pages, students, products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {query.trim() && (
        <div className="global-search-results">
          {!hasResults && (
            <div className="search-empty">
              No results found for "{query}"
            </div>
          )}

          {results.pages.length > 0 && (
            <div className="search-section">
              <h4><FileText size={15} /> Pages</h4>

              {results.pages.map((page) => (
                <button
                  type="button"
                  className="search-result"
                  key={page.path}
                  onClick={() => openPage(page.path)}
                >
                  <span>{page.name}</span>
                  <span>Open →</span>
                </button>
              ))}
            </div>
          )}

          {results.responses.length > 0 && (
            <div className="search-section">
              <h4><Users size={15} /> Survey Responses</h4>

              {results.responses.map((item) => (
                <button
                  type="button"
                  className="search-result response-result"
                  key={item.originalIndex}
                  onClick={() => openPage("/analysis")}
                >
                  <span>
                    <strong>{item.name || "Anonymous"}</strong>
                    <small>
                      {item.product || "Product not specified"} ·{" "}
                      {item.ageGroup || "Age not specified"}
                    </small>
                  </span>
                  <span>View →</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default GlobalSearch;
