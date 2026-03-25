const btnTop = document.getElementById("btnSubir");
if (btnTop) {
}
btnTop.addEventListener("click", () => {
window.scrollTo({ top: 0, behavior: "smooth" });
});