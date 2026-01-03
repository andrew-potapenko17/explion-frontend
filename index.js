document.getElementById("searchButton").addEventListener("click", async () => {
    const domainInput = document.getElementById("domainInput").value;
  
    if (!domainInput) {
      alert("Please enter a domain name.");
      return;
    }
  
    try {
      const response = await fetch("http://localhost:8000/scan", { // Updated URL
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ domain: domainInput }),
      });
  
      if (response.ok) {
        const result = await response.json();
        localStorage.setItem("scanResult", JSON.stringify(result)); // Store result
        window.location.href = "results.html"; // Navigate to results page
      } else {
        console.error("Error:", response.statusText);
        alert("Failed to complete the scan.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while connecting to the server.");
    }
  });