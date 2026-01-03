document.addEventListener("DOMContentLoaded", () => {
  const resultsDiv = document.getElementById("results");
  const scanResult = localStorage.getItem("scanResult");

  if (scanResult) {
      const resultData = JSON.parse(scanResult);

      const formatted = JSON.stringify(resultData, null, 2)
          .replace(/\\n/g, "\n");

      resultsDiv.textContent = `Scan completed:\n${formatted}`;
  } else {
      resultsDiv.textContent = "No results found.";
  }

  document.getElementById("backButton").addEventListener("click", () => {
      window.location.href = "index.html";
  });
});
