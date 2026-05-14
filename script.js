const button = document.getElementById("my-button");

button.addEventListener("click", function () {
  console.log("Button was clicked!");
});
const form = document.getElementById("my-form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading
  console.log("Form was submitted!");
});

const text = document.getElementById("job-description").value;

const text2 = document.getElementById("custom-prompt").value;


const fileInput = document.getElementById("resume");
const resultsText = document.getElementById("results-text"); 

let fileName = "No file chosen";


if (fileInput && fileInput.files && fileInput.files.length > 0) {
  fileName = fileInput.files[0].name;
}

if (resultsText) {
  if (fileName !== "No file chosen") {
    resultsText.innerHTML = `<strong>Hello!</strong> Thanks for submitting your resume (<em>${fileName}</em>). We will evaluate it and get back to you soon.`;
  } else {
    resultsText.innerHTML = "<strong>Error:</strong> Please select a valid resume file before submitting.";
  }
}
