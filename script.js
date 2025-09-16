let activeTab = "asesoria";

function switchTab(event, tab) {
  activeTab = tab;
  document.querySelectorAll(".chat-tab").forEach(el => el.classList.remove("active"));
  event.target.classList.add("active");

  const chat = document.getElementById("chatMessages");
  chat.innerHTML = `<div class="message bot">Has cambiado a la sección: <b>${tab.toUpperCase()}</b>. 👇</div>`;
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const msg = input.value.trim();
  if (msg === "") return;

  const chat = document.getElementById("chatMessages");

  
  const userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.innerText = msg;
  chat.appendChild(userMsg);

 
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "message bot";
    botMsg.innerText = generarRespuesta(msg);
    chat.appendChild(botMsg);
    chat.scrollTop = chat.scrollHeight;
  }, 700);

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
}

function generarRespuesta(msg) {
  switch (activeTab) {
    case "asesoria": return "📘 Te puedo asesorar en distintos temas, ¿sobre qué necesitas ayuda?";
    case "captacion": return "📊 Podemos hablar de estrategias de captación de clientes.";
    case "tareas": return "⏳ Puedo ayudarte a automatizar tareas repetitivas.";
    case "servicios": return "🛠️ Aquí encontrarás información sobre nuestros servicios.";
    case "predictivo": return "🔮 El modelo predictivo analizará datos y tendencias más adelante.";
    default: return "⚡ Opción no reconocida.";
  }
}


const chatToggle = document.getElementById("chatToggle");
const chatContainer = document.getElementById("chatContainer");
const chatClose = document.getElementById("chatClose");

chatToggle.addEventListener("click", () => {
  chatContainer.style.display = "flex";
});

chatClose.addEventListener("click", () => {
  chatContainer.style.display = "none";
});
