const firebaseConfig = {
    apiKey: "AIzaSyD-anyf2fAiSgq6qlzkCyDFYYcZDhTa0Lo",
    authDomain: "adventday7-33c37.firebaseapp.com",
    databaseURL: "https://adventday7-33c37-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "adventday7-33c37",
    storageBucket: "adventday7-33c37.firebasestorage.app",
    messagingSenderId: "88525744187",
    appId: "1:88525744187:web:3f56c8bd6ca53c99d0941e"
};

firebase.initializeApp(firebaseConfig);

const giftsRef = firebase.database().ref("gifts");


// tree

const tree = document.getElementById("Tree");
const count = document.getElementById("Counter");
const hint = document.getElementById("Hint");
const hangButton = document.getElementById("HangButton");
const cancelButton = document.getElementById("CancelButton");

const writeBox = document.getElementById("WriteBox");
const form = document.getElementById("Form");
const nameInput = document.getElementById("NameInput");
const messageInput = document.getElementById("MessageInput");
const formCancel = document.getElementById("FormCancel");

const readBox = document.getElementById("ReadBox");
const readGift = document.getElementById("ReadGift");
const readMessage = document.getElementById("ReadMessage");
const readName = document.getElementById("ReadName");
const closeButton = document.getElementById("CloseButton");


// variables

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;


// show gift

function showGift(gift) {
    const image = document.createElement("img");

    image.src = "Assets/" + gift.picture.replace(".png", ".svg");
    image.className = "Gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function (event) {
        event.stopPropagation();

        readGift.src = "Assets/" + gift.picture.replace(".png", ".svg");
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;

        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = giftCount + " message" + (giftCount === 1 ? " dropped" : "s dropped");
}


// make the tree live

giftsRef.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});


// leave me a message

hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;

    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;

    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);


// pressing tree

tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();

    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    tapX = Math.max(0, Math.min(100, tapX));
    tapY = Math.max(0, Math.min(100, tapY));

    stopPlacing();
    writeBox.showModal();
});


// send the form

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedGift = form.querySelector("input[name='Gift']:checked");

    if (!selectedGift) return;

    const picture = selectedGift.value;

    giftsRef.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    }).then(function () {
        nameInput.value = "";
        messageInput.value = "";
        writeBox.close();
    }).catch(function (error) {
        console.error(error);
        alert("Could not send your message.");
    });
});


// close pop up

formCancel.addEventListener("click", function () {
    writeBox.close();
});

closeButton.addEventListener("click", function () {
    readBox.close();
});


// initial state

hint.hidden = true;
cancelButton.hidden = true;