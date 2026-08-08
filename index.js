const modalSec = document.getElementById("modal");
const modalCloseBtn = document.querySelector(".modal-close-btn");
const declineBtn = document.getElementById("decline-btn");
const modalChoiceBtn = document.getElementById("modal-choice-btns");
const modalForm = document.getElementById("modal-form");

setTimeout(function() {
    modalSec.style.display = "inline";
}, 1500)

modalCloseBtn.addEventListener("click", function() {
    modalSec.style.display = "none";
})

declineBtn.addEventListener('mouseenter', function(){
    modalChoiceBtn.classList.toggle('modal-choice-reverse-btns');
})

modalForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const modalFormData = new FormData(modalForm);
    const fullName = modalFormData.get("fullName");

    modalForm.innerHTML = `
    <div class="modal-inner-loading">
        <img class="loading" src="images/loading.svg">
        <p id="upload-text">Uploading your data to the dark web...</p>
    </div>
    `
    setTimeout(function() {
        document.getElementById("upload-text").textContent = "Making the sale..."
    }, 1500)

    setTimeout(function() {
        document.getElementById("modal-content").innerHTML = `
        <h2>Thnaks <span class="modal-display-name">${fullName}</span>, you sucker!</h2>
        <p>We just sold the rights to your eternal soul.</p>
        <div>
            <img class="modal-pirate-gif" src="images/pirate.gif">
        </div>
        `
        modalCloseBtn.disabled = false
    }, 3000)

});