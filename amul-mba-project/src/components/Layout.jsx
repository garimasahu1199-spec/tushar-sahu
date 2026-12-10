
import React, { useEffect, useMemo, useState } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  Building2,
  Package,
  Users,
  HeartHandshake,
  BookOpen,
  ClipboardList,
  ChartNoAxesCombined,
  FileCheck,
  Contact,
  Search,
  Bell,
  Menu,
  X,
  GraduationCap,
  ChevronRight,
} from "lucide-react";

import { getResponses } from "../data/researchData";

import "../styles/GlobalSearch.css";

const navItems = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "About Amul", path: "/about", icon: Building2 },
  { label: "Products", path: "/products", icon: Package },
  { label: "Consumer Behaviour", path: "/consumer-behaviour", icon: Users },
  { label: "Brand Loyalty", path: "/brand-loyalty", icon: HeartHandshake },
  { label: "Research Methodology", path: "/methodology", icon: BookOpen },
  { label: "Survey", path: "/survey", icon: ClipboardList },
  { label: "Analysis", path: "/analysis", icon: ChartNoAxesCombined },
  { label: "Conclusion", path: "/conclusion", icon: FileCheck },
  { label: "Contact", path: "/contact", icon: Contact },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [responses, setResponses] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  const current =
    navItems.find((item) => item.path === location.pathname)?.label ||
    "Dashboard";

  // LOAD SURVEY RESPONSES
  useEffect(() => {
    const loadResponses = () => {
      try {
        const data = getResponses();
        setResponses(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Search data loading error:", error);
        setResponses([]);
      }
    };

    loadResponses();

    window.addEventListener("amul-survey-updated", loadResponses);
    window.addEventListener("storage", loadResponses);

    return () => {
      window.removeEventListener("amul-survey-updated", loadResponses);
      window.removeEventListener("storage", loadResponses);
    };
  }, []);

  // SEARCH PAGES AND SURVEY DATA
  const searchResults = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    if (!keyword) {
      return { pages: [], responses: [] };
    }

    const matchingPages = navItems.filter((item) =>
      item.label.toLowerCase().includes(keyword)
    );

    const matchingResponses = responses
      .map((item, index) => ({
        ...item,
        originalIndex: index,
      }))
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

        return searchableText.includes(keyword);
      })
      .slice(0, 8);

    return {
      pages: matchingPages,
      responses: matchingResponses,
    };
  }, [query, responses]);

  const hasResults =
    searchResults.pages.length > 0 ||
    searchResults.responses.length > 0;

  // OPEN SEARCH RESULT
  const openSearchPage = (path) => {
    navigate(path);
    setQuery("");
    setOpen(false);
  };

  // CLEAR SEARCH
  const clearSearch = () => {
    setQuery("");
  };

  return (
    <div className="app-shell">
      {/* MOBILE OVERLAY */}
      {open && (
        <button
          className="mobile-overlay"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark">
            <GraduationCap size={23} />
          </div>

          <div>
            <strong>
              DAIRY<span>INSIGHT</span>
            </strong>
            <small>RESEARCH PORTAL</small>
          </div>

          <button
            className="sidebar-close"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="sidebar-caption">WORKSPACE</div>

        <nav className="side-nav">
          {navItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => setOpen(false)}
            >
              <Icon size={18} />
              <span>{label}</span>

              {location.pathname === path && (
                <ChevronRight size={15} className="nav-arrow" />
              )}
            </NavLink>
          ))}
        </nav>

        {/* STUDENT PROFILE */}
        <div className="sidebar-bottom">
          <div className="student-avatar">TS</div>

          <div className="student-meta">
            <strong>Tushar Sahu</strong>
            <small>MBA Student</small>
          </div>

          <span className="online-dot" />
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-area">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              Workspace
              <ChevronRight size={14} />
              <strong>{current}</strong>
            </div>
          </div>

          <div className="topbar-right">
            {/* WORKING SEARCH */}
            <div className="layout-search">
              <label className="search-box">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search pages, products, students..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      clearSearch();
                    }

                    if (
                      e.key === "Enter" &&
                      searchResults.pages.length > 0
                    ) {
                      openSearchPage(searchResults.pages[0].path);
                    }
                  }}
                />

                {query && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={clearSearch}
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </label>

              {/* SEARCH DROPDOWN */}
              {query.trim() && (
                <div className="layout-search-dropdown">

                  {!hasResults && (
                    <div className="layout-search-empty">
                      <Search size={23} />
                      <strong>No results found</strong>
                      <small>
                        Try Milk, Butter, Tushar or Products.
                      </small>
                    </div>
                  )}

                  {/* PROJECT PAGES */}
                  {searchResults.pages.length > 0 && (
                    <div className="layout-search-section">
                      <h4>PROJECT PAGES</h4>

                      {searchResults.pages.map((item) => (
                        <button
                          type="button"
                          className="layout-search-result"
                          key={item.path}
                          onClick={() => openSearchPage(item.path)}
                        >
                          <span className="layout-result-icon">
                            <FileCheck size={17} />
                          </span>

                          <span className="layout-result-text">
                            <strong>{item.label}</strong>
                            <small>Open project page</small>
                          </span>

                          <ChevronRight size={17} />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* SURVEY RESPONSES */}
                  {searchResults.responses.length > 0 && (
                    <div className="layout-search-section">
                      <h4>
                        SURVEY RESPONSES (
                        {searchResults.responses.length}
                        )
                      </h4>

                      {searchResults.responses.map((item) => (
                        <button
                          type="button"
                          className="layout-search-result"
                          key={item.originalIndex}
                          onClick={() => openSearchPage("/analysis")}
                        >
                          <span className="layout-result-avatar">
                            {(item.name || "A")
                              .charAt(0)
                              .toUpperCase()}
                          </span>

                          <span className="layout-result-text">
                            <strong>
                              {item.name || "Anonymous"}
                            </strong>

                            <small>
                              {item.product || "Product not specified"}
                              {" • "}
                              {item.ageGroup || "Age not specified"}
                            </small>
                          </span>

                          <ChevronRight size={17} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* NOTIFICATION */}
            <button
              className="icon-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <i />
            </button>

            <div className="top-avatar">TS</div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="page-content">
          <Outlet />
        </div>

        {/* FOOTER */}
        <footer className="app-footer">
          <span>
            © 2026 Dairy Insight · MBA Minor Project
          </span>

          <span>
            Prepared by <b>Tushar Sahu</b>
          </span>
        </footer>
      </main>
    </div>
  );
}
