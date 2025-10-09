const API_URL =
  "https://z3qenljbjc.execute-api.eu-north-1.amazonaws.com/default/LiveEnvironmentDataFunction";

export const searchLiveEnvironmentData = async (city: string) => {
  try {
    const response = await fetch(`${API_URL}?city=${encodeURIComponent(city)}`);
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.error || "Request failed");
    return result.data;
  } catch (error) {
    console.error("Error fetching live data:", error);
    return null;
  }
};