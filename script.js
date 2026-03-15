const slider = document.getElementById("sliderTrack");

function autoScroll(){

slider.scrollLeft += 1;

if(slider.scrollLeft >= slider.scrollWidth - slider.clientWidth){
slider.scrollLeft = 0;
}

}

setInterval(autoScroll,20);