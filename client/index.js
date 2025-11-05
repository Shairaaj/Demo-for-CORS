document.getElementById("getUserBtn").addEventListener("click", () => {

  fetch("http://localhost:5000/api/getUser")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("response").textContent = data;
    })
    .catch((error) => {
      console.error("Error:", error);
    });
});
