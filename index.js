let homeScore = 0
let guestScore = 0
document.getElementById("score-home").textContent = homeScore
document.getElementById("score-guest").textContent = guestScore

let homeScoreEl = document.getElementById("score-home")
let guestScoreEl = document.getElementById("score-guest")

homeScoreEl.textContent = homeScore
guestScoreEl.textContent = guestScore

function plusoneHome(){
    homeScore += 1
    homeScoreEl.textContent = homeScore
}

function plusoneGuest(){
    guestScore += 1
    guestScoreEl.textContent = guestScore
}


function plustwoHome(){
    homeScore += 2
    homeScoreEl.textContent = homeScore
}

function plustwoGuest(){
    guestScore += 2
    guestScoreEl.textContent = guestScore
}

function plusthreeHome(){
    homeScore += 3
    homeScoreEl.textContent = homeScore
}

function plusthreeGuest(){
    guestScore += 3
    guestScoreEl.textContent = guestScore
}

function resetGame(){
    homeScore = 0
    guestScore = 0
    homeScoreEl.textContent = homeScore
    guestScoreEl.textContent = guestScore
}