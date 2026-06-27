

const getMatchStatus = (score) => {
  if (score >= 90) {
    return {
      text: "Excellent Match",
      color: "#10b981",
      background: "rgb(16,185,129,0.15)"
    };
  }
  if (score >= 75) {
    return {
      text: "Good Match",
      color: "#22c55e",
      background: "rgb(34,197,94,0.15)"
    };
  }
  if (score >= 60) {
    return {
      text: "Fair Match",
      color: "#f59e0b",
      background: "rgb(245,158,11,0.15"
    };
  }
  if (score >= 40) {
    return {
      text: "Needs Improvement",
      color: "#f97316",
      background: "rgb(249,115,22,0.15)"
    };
  }
  return {
    text: "Poor Match",
    color: "#ef4444",
    background: "rgb(239,68,68,0.15)"
  };
}


export { getMatchStatus }