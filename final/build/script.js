function toggleStar(button) {
    let file = button.parentElement;
    let isStarred = button.classList.contains("active");

 if (button.classList.contains("active")){
 button.classList.remove("active");
        file.classList.remove("starred");
        button.innerHTML = "☆";

 }

 else{
    button.classList.add("active");
    file.classList.add("starred");
    button.innerHTML ="★"
 }
button.classList.remove("pop");
 file.classList.remove("flash");

 /*For console to check that it's clicked, 
 Void: tells javascript to evaluate something but dont change the numbers */
    void file.offsetWidth;

    button.classList.add("pop");
    file.classList.add("flash");
}
function openShare(button) {

    let file = button.closest(".file");
    let fileName = file.querySelector(".file-info span").textContent;

    document.getElementById("shareFileName").textContent = fileName;

    document.getElementById("shareLink").value =
        "https://drive.google.com/" + encodeURIComponent(fileName);

    document.getElementById("copyMessage").textContent = "";

    document.getElementById("sharePopup").classList.add("show");
}


// Close the share popup
function closeShare() {

    document.getElementById("sharePopup").classList.remove("show");

}


// Copy the link
function copyLink() {
    let link = document.getElementById("shareLink");
    let message = document.getElementById("copyMessage");

    navigator.clipboard.writeText(link.value)
        .then(function() {
            message.textContent = "✓ Link copied!";
            message.classList.add("show");
        })
        .catch(function() {
            message.textContent = "Could not copy link.";
            message.classList.add("show");
        });
}
function copyQuickLink() {
    let link = document.getElementById("quickLink");
    let message = document.getElementById("quickCopyMessage");

    link.select();
    link.setSelectionRange(0, 99999);

    document.execCommand("copy");

    message.textContent = "✓ Link copied!";
    message.classList.add("show");
}