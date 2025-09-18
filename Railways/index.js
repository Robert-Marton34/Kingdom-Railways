const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

//Game Variables
let timerInt;
let boardsize;
let matrix = [];
let playersol = [];
let matrixsol = [];
let difficultyclick = false;
let tileMatrix = [];

//Leaderboard Variables
let difficulty = "";
let username = "";
let usertime = "";
let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || []; //Browsers storage space

//Pages
const mainmenu = document.querySelector("#menu");
const game = document.querySelector("#gamepage");
const rules = document.querySelector("#rules");
const endGame = document.querySelector("#endgame");

//Menu buttons
const startButton = document.querySelector("#startbut");
const easyButton = document.querySelector("#easy");
const hardButton = document.querySelector("#hard");
const rulesButton = document.querySelector("#rulesbut");
const givenname = document.querySelector("#name")
const playername = document.querySelector("#playername");

//Rules button
const backButton = document.querySelector("#back");

//Endgame
const endBackButton = document.querySelector("#backtomenu");
const leaderBoardData = document.querySelector('#leaderdata');

//Eventlistners for buttons/inputs
startButton.addEventListener("click", () => {
    if(difficultyclick && givenname.value !== ""){
        mainmenu.style.display = "none";
        game.style.display = "grid";
        timer();
    }
});

rulesButton.addEventListener("click", () => {
    mainmenu.style.display = "none";
    rules.style.display = "grid";
});

endBackButton.addEventListener("click", () => {
    endGame.style.display = "none";
    mainmenu.style.display = "grid";
    hardButton.style.backgroundColor = "#bda56b";
    easyButton.style.backgroundColor = "#bda56b";
    startButton.style.backgroundColor = "#8f8f8f";
});

givenname.addEventListener("input", (e) => {
    turnstartgreen();
    playername.textContent = e.target.value;
    username = e.target.value;
})


backButton.addEventListener("click", () => {
    rules.style.display = "none";
    mainmenu.style.display = "grid";
});

easyButton.addEventListener("click", () => {
    if (difficultyclick){
        playersol = [];
        matrix = [];
        matrixsol = [];
        tileMatrix = [];
    }
    difficultyclick = true;
    turnstartgreen();
    hardButton.style.backgroundColor = "#bda56b";
    easyButton.style.backgroundColor = "#a8905d";
    difficulty = "Easy";
    boardsize = 5;
    let randomNum = Math.floor(Math.random() * 5);
    matrix = easymaps[randomNum];
    matrixsol = solutioneasy[randomNum];
    playersol = Array.from({ length: 5 }, () => Array(5).fill('O'));
    drawMap();
});
hardButton.addEventListener("click", () => {
    if (difficultyclick){
        playersol = [];
        matrix = [];
        matrixsol = [];
        tileMatrix = [];
    }
    difficultyclick = true;
    turnstartgreen();
    easyButton.style.backgroundColor = "#bda56b";
    hardButton.style.backgroundColor = "#a8905d";
    difficulty = "Hard";
    boardsize = 7;
    let randomNum = Math.floor(Math.random() * 3);
    matrix = hardmaps[randomNum];
    matrixsol = solutionhard[randomNum];
    playersol = Array.from({ length: 7 }, () => Array(7).fill('O')); 
    drawMap();
});

function turnstartgreen(){
    if(difficultyclick && givenname.value !== ""){
        startButton.style.backgroundColor = 'green';
    }
}

//Timer
const timeDisplay = document.querySelector("#time");
const endGameTimeDisplay = document.querySelector("#endgametime b");

