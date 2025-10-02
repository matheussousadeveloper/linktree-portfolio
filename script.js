// Card 3D hover effect
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20

    card.style.transform = `perspective(1000px) rotateX(${y * 0.1}deg) rotateY(${x * 0.1}deg) scale(${card.classList.contains("card-featured") ? "1.02" : "1.05"})`

    // Update overlay gradient position
    const overlay = card.querySelector(".card-overlay")
    if (overlay) {
      overlay.style.background = `radial-gradient(circle at ${50 + x}% ${50 + y}%, rgba(168,85,247,0.2) 0%, transparent 50%)`
    }
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = ""
  })

  // Set gradient background
  const gradient = card.getAttribute("data-gradient")
  if (gradient) {
    card.style.background = gradient
  }
})

// Email form handling
const emailForm = document.getElementById("emailForm")
const emailInput = document.getElementById("emailInput")
const emailSuccess = document.getElementById("emailSuccess")
const buttonText = document.getElementById("buttonText")

emailForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  // Disable button and show loading state
  const submitButton = emailForm.querySelector("button")
  submitButton.disabled = true
  buttonText.textContent = "Enviando..."

  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Show success message
  emailForm.style.display = "none"
  emailSuccess.style.display = "flex"

  // Reset form
  emailInput.value = ""
  submitButton.disabled = false
  buttonText.textContent = "Cadastrar"

  // Hide success message and show form again after 3 seconds
  setTimeout(() => {
    emailSuccess.style.display = "none"
    emailForm.style.display = "flex"
  }, 3000)
})
