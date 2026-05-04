// =======================
// INCARCARE DATE (localStorage)
// =======================
let balance = localStorage.getItem("balance") 
    ? parseFloat(localStorage.getItem("balance")) 
    : 5000;

let btc = localStorage.getItem("btc") 
    ? parseFloat(localStorage.getItem("btc")) 
    : 0;

let history = localStorage.getItem("history") 
    ? JSON.parse(localStorage.getItem("history")) 
    : [];

// pret random mic (ca sa poti cumpara)
let btcPrice = Math.floor(Math.random() * 200) + 100;


// =======================
// SALVARE DATE
// =======================
function saveData() {
    localStorage.setItem("balance", balance);
    localStorage.setItem("btc", btc);
    localStorage.setItem("history", JSON.stringify(history));
}


// =======================
// AFISARE UI
// =======================
function updateUI() {
    document.getElementById("balance").innerText = balance.toFixed(2);
    document.getElementById("btcAmount").innerText = btc.toFixed(2);
    document.getElementById("btcPrice").innerText = btcPrice;

    let list = document.getElementById("history");
    list.innerHTML = "";

    history.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        list.appendChild(li);
    });
}


// =======================
// BUY
// =======================
function buy() {
    if (balance >= btcPrice) {
        balance -= btcPrice;
        btc += 1;

        history.push("Bought 1 BTC for $" + btcPrice);
        alert("Cumpărat!");

        saveData();
        updateUI();
    } else {
        alert("Nu ai bani!");
    }
}


// =======================
// SELL
// =======================
function sell() {
    if (btc > 0) {
        balance += btcPrice;
        btc -= 1;

        history.push("Sold 1 BTC for $" + btcPrice);
        alert("Vândut!");

        saveData();
        updateUI();
    } else {
        alert("Nu ai BTC!");
    }
}


// =======================
// INITIAL
// =======================
updateUI();