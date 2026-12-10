
import React, { useState } from "react";
import {
  User,
  Users,
  ShoppingBag,
  BarChart3,
  Heart,
  CheckCircle,
  ClipboardList,
  Send,
} from "lucide-react";

import { createSurveyResponse } from "../services/api";
import "../styles/Survey.css";

const initialForm = {
  name: "",
  ageGroup: "",
  gender: "",
  product: "",
  purchaseFrequency: "",
  purchaseFactor: "",
  satisfaction: "",
  repeatPurchase: "",
  recommendation: "",
};

function Survey() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const savedResponse = await createSurveyResponse(formData);

      console.log("Survey saved successfully:", savedResponse);

      setFormData(initialForm);
      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error("Survey submission error:", err);

      setError(
        err.message || "Unable to save response. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const completedFields = Object.values(formData).filter(
    (value) => value.trim() !== ""
  ).length;

  const progress = Math.round((completedFields / 9) * 100);

  return (
    <div className="survey-page">

      <div className="survey-hero">
        <div className="survey-hero-content">

          <span className="survey-eyebrow">
            <ClipboardList size={15} />
            PRIMARY DATA COLLECTION
          </span>

          <h1>Consumer Survey</h1>

          <p>
            Help us understand consumer buying behaviour and brand loyalty
            towards Amul products. Your responses will support this MBA
            research study.
          </p>

          <div className="survey-hero-stats">
            <div>
              <Users size={19} />
              <span>Consumer Research</span>
            </div>

            <div>
              <ShoppingBag size={19} />
              <span>Amul Products</span>
            </div>

            <div>
              <BarChart3 size={19} />
              <span>Research Analysis</span>
            </div>
          </div>
        </div>

        <div className="survey-hero-icon">
          <ClipboardList size={100} strokeWidth={1.2} />
          <span>RESEARCH</span>
        </div>
      </div>

      {submitted && (
        <div className="survey-success">
          <CheckCircle size={27} />

          <div>
            <strong>Response Submitted Successfully!</strong>
            <p>
              Thank you for participating. Your response has been saved
              in the research database.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="survey-error" role="alert">
          <strong>Submission Failed!</strong>
          <p>{error}</p>
        </div>
      )}

      <div className="survey-main">

        <div className="survey-form-heading">
          <div>
            <span>QUESTIONNAIRE</span>
            <h2>Share Your Experience</h2>
            <p>Please complete all required questions.</p>
          </div>

          <div className="survey-progress">
            <strong>{progress}%</strong>
            <span>Completed</span>
          </div>
        </div>

        <div className="survey-progress-track">
          <div style={{ width: `${progress}%` }} />
        </div>

        <form className="survey-form" onSubmit={handleSubmit}>

          {/* RESPONDENT INFORMATION */}
          <section className="survey-section">

            <div className="survey-section-title">
              <div className="survey-section-icon">
                <User size={21} />
              </div>

              <div>
                <h3>Respondent Information</h3>
                <p>Basic information about the participant</p>
              </div>
            </div>

            <div className="survey-grid">

              <label className="survey-field">
                <span>Respondent Name <b>*</b></span>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </label>

              <label className="survey-field">
                <span>Age Group <b>*</b></span>

                <select
                  name="ageGroup"
                  value={formData.ageGroup}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select age group</option>
                  <option value="Below 18">Below 18</option>
                  <option value="18-25">18-25</option>
                  <option value="26-35">26-35</option>
                  <option value="36-45">36-45</option>
                  <option value="Above 45">Above 45</option>
                </select>
              </label>

              <label className="survey-field">
                <span>Gender <b>*</b></span>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Prefer not to say">
                    Prefer not to say
                  </option>
                </select>
              </label>

            </div>
          </section>

          {/* CONSUMER BUYING BEHAVIOUR */}
          <section className="survey-section">

            <div className="survey-section-title">
              <div className="survey-section-icon">
                <ShoppingBag size={21} />
              </div>

              <div>
                <h3>Consumer Buying Behaviour</h3>
                <p>Understand product choices and purchasing habits</p>
              </div>
            </div>

            <div className="survey-grid">

              <label className="survey-field">
                <span>
                  Which Amul product do you prefer most? <b>*</b>
                </span>

                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select product</option>

                  {[
                    "Milk",
                    "Butter",
                    "Cheese",
                    "Ghee",
                    "Ice Cream",
                    "Paneer",
                    "Curd",
                    "Buttermilk",
                    "Other",
                  ].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="survey-field">
                <span>
                  How often do you purchase Amul products? <b>*</b>
                </span>

                <select
                  name="purchaseFrequency"
                  value={formData.purchaseFrequency}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select frequency</option>

                  {[
                    "Daily",
                    "Weekly",
                    "Monthly",
                    "Occasionally",
                  ].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="survey-field">
                <span>
                  What influences your purchase most? <b>*</b>
                </span>

                <select
                  name="purchaseFactor"
                  value={formData.purchaseFactor}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select factor</option>

                  {[
                    "Quality",
                    "Price",
                    "Taste",
                    "Availability",
                    "Brand Trust",
                    "Advertisement",
                  ].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

            </div>
          </section>

          {/* BRAND LOYALTY */}
          <section className="survey-section">

            <div className="survey-section-title">
              <div className="survey-section-icon">
                <Heart size={21} />
              </div>

              <div>
                <h3>Brand Loyalty & Satisfaction</h3>
                <p>Share your opinion about the Amul brand</p>
              </div>
            </div>

            <div className="survey-grid">

              <label className="survey-field">
                <span>
                  How satisfied are you with Amul products? <b>*</b>
                </span>

                <select
                  name="satisfaction"
                  value={formData.satisfaction}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select satisfaction</option>

                  {[
                    "Very Satisfied",
                    "Satisfied",
                    "Neutral",
                    "Dissatisfied",
                    "Very Dissatisfied",
                  ].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="survey-field">
                <span>
                  Do you purchase Amul products repeatedly? <b>*</b>
                </span>

                <select
                  name="repeatPurchase"
                  value={formData.repeatPurchase}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select answer</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </label>

              <label className="survey-field">
                <span>
                  Would you recommend Amul products to others? <b>*</b>
                </span>

                <select
                  name="recommendation"
                  value={formData.recommendation}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select answer</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="Maybe">Maybe</option>
                </select>
              </label>

            </div>
          </section>

          <div className="survey-bottom">
            <p>
              <b>*</b> All fields are mandatory.
            </p>

            <button
              type="submit"
              className="survey-submit"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Survey Response"}

              {!loading && <Send size={17} />}
            </button>
          </div>

        </form>
      </div>

      <div className="survey-footer-note">
        <CheckCircle size={17} />
        Your responses are collected for academic research purposes.
      </div>

    </div>
  );
}

export default Survey;
