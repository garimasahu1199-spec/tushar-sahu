
const STORAGE_KEY = "amulSurveyResponses";

// ============================================
// 30 DEMO SURVEY RESPONSES
// For website testing and chart preview only
// ============================================

const demoResponses = [
  ["Aarav", "18-25", "Male", "Milk", "Daily", "Quality", "Very Satisfied", "Yes", "Yes"],
  ["Priya", "18-25", "Female", "Butter", "Weekly", "Taste", "Satisfied", "Yes", "Yes"],
  ["Rahul", "26-35", "Male", "Cheese", "Weekly", "Price", "Satisfied", "Yes", "Yes"],
  ["Sneha", "18-25", "Female", "Ice Cream", "Monthly", "Taste", "Very Satisfied", "Yes", "Yes"],
  ["Rohan", "36-45", "Male", "Milk", "Daily", "Availability", "Satisfied", "Yes", "Yes"],
  ["Ananya", "26-35", "Female", "Butter", "Weekly", "Quality", "Very Satisfied", "Yes", "Yes"],
  ["Karan", "18-25", "Male", "Cheese", "Monthly", "Price", "Neutral", "No", "Yes"],
  ["Pooja", "26-35", "Female", "Milk", "Daily", "Quality", "Very Satisfied", "Yes", "Yes"],
  ["Amit", "46-55", "Male", "Ghee", "Weekly", "Brand Trust", "Satisfied", "Yes", "Yes"],
  ["Neha", "18-25", "Female", "Ice Cream", "Monthly", "Taste", "Satisfied", "Yes", "Yes"],
  ["Vikas", "36-45", "Male", "Milk", "Daily", "Price", "Neutral", "No", "No"],
  ["Riya", "26-35", "Female", "Butter", "Weekly", "Quality", "Very Satisfied", "Yes", "Yes"],
  ["Mohit", "18-25", "Male", "Cheese", "Monthly", "Taste", "Satisfied", "Yes", "Yes"],
  ["Kavita", "46-55", "Female", "Ghee", "Monthly", "Quality", "Very Satisfied", "Yes", "Yes"],
  ["Sahil", "26-35", "Male", "Milk", "Daily", "Availability", "Satisfied", "Yes", "Yes"],
  ["Meera", "36-45", "Female", "Ice Cream", "Weekly", "Taste", "Very Satisfied", "Yes", "Yes"],
  ["Arjun", "18-25", "Male", "Butter", "Weekly", "Price", "Neutral", "No", "No"],
  ["Simran", "26-35", "Female", "Milk", "Daily", "Brand Trust", "Very Satisfied", "Yes", "Yes"],
  ["Deepak", "36-45", "Male", "Ghee", "Monthly", "Quality", "Satisfied", "Yes", "Yes"],
  ["Isha", "18-25", "Female", "Cheese", "Weekly", "Taste", "Satisfied", "Yes", "Yes"],
  ["Manish", "46-55", "Male", "Milk", "Daily", "Price", "Dissatisfied", "No", "No"],
  ["Tanya", "26-35", "Female", "Butter", "Weekly", "Quality", "Very Satisfied", "Yes", "Yes"],
  ["Varun", "18-25", "Male", "Ice Cream", "Monthly", "Taste", "Satisfied", "Yes", "Yes"],
  ["Nidhi", "36-45", "Female", "Milk", "Daily", "Availability", "Satisfied", "Yes", "Yes"],
  ["Raj", "26-35", "Male", "Cheese", "Weekly", "Brand Trust", "Neutral", "No", "Yes"],
  ["Shreya", "18-25", "Female", "Ice Cream", "Monthly", "Taste", "Very Satisfied", "Yes", "Yes"],
  ["Ankit", "36-45", "Male", "Ghee", "Weekly", "Quality", "Satisfied", "Yes", "Yes"],
  ["Divya", "26-35", "Female", "Milk", "Daily", "Price", "Satisfied", "Yes", "Yes"],
  ["Naman", "18-25", "Male", "Butter", "Monthly", "Taste", "Neutral", "No", "No"],
  ["Pallavi", "46-55", "Female", "Milk", "Daily", "Quality", "Very Satisfied", "Yes", "Yes"],
];

const createDemoResponses = () => {
  return demoResponses.map((item, index) => ({
    id: `demo-${index + 1}`,
    name: item[0],
    ageGroup: item[1],
    gender: item[2],
    product: item[3],
    purchaseFrequency: item[4],
    purchaseFactor: item[5],
    satisfaction: item[6],
    repeatPurchase: item[7],
    recommendation: item[8],
    date: new Date(
      Date.now() - (index + 1) * 86400000
    ).toISOString(),
    isDemo: true,
  }));
};

// ============================================
// LOAD DEMO DATA SAFELY
// Existing responses are never overwritten
// ============================================

