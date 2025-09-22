const btn = document.getElementById("btnSaudacao");
const msg = document.getElementById("mensagem");

btn.addEventListener("click", () => {
  btn.style.backgroundColor = "green";
  msg.textContent = "Bem-vindo ao site!";
});

btn.addEventListener("dblclick", () => {
  alert("Você clicou duas vezes!");
  btn.style.backgroundColor = "red";
  msg.textContent = "Você clicou duas vezes!";
});
