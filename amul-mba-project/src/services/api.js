
const API_BASE_URL = "http://127.0.0.1:8000/api";

export const createSurveyResponse = async (formData) => {
  const response = await fetch(`${API_BASE_URL}/responses/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await response.json();

  if (!response.ok) {
    const errorMessage =
      typeof data === "object"
        ? Object.values(data).flat().join(", ")
        : "Unable to submit survey.";

    throw new Error(errorMessage);
  }

  return data;
};

export const getSurveyResponses = async () => {
  const response = await fetch(`${API_BASE_URL}/responses/`);

  if (!response.ok) {
    throw new Error("Unable to fetch survey responses.");
  }

  return response.json();
};

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard/`);

  if (!response.ok) {
    throw new Error("Unable to fetch dashboard statistics.");
  }

  return response.json();
};

export const getAnalysis = async () => {
  const response = await fetch(`${API_BASE_URL}/analysis/`);

  if (!response.ok) {
    throw new Error("Unable to fetch analysis data.");
  }

  return response.json();
};

export const getResearchFindings = async () => {
  const response = await fetch(`${API_BASE_URL}/findings/`);

  if (!response.ok) {
    throw new Error("Unable to fetch research findings.");
  }

  return response.json();
};
