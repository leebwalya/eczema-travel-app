// Define the shape of environment data using a TypeScript interface
export interface EnvironmentData {
  LocationName: string;
  AirQualityIndex: string;
  WaterHardness: string;
  PollenLevel: string;
}

const API_URL =
  "https://z3qenljbjc.execute-api.eu-north-1.amazonaws.com/default/EnvironmentDataFunction";

  // Function to fetch environment data from the API
export async function getEnvironmentData(): Promise<EnvironmentData[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch environment data");
  }
  return response.json();
}

export async function addEnvironmentData(data: EnvironmentData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to add environment data");
  }
  return response.json();
}