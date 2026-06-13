
let sld1 = document.getElementsByClassName("s1");
let sld2 = document.getElementsByClassName("s2");
let sld3 = document.getElementsByClassName("s3");
let sld4 = document.getElementsByClassName("s4");

let sld5 = document.getElementsByClassName("s5");
let sld6 = document.getElementsByClassName("s6");
let sld7 = document.getElementsByClassName("s7");
let sld8 = document.getElementsByClassName("s8");

let sld9 = document.getElementsByClassName("s9");
let sld10 = document.getElementsByClassName("s10");
let sld11 = document.getElementsByClassName("s11");
let sld12 = document.getElementsByClassName("s12");

let sld13 = document.getElementsByClassName("s13");
let sld14 = document.getElementsByClassName("s14");
let sld15 = document.getElementsByClassName("s15");
let sld16 = document.getElementsByClassName("s16");

let sld17 = document.getElementsByClassName("s17");
let sld18 = document.getElementsByClassName("s18");
let sld19 = document.getElementsByClassName("s19");
let sld20 = document.getElementsByClassName("s20");
function slider(slides) {
    let slideIndex = 0;   
    function showSlides() {
  
    for(let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;

    if(slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";
    }

    showSlides();
    setInterval(showSlides, 3000);
}
slider(sld1);
slider(sld2);
slider(sld3);
slider(sld4);

slider(sld5);
slider(sld6);
slider(sld7);
slider(sld8);


slider(sld9);
slider(sld10);
slider(sld11);
slider(sld12);


slider(sld13);
slider(sld14);
slider(sld15);
slider(sld16);


slider(sld17);
slider(sld18);
slider(sld19);
slider(sld20);
