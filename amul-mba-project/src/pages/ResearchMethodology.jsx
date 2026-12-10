
import React from "react";
import "../styles/ResearchMethodology.css";

const methodologyDetails = [
  {
    icon: "📋",
    title: "Research Design",
    value: "Descriptive Research",
    description:
      "Describes consumer buying behaviour, preferences and brand loyalty towards Amul products.",
  },
  {
    icon: "📊",
    title: "Research Approach",
    value: "Quantitative Approach",
    description:
      "Uses structured responses to study consumer opinions and purchasing patterns.",
  },
  {
    icon: "🗂️",
    title: "Data Type",
    value: "Primary & Secondary",
    description:
      "Combines questionnaire responses with relevant published information.",
  },
  {
    icon: "📝",
    title: "Primary Data",
    value: "Structured Questionnaire",
    description:
      "Collects information directly from selected consumers through a survey.",
  },
  {
    icon: "📚",
    title: "Secondary Data",
    value: "Published Sources",
    description:
      "Includes books, research articles, company information and industry reports.",
  },
  {
    icon: "👥",
    title: "Sampling Method",
    value: "Convenience Sampling",
    description:
      "Respondents are selected based on their accessibility and willingness to participate.",
  },
  {
    icon: "🎯",
    title: "Target Respondents",
    value: "Dairy Consumers",
    description:
      "Consumers who purchase or use dairy products, including Amul products.",
  },
  {
    icon: "🔍",
    title: "Research Tool",
    value: "Questionnaire",
    description:
      "A structured set of questions covering purchase habits, satisfaction and loyalty.",
  },
];

const researchSteps = [
  {
    number: "01",
    icon: "🎯",
    title: "Define Research Problem",
    description:
      "Identify the research topic and understand the consumer behaviour and brand loyalty being studied.",
  },
  {
    number: "02",
    icon: "📋",
    title: "Prepare Questionnaire",
    description:
      "Prepare relevant questions about product preferences, purchase frequency and satisfaction.",
  },
  {
    number: "03",
    icon: "👥",
    title: "Collect Responses",
    description:
      "Gather primary information from selected respondents through the questionnaire.",
  },
  {
    number: "04",
    icon: "📊",
    title: "Analyse Data",
    description:
      "Organise collected responses into counts, percentages, tables and suitable charts.",
  },
  {
    number: "05",
    icon: "📑",
    title: "Interpret Findings",
    description:
      "Explain the results and draw conclusions based on the collected information.",
  },
];

const objectives = [
  "To study consumer buying behaviour towards Amul products.",
  "To identify consumer preferences among different Amul product categories.",
  "To examine factors influencing the purchase decisions of consumers.",
  "To understand customer satisfaction towards Amul products.",
  "To study the role of brand trust and brand image in consumer preference.",
  "To examine repeat purchasing behaviour and brand loyalty towards Amul.",
  "To understand consumers' willingness to recommend Amul products to others.",
];

const analysisMethods = [
  {
    icon: "🔢",
    title: "Frequency Distribution",
    description:
      "Shows the number of respondents selecting each answer.",
  },
  {
    icon: "📈",
    title: "Percentage Analysis",
    description:
      "Expresses response counts as percentages of the valid responses.",
  },
  {
    icon: "📊",
    title: "Bar Charts",
    description:
      "Compares consumer preferences, purchase frequency and satisfaction.",
  },
  {
    icon: "🥧",
    title: "Pie Charts",
    description:
      "Illustrates the proportion of responses across selected categories.",
  },
];

