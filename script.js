// Play background music on first interaction
document.addEventListener("click", () => {
  document.getElementById("bgMusic").play();
}, { once: true });

function openEnvelope() {
  // Hide button
  document.getElementById("openBtn").classList.add("hidden");

  // Show envelope
  const envelope = document.getElementById("envelope");
  envelope.classList.remove("hidden");

  // Open envelope flap
  setTimeout(() => {
    document.getElementById("flap").style.transform = "rotateX(180deg)";
  }, 500);

  // Slide out apology letter
  setTimeout(() => {
    const letter = document.getElementById("letter");
    letter.classList.remove("translate-y-14", "opacity-0");
    letter.classList.add("-translate-y-8", "opacity-100");
  }, 1200);
}
