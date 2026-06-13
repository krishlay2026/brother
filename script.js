const modal = document.getElementById("bookingModal");
const closeBtn = document.querySelector(".close");
const seatContainer = document.getElementById("seatContainer");

const seatCount = document.getElementById("seatCount");
const totalPrice = document.getElementById("totalPrice");

const movieTitle = document.getElementById("movieTitle");

let selectedSeats = [];
const seatPriceValue = 250;

for(let i=1;i<=48;i++){

    const seat=document.createElement("div");

    seat.classList.add("seat");
    seat.dataset.seat=i;

    seat.addEventListener("click",()=>{

        seat.classList.toggle("selected");

        updateSelection();

    });

    seatContainer.appendChild(seat);
}

function updateSelection(){

    selectedSeats =
    document.querySelectorAll(".seat.selected");

    seatCount.textContent =
    selectedSeats.length;

    totalPrice.textContent =
    selectedSeats.length * seatPriceValue;
}

document
.querySelectorAll(".book-btn")
.forEach(button=>{

button.addEventListener("click",()=>{

const movie =
button.parentElement
.querySelector("h3")
.textContent;

movieTitle.textContent = movie;

modal.style.display = "flex";

});

});

closeBtn.addEventListener("click",()=>{

modal.style.display = "none";

});

window.addEventListener("click",(e)=>{

if(e.target===modal){

modal.style.display="none";

}

});

document
.getElementById("confirmBooking")
.addEventListener("click",()=>{

if(selectedSeats.length===0){

alert("Please select seats.");

return;

}

const booking = {

movie:movieTitle.textContent,

seats:selectedSeats.length,

amount:selectedSeats.length*
seatPriceValue,

time:new Date()
.toLocaleString()

};

localStorage.setItem(
"lastBooking",
JSON.stringify(booking)
);

alert(
`Booking Confirmed!

Movie: ${booking.movie}
Seats: ${booking.seats}
Amount: ₹${booking.amount}`
);

modal.style.display="none";

});

document
.getElementById("searchInput")
.addEventListener("keyup",function(){

let value =
this.value.toLowerCase();

document
.querySelectorAll(".movie-card")
.forEach(card=>{

let title =
card.querySelector("h3")
.textContent.toLowerCase();

card.style.display =
title.includes(value)
? "block"
: "none";

});

});

document
.getElementById("exploreBtn")
.addEventListener("click",()=>{

document
.getElementById("movies")
.scrollIntoView({
behavior:"smooth"
});

});