
home_score= document.querySelector("#inner-box-home")

guess_score= document.querySelector("#inner-box-guest")

var home_counter = 0
function home_clicked_one(){
    home_score.textContent = home_counter+1;
    home_counter= home_counter+1

}
function home_clicked_two(){
    home_score.textContent = home_counter+2;
    home_counter= home_counter+2

}
function home_clicked_three(){
    home_score.textContent = home_counter+3;
    home_counter= home_counter+3;

}


var guest_counter = 0
function guest_clicked_one(){
    guess_score.textContent = guest_counter+1;
    guest_counter= guest_counter+1

}

function guest_clicked_two(){
    guess_score.textContent = guest_counter+2;
    guest_counter= guest_counter+2

}

function guest_clicked_three(){
    guess_score.textContent = guest_counter+3;
    guest_counter= guest_counter+3;

}