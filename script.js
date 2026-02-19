const textInput = document.getElementById("textInput");
const currentCount = document.getElementById("current");
const remainingCount = document.getElementById("remaining");

const maxLength = 100;

textInput.addEventListener("input", function() {
  let typedLength = textInput.value.length;

  currentCount.textContent = typedLength;
  remainingCount.textContent = maxLength - typedLength;

  // Change color when near limit
  if (maxLength - typedLength <= 10) {
    remainingCount.classList.add("warning");
  } else {
    remainingCount.classList.remove("warning");
  }
});