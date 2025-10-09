

const API_BASE =
  "https://z3qenljbjc.execute-api.eu-north-1.amazonaws.com/default/SymptomLogsFunction";

const getSymptoms = async () => {
  try {
    const response = await fetch(API_BASE);
    return await response.json();
  } catch (error) {
    console.error("Error fetching symptoms:", error);
    return [];
  }
};

const addSymptom = async (symptom: any) => {
  try {
    const response = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(symptom),
    });
    return await response.json();
  } catch (error) {
    console.error("Error adding symptom:", error);
  }
};

const deleteSymptom = async (id: string) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete symptom");
  return await response.json();
};

export default { getSymptoms, addSymptom, deleteSymptom };