const terms = {
  A: [
    {
      name: "Address",
      definition: "Your definition",
      analogy: "Like a bank account number",
      image: "images/address.png",
    },
    // Add more terms
  ],
  // Add other letters
};

document.querySelectorAll(".alphabet-nav a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const letter = e.target.textContent;
    const section = document.getElementById(letter);
    section.scrollIntoView({ behavior: "smooth" });
    // Optionally, dynamically load terms for the letter
  });
});
