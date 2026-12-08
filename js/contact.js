document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  if (!form || !status || !submitBtn) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = "Veuillez remplir correctement tous les champs obligatoires.";
      status.className = "form-status error";
      return;
    }

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Envoi en cours...";
    status.textContent = "";
    status.className = "form-status";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset();
        status.textContent = "Message envoyé avec succès. Je vous répondrai rapidement.";
        status.className = "form-status success";
      } else {
        const data = await response.json().catch(() => ({}));
        status.textContent = data.errors
          ? data.errors.map((err) => err.message).join(" ")
          : "Une erreur est survenue. Veuillez réessayer.";
        status.className = "form-status error";
      }
    } catch (err) {
      status.textContent = "Erreur réseau. Veuillez vérifier votre connexion et réessayer.";
      status.className = "form-status error";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
});
