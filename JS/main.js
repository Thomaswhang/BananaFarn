console.log("Opdracht Banana Farm: Start")

const bananaFarm = document.querySelectorAll(".banana-tree")
const statusDisplay = document.querySelector("#status-display")
const resetBtn = document.querySelector("#reset-button")

let gameState = {
    bananasToPick: 5,
    bananasPicked: 0,
    gameIsActive: true
};

function DisplayUpdate() {
}

DisplayUpdate()