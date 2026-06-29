export const cleanAIText = (text = "") => {
  return text
    // remove bold markdown
    .replace(/\*\*/g, "")
    // remove single markdown
    .replace(/\*/g, "")
    // remove dash (- text)
    .replace(/^-\s*/, "")
    // remove bullet (• text)
    .replace(/^•\s*/, "")
    // remove number list
    .replace(/^\d+\.\s*/, "")
    // remove extra spaces
    .replace(/`/g, "")
    .replace(/#/g, "")
    .trim();
};


export const cleanAIArray = (array = []) => {
  // safety check
  if (!Array.isArray(array)) {
    return [];
  }

  return array
    .map(cleanAIText)
    .filter(item => item.length > 0);
}

export const cleanAIJSON = (text = "") => {
  return text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim()
}