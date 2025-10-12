import { fetchAuthSession } from "aws-amplify/auth";

const API_BASE =
  "https://z3qenljbjc.execute-api.eu-north-1.amazonaws.com/default/SymptomLogsFunction";

// 🔒 Helper to get Cognito auth token
const getAuthHeaders = async () => {
  try {
    const session = await fetchAuthSession();
    // Force TypeScript to accept it and log the token
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const token = (session as any).tokens?.idToken?.jwtToken || (session as any).tokens?.idToken?.toString() || "";
console.log("Full JWT token:", token.substring(0, 50) + "...");
console.log("Full JWT token:", token);
    console.log("🪪 Token being sent:", token?.substring(0, 50));
    return {
      Authorization: token,
      "Content-Type": "application/json",
    } as Record<string, string>;
  } catch (error) {
    console.error("Error getting auth token:", error);
    return { "Content-Type": "application/json" };
  }
};

// ✅ Fetch all symptoms (for logged-in user only)
const getSymptoms = async () => {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(API_BASE, { headers });
    if (!response.ok) throw new Error("Failed to fetch symptoms");
    return await response.json();
  } catch (error) {
    console.error("Error fetching symptoms:", error);
    return [];
  }
};

// ✅ Add a new symptom entry
const addSymptom = async (symptom: any) => {
  try {
    const headers = await getAuthHeaders();
    const response = await fetch(API_BASE, {
      method: "POST",
      headers,
      body: JSON.stringify(symptom),
    });
    if (!response.ok) throw new Error("Failed to add symptom");
    return await response.json();
  } catch (error) {
    console.error("Error adding symptom:", error);
  }
};

// ✅ Delete a symptom by ID
const deleteSymptom = async (id: string) => {
  try {
    const headers = await getAuthHeaders();
   const response = await fetch(`${API_BASE}/${id}`, {
      method: "DELETE",
      headers,
    });
    if (!response.ok) throw new Error("Failed to delete symptom");
    return await response.json();
  } catch (error) {
    console.error("Error deleting symptom:", error);
  }
};

export default { getSymptoms, addSymptom, deleteSymptom };