export const loadDemoData = () => {
  const existingResponses = getResponses();

  if (existingResponses.length > 0) {
    return {
      success: false,
      message: "Existing survey data found. Demo data was not added.",
      total: existingResponses.length,
    };
  }

  const data = createDemoResponses();

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    window.dispatchEvent(new Event("amul-survey-updated"));

    return {
      success: true,
      message: "30 demo responses added successfully.",
      total: data.length,
    };
  } catch (error) {
    console.error("Error loading demo data:", error);

    return {
      success: false,
      message: "Unable to load demo data.",
    };
  }
};

// ============================================
// GET ALL SAVED RESPONSES
// ============================================

export const getResponses = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    const responses = savedData ? JSON.parse(savedData) : [];

    return Array.isArray(responses) ? responses : [];
  } catch (error) {
    console.error("Error loading survey responses:", error);
    return [];
  }
};

// ============================================
// SAVE A NEW SURVEY RESPONSE
// ============================================

export const saveResponse = (response) => {
  try {
    const responses = getResponses();

    const newResponse = {
      ...response,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      date: new Date().toISOString(),
      isDemo: false,
    };

    const updatedResponses = [...responses, newResponse];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedResponses)
    );

    window.dispatchEvent(new Event("amul-survey-updated"));

    return {
      success: true,
      response: newResponse,
      total: updatedResponses.length,
    };
  } catch (error) {
    console.error("Error saving survey response:", error);

    return {
      success: false,
      message: "Unable to save survey response.",
    };
  }
};

// ============================================
// COUNT RESPONSES BY FIELD
// ============================================

export const countByField = (responses, field) => {
  const result = {};

  responses.forEach((response) => {
    const value = response[field];

    if (value) {
      result[value] = (result[value] || 0) + 1;
    }
  });

  return result;
};

// ============================================
// CALCULATE PERCENTAGE
// ============================================

export const calculatePercentage = (count, total) => {
  return total > 0
    ? Math.round((count / total) * 100)
    : 0;
};

// ============================================
// GET COMPLETE RESEARCH STATISTICS
// ============================================

export const getResearchStats = () => {
  const responses = getResponses();

  const total = responses.length;

  const repeatCount = responses.filter(
    (response) =>
      String(response.repeatPurchase).toLowerCase() === "yes"
  ).length;

  const satisfactionCount = responses.filter(
    (response) => {
      const value = String(response.satisfaction || "").toLowerCase();

      return (
        value === "satisfied" ||
        value === "very satisfied"
      );
    }
  ).length;

  const recommendationCount = responses.filter(
    (response) =>
      String(response.recommendation).toLowerCase() === "yes"
  ).length;

  const products = countByField(responses, "product");
  const ageGroups = countByField(responses, "ageGroup");
  const genders = countByField(responses, "gender");

  const frequencies = countByField(
    responses,
    "purchaseFrequency"
  );

  const purchaseFactors = countByField(
    responses,
    "purchaseFactor"
  );

  const satisfaction = countByField(
    responses,
    "satisfaction"
  );

  const repeatPurchase = countByField(
    responses,
    "repeatPurchase"
  );

  const recommendation = countByField(
    responses,
    "recommendation"
  );

  return {
    total,
    products,
    ageGroups,
    genders,
    frequencies,
    purchaseFactors,
    satisfaction,
    repeatPurchase,
    recommendation,

    productCount: Object.keys(products).length,

    repeatCount,
    satisfactionCount,
    recommendationCount,

    repeatPercentage: calculatePercentage(
      repeatCount,
      total
    ),

    satisfactionPercentage: calculatePercentage(
      satisfactionCount,
      total
    ),

    recommendationPercentage: calculatePercentage(
      recommendationCount,
      total
    ),

    demoCount: responses.filter(
      (response) => response.isDemo === true
    ).length,

    realCount: responses.filter(
      (response) => response.isDemo !== true
    ).length,

    responses,
  };
};

// ============================================
// CLEAR ALL SURVEY RESPONSES
// Use carefully: removes demo AND real data
// ============================================

export const clearResponses = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);

    window.dispatchEvent(new Event("amul-survey-updated"));

    return true;
  } catch (error) {
    console.error("Error clearing survey responses:", error);
    return false;
  }
};

// ============================================
// EXPORT SURVEY RESPONSES AS CSV
// ============================================

export const exportResponsesCSV = () => {
  const responses = getResponses();

  if (responses.length === 0) {
    return null;
  }

  const headers = [
    "Name",
    "Age Group",
    "Gender",
    "Product",
    "Purchase Frequency",
    "Purchase Factor",
    "Satisfaction",
    "Repeat Purchase",
    "Recommendation",
    "Date",
    "Data Type",
  ];

  const rows = responses.map((response) => [
    response.name,
    response.ageGroup,
    response.gender,
    response.product,
    response.purchaseFrequency,
    response.purchaseFactor,
    response.satisfaction,
    response.repeatPurchase,
    response.recommendation,
    response.date,
    response.isDemo ? "Demo" : "Real",
  ]);

  const csvContent = [headers, ...rows]
    .map((row) =>
      row
        .map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        )
        .join(",")
    )
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "Amul_Survey_Responses.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);

  return true;
};
