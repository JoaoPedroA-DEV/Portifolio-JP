const checkpc = document.getElementById("checkpc");
const checkmobile = document.getElementById("checkmobile")


// 1️⃣ Aplica o tema já no carregamento
const darkModeStatus = localStorage.getItem("dark-mode");
if (darkModeStatus === "true") {
  document.body.classList.add("darkmode");
  checkpc.checked = true;
}

// 2️⃣ Função que alterna o dark mode
function darkmode() {
  if (checkpc.checked) {
    document.body.classList.add("darkmode");
    localStorage.setItem("dark-mode", "true");
  } else {
    document.body.classList.remove("darkmode");
    localStorage.setItem("dark-mode", "false");
  }
}

// 3️⃣ Listener pro checkbox
checkpc.addEventListener("change", darkmode);




const darkModeMobileStatus = localStorage.getItem("dark-modemob");
if (darkModeMobileStatus === "true") {
  document.body.classList.add("darkmode");
  checkmobile.checked = true;
}

function darkmodemob() {
  if (checkmobile.checked) {
    document.body.classList.add("darkmode");
    localStorage.setItem("dark-mode", "true");
  } else {
    document.body.classList.remove("darkmode");
    localStorage.setItem("dark-mode", "false");
  }
}

checkmobile.addEventListener("change" , darkmodemob);


function fecharmenusan() {
  const fechar = document.getElementById("menusandwich");
  fechar.style.left = '-470px';
}

function abrirmenusan() {
  const abrir = document.getElementById("menusandwich");
  abrir.style.left = '0px';
}



function modaljs(){
  document.getElementById("js").showModal();

}


function modalhtml(){
  document.getElementById("html").showModal();

}

function modalcss(){
  document.getElementById("css").showModal();

}

function modalcsharp(){
  document.getElementById("csharp").showModal();

}

function modalsql(){
  document.getElementById("mysql").showModal();

}

function modaloffice(){
  document.getElementById("office").showModal();

}

function modalingles(){
  document.getElementById("ingles").showModal();

}

function modalgoogle(){
  document.getElementById("google").showModal();

}

function modaldesign(){
  document.getElementById("design").showModal();

}

function fecharModaljs(){
  document.getElementById("js").close();

}


function fecharModalhtml(){
  document.getElementById("html").close();

}

function fecharModalcss(){
  document.getElementById("css").close();

}

function fecharModalcsharp(){
  document.getElementById("csharp").close();

}

function fecharModalmysql(){
  document.getElementById("mysql").close();

}

function fecharModaloffice(){
  document.getElementById("office").close();

}

function fecharModalingles(){
  document.getElementById("ingles").close();

}

function fecharModalgoogle(){
  document.getElementById("google").close();

}

function fecharModaldesign(){
  document.getElementById("design").close();

}


document.getElementById("svgmouse").addEventListener("click", () => {
    const altura = 1100; // altura exata em pixels que você quer rolar
    window.scrollTo({ top: altura, behavior: "smooth" });
});