function timer(){
    let min = 0;
    let sec = 0;

    timerInt = setInterval(() => {
        sec++;
        if(sec === 60){
            min++;
            sec = 0;
        }
        if(isComplete()){
            clearInterval(timer);
        }
        timeDisplay.textContent = `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
    }, 1000);
}



//Running Game
const updateAll = () => {
    window.requestAnimationFrame(updateAll);
}

window.onload = () => {
    window.requestAnimationFrame(updateAll);
}


function drawMap(){
    for(let i = 0; i < boardsize; i++){
        const row = [];
        for( let j = 0; j < boardsize; j++){
            let tile;

            switch (matrix[i][j]) {
                case 'E':
                    tile = new Empty({ positionX: j, positionY: i, boardsize: boardsize });
                    break;
                case 'B':
                    tile = new Bridge({ positionX: j, positionY: i, boardsize: boardsize, horizontal: false});
                    break;
                case 'BH':
                    tile = new Bridge({ positionX: j, positionY: i, boardsize: boardsize, horizontal: true});
                    break;
                case 'MBR':
                    tile = new Mountain({ positionX: j, positionY: i, boardsize: boardsize, orientation: 'BR'});
                    break;
                case 'MBL':
                    tile = new Mountain({ positionX: j, positionY: i, boardsize: boardsize, orientation: 'BL'});
                break;
                case 'MTL':
                    tile = new Mountain({ positionX: j, positionY: i, boardsize: boardsize, orientation: 'TL'});
                break;
                case 'MTR':
                    tile = new Mountain({ positionX: j, positionY: i, boardsize: boardsize, orientation: 'TR'});
                break;              
                case 'O':
                    tile = new Oasis({ positionX: j, positionY: i, boardsize: boardsize });
                    break;
                default:
                    continue;
            }

            tile.draw(ctx);
            row.push(tile);
            
        }
        tileMatrix.push(row);
    }
}

canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    for (let i = 0; i < tileMatrix.length; i++) {
        for (let j = 0; j < tileMatrix[i].length; j++) {
            const tile = tileMatrix[i][j];
            if (tile instanceof Bridge && tile.isClicked(x, y)) {
                tile.changeImage();
                playersol[i][j] = 'B';
                if(isComplete()){
                    endMessage();
                }
                return; 
            }
            else if (tile instanceof Mountain && tile.isClicked(x, y)) {
                tile.changeImage();
                playersol[i][j] = 'M';
                if(isComplete()){
                    endMessage();
                }
                return; 
            }
            else if (tile instanceof Empty && tile.isClicked(x, y)) {
                if (tile.clickCount === 0) {
                    tile.changeImageStraight();
                    playersol[i][j] = 'EH';
                    if(isComplete()){
                        endMessage();
                    }
                    tile.clickCount = 1;
                    return;
                } 
                else if (tile.clickCount === 1) {
                    tile.changeImageCurved();
                    playersol[i][j] = 'ECBR';
                    if(isComplete()){
                        endMessage();
                    }
                    tile.clickCount = 0;
                    return;
                }
            }
        }
    }
});

canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    for (let i = 0; i < tileMatrix.length; i++) {
        for (let j = 0; j < tileMatrix[i].length; j++) {
            const tile = tileMatrix[i][j];
            if (tile instanceof Empty && tile.isClicked(x, y)) {
                if(tile.rotateCount === 3){
                    tile.rotateCount = 0;
                } else{
                    tile.rotateCount++;
                }
                tile.changeImageRotation();
                
                if (tile.clickCount === 1) {
                    if(tile.rotateCount === 0 || tile.rotateCount === 2){
                        playersol[i][j] = 'EH';
                        if(isComplete()){
                            endMessage();
                        }
                    }
                    else{
                        playersol[i][j] = 'EV';
                        if(isComplete()){
                            endMessage();
                        }
                    }
                }
                else if (tile.clickCount === 0){
                    if(tile.rotateCount === 0){
                        playersol[i][j] = 'ECBR';
                        if(isComplete()){
                            endMessage();
                        }
                    }
                    else if(tile.rotateCount === 1){
                        playersol[i][j] = 'ECBL';
                        if(isComplete()){
                            endMessage();
                        }
                    }
                    else if(tile.rotateCount === 2){
                        playersol[i][j] = 'ECTL';
                        if(isComplete()){
                            endMessage();
                        }
                    }
                    else if(tile.rotateCount === 3){ 
                        playersol[i][j] = 'ECTR';
                        if(isComplete()){
                            endMessage();
                        }
                    }
                }
                    
           }
        }
    }
});

function isComplete(){
    let isComplete;
    for (let i = 0; i < playersol.length; i++) {
        for (let j = 0; j < playersol[i].length; j++) {
            if (playersol[i][j] === matrixsol[i][j]){
                isComplete = true;
            }
            else{
                return false;
            }
        }
    }
    return isComplete;
}

//End Message
function endMessage(){
    setTimeout(() => {
        difficultyclick = false;
        matrix = [];
        matrixsol = [];
        tileMatrix = [];
        playersol = [];
        game.style.display = "none";
        endGame.style.display = "grid";
        endGameTimeDisplay.textContent = timeDisplay.textContent;
        usertime = timeDisplay.textContent;
        leaderboardSetUp();
        clearInterval(timerInt);
    }, 1000);
}

//Convert time to seconds 
function timeSeconds(time){
    const [minutes, seconds] = time.split(":").map(Number);
    return minutes * 60 + seconds;
}

//Leaderboard
function leaderboardSetUp(){
    leaderboard.push({username, usertime, difficulty});
    leaderboard.sort((a, b) => timeSeconds(a.usertime) - timeSeconds(b.usertime));
    leaderBoardData.innerHTML = "";
    for (let i = 0; i < leaderboard.length; i++) {
        const leaderboardItem = document.createElement("tr");
        leaderboardItem.innerHTML = `
            <td>${leaderboard[i].username}</td>
            <td>${leaderboard[i].usertime}</td>
            <td>${leaderboard[i].difficulty}</td>
        `;
        leaderBoardData.appendChild(leaderboardItem);
    }
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard)); //Browsers storage space
}