function ResearchMethodology() {
  return (
    <div className="methodology-page">

      {/* HERO SECTION */}
      <section className="method-hero">
        <div className="method-hero-content">
          <span className="method-eyebrow">
            MBA MARKETING RESEARCH
          </span>

          <h1>
            Research
            <span> Methodology</span>
          </h1>

          <p>
            A systematic framework for studying consumer buying
            behaviour and brand loyalty towards Amul products
            through structured research and data analysis.
          </p>

          <div className="method-hero-tags">
            <span>Research Design</span>
            <span>Data Collection</span>
            <span>Data Analysis</span>
          </div>
        </div>

        <div className="method-hero-art">
          <div className="method-art-circle">
            <div className="method-art-icon">📊</div>
            <strong>RESEARCH</strong>
            <span>Data • Analysis • Findings</span>
          </div>

          <div className="method-art-card method-art-card-one">
            <span>📋</span>
            Survey
          </div>

          <div className="method-art-card method-art-card-two">
            <span>📈</span>
            Analysis
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="method-intro">
        <div className="method-intro-icon">📖</div>

        <div>
          <span className="method-label">OVERVIEW</span>
          <h2>Introduction to Research Methodology</h2>

          <p>
            Research methodology refers to the systematic
            procedures and techniques used to conduct a research
            study. It explains how information is collected,
            organised, analysed and interpreted to achieve the
            objectives of the research.
          </p>

          <p>
            The present study focuses on consumer buying behaviour
            and brand loyalty towards Amul products. It considers
            consumer preferences, purchase frequency, factors
            affecting buying decisions, satisfaction and
            repeat-purchase intention.
          </p>
        </div>
      </section>

      {/* RESEARCH DESIGN CARDS */}
      <section className="method-section">
        <div className="method-section-heading">
          <span>RESEARCH FRAMEWORK</span>
          <h2>Research Design and Methods</h2>
          <p>
            The following elements explain the approach adopted
            for conducting the study.
          </p>
        </div>

        <div className="method-detail-grid">
          {methodologyDetails.map((item, index) => (
            <article className="method-detail-card" key={item.title}>
              <div className="method-detail-top">
                <div className="method-detail-icon">
                  {item.icon}
                </div>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3>{item.title}</h3>
              <strong className="method-detail-value">
                {item.value}
              </strong>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* RESEARCH PROCESS */}
      <section className="method-process-section">
        <div className="method-section-heading">
          <span>STEP-BY-STEP PROCESS</span>
          <h2>Research Process</h2>
          <p>
            The major stages followed in conducting the research.
          </p>
        </div>

        <div className="method-process-list">
          {researchSteps.map((step) => (
            <article className="method-process-item" key={step.number}>
              <div className="method-process-number">
                {step.number}
              </div>

              <div className="method-process-icon">
                {step.icon}
              </div>

              <div className="method-process-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <span className="method-process-arrow">→</span>
            </article>
          ))}
        </div>
      </section>

      {/* DATA COLLECTION */}
      <section className="method-collection-section">
        <div className="method-section-heading">
          <span>INFORMATION SOURCES</span>
          <h2>Methods of Data Collection</h2>
          <p>
            The study uses primary and secondary sources
            to understand the research topic.
          </p>
        </div>

        <div className="method-collection-grid">
          <article className="method-collection-card primary-data">
            <div className="method-collection-icon">📝</div>
            <span className="method-collection-label">
              FIRST-HAND INFORMATION
            </span>
            <h3>Primary Data</h3>

            <p>
              Primary data is collected directly from respondents
              through a structured questionnaire.
            </p>

            <ul>
              <li>Consumer age group and profile</li>
              <li>Preferred Amul product categories</li>
              <li>Purchase frequency</li>
              <li>Factors influencing purchase decisions</li>
              <li>Customer satisfaction</li>
              <li>Repeat purchase and recommendation</li>
            </ul>
          </article>

          <article className="method-collection-card secondary-data">
            <div className="method-collection-icon">📚</div>
            <span className="method-collection-label">
              EXISTING INFORMATION
            </span>
            <h3>Secondary Data</h3>

            <p>
              Secondary data is collected from existing published
              and relevant information sources.
            </p>

            <ul>
              <li>Amul official website</li>
              <li>Books and academic publications</li>
              <li>Research papers and journals</li>
              <li>Dairy industry reports</li>
              <li>Relevant articles and publications</li>
              <li>Government and industry information</li>
            </ul>
          </article>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="method-objectives-section">
        <div className="method-section-heading">
          <span>RESEARCH GOALS</span>
          <h2>Objectives of the Study</h2>
          <p>
            The research objectives guide the collection and
            interpretation of relevant information.
          </p>
        </div>

        <div className="method-objectives-panel">
          {objectives.map((objective, index) => (
            <div className="method-objective-item" key={index}>
              <span className="method-objective-check">✓</span>
              <p>{objective}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SAMPLING */}
      <section className="method-sampling-section">
        <div className="method-sampling-info">
          <span className="method-label">SAMPLING FRAMEWORK</span>
          <h2>Sampling Design</h2>

          <p>
            Convenience sampling is used to select respondents
            who are accessible and willing to participate in
            the research. The respondents should have relevant
            experience or knowledge of dairy product purchases.
          </p>

          <p>
            The final sample size will be determined by the
            number of valid responses actually collected.
          </p>
        </div>

        <div className="method-sampling-visual">
          <div className="sampling-center">
            <span>👥</span>
            <strong>Respondents</strong>
            <small>Selected Sample</small>
          </div>

          <div className="sampling-node sampling-node-one">
            Consumer Profile
          </div>

          <div className="sampling-node sampling-node-two">
            Product Preference
          </div>

          <div className="sampling-node sampling-node-three">
            Purchase Behaviour
          </div>
        </div>
      </section>

      {/* DATA ANALYSIS */}
      <section className="method-analysis-section">
        <div className="method-section-heading">
          <span>DATA INTERPRETATION</span>
          <h2>Tools for Data Analysis</h2>
          <p>
            The collected survey responses can be analysed
            using the following methods.
          </p>
        </div>

        <div className="method-analysis-grid">
          {analysisMethods.map((item) => (
            <article className="method-analysis-card" key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="method-chart-preview">
          <div className="method-chart-heading">
            <div>
              <span>ANALYSIS PREVIEW</span>
              <h3>Survey Result Visualisation</h3>
            </div>

            <span className="method-chart-status">
              Awaiting Responses
            </span>
          </div>

          <div className="method-chart-placeholder">
            <div className="method-chart-icon">📊</div>
            <h3>Charts will appear after survey collection</h3>
            <p>
              Actual respondent data will be used to generate
              product preference, purchase frequency,
              satisfaction and brand loyalty graphs.
            </p>
          </div>
        </div>
      </section>

      {/* LIMITATIONS */}
      <section className="method-limitations">
        <div className="method-limitations-icon">ℹ️</div>

        <div>
          <h2>Scope and Limitations of the Study</h2>

          <p>
            The findings of this research will depend on the
            responses received from the selected respondents.
            Convenience sampling may not represent the opinions
            of all consumers. Responses may also be influenced
            by individual preferences, memory and personal
            purchasing experiences.
          </p>
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="method-conclusion">
        <span>RESEARCH SUMMARY</span>
        <h2>Methodology Conclusion</h2>

        <p>
          The research methodology provides a structured
          framework for studying consumer buying behaviour
          and brand loyalty towards Amul products. By collecting
          primary and secondary information and analysing
          actual survey responses, the study aims to develop
          a better understanding of consumer preferences,
          satisfaction and repeat-purchase behaviour.
        </p>
      </section>
    </div>
  );
}

export default ResearchMethodology;
