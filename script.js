const form = document.querySelector("form")
const input = document.querySelector("input")
const lista = document.querySelector("ul")

//quando clicar no botao(criar lista)
form.addEventListener("submit",
    function(event){
  //pegar o nome digitado
  const name = input.value
  //validar
   if (name==""){
    alert("Digite seu nome ")
    return
   }
   //criar novo li
   const li  = document.createElement("li")
   li.classList.add("listNome")
})
