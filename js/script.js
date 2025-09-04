//Richiamo gli id dell'HTML nelle costanti
const button = document.getElementById("btn");
const lampOn = document.getElementById("lamp-on");
const lampOff = document.getElementById("lamp-off");

// Aggiungo un evento "click" al bottone
button.addEventListener("click", changeLamp);

// Funzione per cambiare i valori del CSS
function changeLamp(){
    // Costante per avviare il ciclo If Else (si attiva solo se nell'ID lamp-on c'è un valore di CSS con display: none)
    const isOn = lampOn.style.display === "none";
    // Avvio ciclo If Else per cambiare i valori
    if(isOn){
    lampOn.style.display = "inline-block";
    lampOff.style.display = "none";
    button.textContent ="SPEGNI";
    document.body.style.backgroundColor = "#fff";
    } else {
        lampOn.style.display = "none";
        lampOff.style.display = "inline-block";
        button.textContent = "ACCENDI";
        document.body.style.backgroundColor = "#222";
    }
}
