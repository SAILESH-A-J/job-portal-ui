function searchJobs() {
  let input = document.getElementById("searchInput").value.toLowerCase();

  let jobs = document.querySelectorAll(".job-item");

  jobs.forEach(function (job) {
    let title = job.querySelector(".job-title").textContent.toLowerCase();

    if (title.includes(input)) {
      job.style.display = "block";
    } else {
      job.style.display = "none";
    }
  });
}
