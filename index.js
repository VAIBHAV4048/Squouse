let abc=document.querySelector("#abc");
/* abc.addEventListener("mouseover", function () {
    abc.style.backgroundColor="red";
});
abc.addEventListener("mouseout", function () {
    abc.style.backgroundColor="aqua";
}); */
window.addEventListener("mousemove", function (event) {
    abc.style.top = event.clientY + "px";
    abc.style.left = event.clientX + "px";
})