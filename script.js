// Print button functionality
const btn = document.getElementById("print-page");

if (btn) {
  btn.addEventListener("click", function () {
    window.print();
  });
}
