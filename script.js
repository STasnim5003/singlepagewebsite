function addRecommendation() {
  let text = document.getElementById("new_recommendation").value;

  if (text.trim() === "") return;

  let newRec = document.createElement("div");
  newRec.className = "recommendation";
  newRec.innerHTML = text;

  document.getElementById("all_recommendations").appendChild(newRec);

  document.getElementById("new_recommendation").value = "";

  showPopup(true);
}

function showPopup(show) {
  let popup = document.getElementById("popup");
  if (show) {
    popup.style.display = "block";
  } else {
    popup.style.display = "none";
  }
}