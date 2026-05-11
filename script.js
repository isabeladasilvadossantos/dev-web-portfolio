// Alterna entre tema claro e escuro
function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")

  const isLight = html.classList.contains("light")
  // Salva a preferência do usuário no navegador
  localStorage.setItem("tema", isLight ? "light" : "dark")

  const img = document.querySelector("#profile img")
  if (img) {
    // Troca o avatar dependendo do tema ativo
    img.setAttribute(
      "src",
      isLight ? "./imagens/avatar-light.png" : "./imagens/avatar.png",
    )
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const temaSalvo = localStorage.getItem("tema")
  const img = document.querySelector("#profile img")

  // Carrega o tema que estava salvo antes da página atualizar
  if (temaSalvo === "dark") {
    document.documentElement.classList.remove("light")
    if (img) {
      img.setAttribute("src", "./imagens/avatar.png")
    }
  } else {
    document.documentElement.classList.add("light")
    if (img) {
      img.setAttribute("src", "./imagens/avatar-light.png")
    }
  }

  const sections = document.querySelectorAll(".content-section")
  const navLinks = document.querySelectorAll("#menu-horizontal ul li a")
  let isScrolling = false

  // Lógica para destacar o menu conforme a rolagem da página
  function activeMenu() {
    if (isScrolling) return

    let current = ""
    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      // O valor -200 serve como uma margem para a ativação do link
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active")
      }
    })
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      isScrolling = true // Trava o activeMenu temporariamente ao clicar

      navLinks.forEach((l) => l.classList.remove("active"))
      link.classList.add("active")

      setTimeout(() => {
        isScrolling = false
      }, 800)
    })
  })

  window.addEventListener("scroll", activeMenu)
  activeMenu()

  // Validação simples de formulário com feedback visual
  const form = document.getElementById("form-contato")
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault()
      const nome = document.getElementById("nome").value.trim()
      const email = document.getElementById("email").value.trim()
      const msg = document.getElementById("mensagem").value.trim()

      let status = document.getElementById("status-envio")
      if (!status) {
        status = document.createElement("p")
        status.id = "status-envio"
        status.style.cssText = "margin-top: 10px; text-align: center;"
        form.appendChild(status)
      }

      if (!nome || !email || !msg) {
        status.innerText = "⚠️ Preencha todos os campos."
        status.style.color = "#e25858"
        return
      }

      status.innerText = "Enviando..."
      status.style.color = "var(--text-color)"

      // Simula o tempo de envio antes de mostrar o sucesso
      setTimeout(() => {
        alert("Mensagem enviada!")
        status.innerText = "✅ Sucesso!"
        status.style.color = "green"
        form.reset()
      }, 1000)
    })
  }
})
