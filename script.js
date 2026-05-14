let currentPlayer = "X";

let cells = document.querySelectorAll(".cell")
let status = document.getElementById("status")

let board =["","","","","","","","",""];


//click event
cells.forEach((cell,index)=>{
	cell.addEventListener("click",()=>{
		handleClick(cell,index);
	});
});

function handleClick(cell,index){

	//stop if already filled
	if(board[index] != '') return;

	//store move
	board[index] = currentPlayer;
	cell.innerText = currentPlayer;

	//check win
	if(checkWin()){
		status.innerText = currentPlayer + " Wins!";
		return;
	}

	//check draw
	if(!board.includes("")){
		status.innerText = "Draw!";
		return;
	}

	//switch player
	currentPlayer =currentPlayer==="X" ? "O" : "X";
	status.innerText = currentPlayer + " Turn";

}

function checkWin(){
	let winPatterns = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    return winPatterns.some(pattern=>{
    	return pattern.every(i => board[i] === currentPlayer);
    });


}

function resetGame(){
	 board = ["","","","","","","","",""];
	 cells.forEach(cell => cell.innerText = "");
	 currentPlayer ="X";
	 status.innerText="player X Turn";
}