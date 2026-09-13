import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";

const API_URL = import.meta.env.VITE_API_URL;

const IMPACT_VALUES = [
  "just_me",
  "few",
  "10_50",
  "50_100",
  "100_plus",
  "unknown",
];

const DURATION_VALUES = [
  "today",
  "few_days",
  "1_4_weeks",
  "more_than_month",
  "unknown",
];

const URGENCY_VALUES = [
  "normal",
  "attention",
  "urgent",
];

const isValidLocation = (location) => {
  const coordinates = location?.coordinates;

  if (
    location?.type !== "Point" ||
    !Array.isArray(coordinates) ||
    coordinates.length !== 2
  ) {
    return false;
  }

  const [longitude, latitude] = coordinates;

  return (
    typeof longitude === "number" &&
    typeof latitude === "number" &&
    !Number.isNaN(longitude) &&
    !Number.isNaN(latitude) &&
    longitude >= -180 &&
    longitude <= 180 &&
    latitude >= -90 &&
    latitude <= 90
  );
};

const isValidMedia = (media) =>
  Array.isArray(media) &&
  media.every(
    (item) =>
      (item.type === "image" || item.type === "video") &&
      typeof item.url === "string" &&
      item.url.startsWith("https://") &&
      typeof item.publicId === "string" &&
      item.publicId.length > 0
  );

export async function ReportProblemAction({ request }) {
  try {
    const formData = await request.formData();
    const reportValue = formData.get("report");
    const submissionId = formData.get("submissionId");

    if (typeof reportValue !== "string") {
      return {
        success: false,
        error: "Challenge report data was missing. Please try again.",
      };
    }

    const report = JSON.parse(reportValue);
    const title = String(report.title || "").trim();
    const description = String(report.description || "").trim();
    const affectedRange = report.impact?.affectedRange || "unknown";
    const duration = report.duration || "unknown";
    const urgency = report.urgency || "normal";

    // Validate required fields
    if (title && title.length < 3) {
      return {
        success: false,
        error: "Please enter a descriptive problem title (at least 3 characters).",
      };
    }

    if (description.length < 10 || description.length > 500) {
      return {
        success: false,
        error: "Please describe the problem in 10 to 500 characters.",
      };
    }

    if (!isValidLocation(report.location)) {
      return {
        success: false,
        error: "Please select where this problem is happening on the map or choose a district.",
      };
    }

    if (!isValidMedia(report.media)) {
      return {
        success: false,
        error: "Evidence upload details were incomplete. Please try again.",
      };
    }

    if (!IMPACT_VALUES.includes(affectedRange)) {
      return {
        success: false,
        error: "Please select a valid community impact range.",
      };
    }

    if (!DURATION_VALUES.includes(duration)) {
      return {
        success: false,
        error: "Please select a valid duration.",
      };
    }

    if (!URGENCY_VALUES.includes(urgency)) {
      return {
        success: false,
        error: "Please select a valid urgency assessment.",
      };
    }

    // Send payload to backend
    const response = await fetchWithAuth(`${API_URL}/api/reports`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        reportValue: JSON.stringify(report),
      }),
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      return {
        success: false,
        error: data.message || "Failed to submit challenge. Please check your inputs and try again.",
      };
    }

    const reportId = data.report?.id || data.report?._id || data.id || null;

    return {
      success: true,
      submissionId,
      reportId,
      message: data.message || "Challenge submitted successfully.",
      report: {
        id: reportId,
        title: report.title,
        domain: report.domain,
        description,
        location: report.location,
        media: report.media,
        impact: {
          affectedRange,
        },
        duration,
        urgency,
      },
    };
  } catch (err) {
    console.error("ReportProblemAction exception:", err);
    return {
      success: false,
      error: "Unable to process challenge submission. Please check your connection and try again.",
    };
  }
}
