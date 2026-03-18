async function formatContent(content) {
  return {
    linkedin: content.substring(0, 300) + "...",
    blog: content
  };
}

module.exports = { formatContent };