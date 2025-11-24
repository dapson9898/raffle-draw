let allPlayers = [];
function viewPlayers() {
    allPlayers.sort();
    let players = document.getElementById("players");
    players.innerHTML = `<h1>List of Players</h1>`;
    if (allPlayers.length == 0) {
        players.innerHTML = "No Player has registered";
    } else {
        for (var i = 0; i < allPlayers.length; i++) {
            players.innerHTML += `<p>(${i + 1})  ${allPlayers.sort()[i]}</p>`;
        }
    }
}

function addPlayer() {
    let newPlayer = document.getElementById("newPlayer");
    if (newPlayer.value != "") {
        allPlayers.push(newPlayer.value.toUpperCase());
        viewPlayers();
        newPlayer.value = "";
    } else {
        alert("Player name cannot be empty!");
    }
}
let guess = document.getElementById("guess");
let winningGuess = Math.ceil(Math.random() * 8999) + 999;
console.log(winningGuess);

function getWinner() {
    let winnerIndex = Math.floor(Math.random() * allPlayers.length);
    console.log(winnerIndex);
    alert(`${allPlayers[winnerIndex]} wins.`);
}
