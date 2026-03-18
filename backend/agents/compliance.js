async function checkCompliance(content) {
  // Simple rule-based compliance check
  const bannedWords = ["badword", "hate", "violence"];

  for (let word of bannedWords) {
    if (content.toLowerCase().includes(word)) {
      return "⚠️ Content flagged due to inappropriate language.";
    }
  }

  return content;
}

module.exports = { checkCompliance };