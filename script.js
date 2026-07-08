const studyContentInput = document.getElementById("studyContent");
const studyMinutesInput = document.getElementById("studyMinutes");
const moodSelect = document.getElementById("mood");
const checkinButton = document.getElementById("checkinButton");
const summaryBox = document.getElementById("summary");

checkinButton.addEventListener("click", function () {
  const studyContent = studyContentInput.value.trim();
  const studyMinutes = studyMinutesInput.value;
  const mood = moodSelect.value;

  if (studyContent === "" || studyMinutes === "") {
    summaryBox.classList.add("show");
    summaryBox.innerHTML = "请先填写学习内容和学习分钟数。";
    return;
  }

  summaryBox.classList.add("show");
  summaryBox.innerHTML = `
    <strong>今日学习总结</strong><br>
    今天你学习了 ${studyMinutes} 分钟。<br>
    学习内容：${studyContent}<br>
    今天的心情：${mood}
  `;
});
