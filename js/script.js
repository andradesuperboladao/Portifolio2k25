var sb  = document.getElementById("content")
var abt = document.getElementsByClassName("about")[0]

sb.addEventListener("click", ()=>{
    abt.classList.toggle("show");
})

function CopyText() {
    var btn = document.getElementById("CopyContent");
    const text = btn.textContent

    navigator.clipboard.writeText(text)
    btn.textContent="copiado"
    setTimeout(() => {
         btn.textContent = text; 
        }, 400); 
    
}