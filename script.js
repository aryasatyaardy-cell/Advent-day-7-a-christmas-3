
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "christmass3.firebaseapp.com",
    databaseURL: "https://christmass3-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "christmass3",
    storageBucket: "christmass3.firebasestorage.app",
    messagingSenderId: "855875534042",
    appId: "1:855875534042:web:4073695312983b14ebf9e3",
    measurementId: "G-KM67YJESJS"
};

firebase.initializeApp(firebaseConfig);

const notebook = firebase.database().ref("gifts");

// Elements
const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");

const hangButton = document.getElementById("HangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

// Variables
let giftCount = 0;
let placing = false;
let tapX = 0;
let tapY = 0;


// Display gifts
function showGift(gift) {
    const image = document.createElement("img");

    image.src = gift.picture;
    image.className = "gift";

    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function (event) {
        event.stopPropagation();

        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;

        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount++;
    count.textContent = giftCount + " gifts!";
}


// Load gifts from Firebase
notebook.on("child_added", function (snapshot) {
    const gift = snapshot.val();

    if (gift) {
        showGift(gift);
    }
}, function (error) {
    console.error("Firebase read error:", error);
});


// Start placing a gift
hangButton.addEventListener("click", function () {
    placing = true;

    tree.classList.add("placing");

    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});


// Stop placing
function stopPlacing() {
    placing = false;

    tree.classList.remove("placing");

    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);


// Select gift position
tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();

    tapX = ((event.clientX - box.left) / box.width) * 100;
    tapY = ((event.clientY - box.top) / box.height) * 100;

    stopPlacing();

    writeBox.showModal();
});


// Submit message
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedGift = form.querySelector(
        'input[name="gift"]:checked'
    );

    if (!selectedGift) return;

    const gift = {
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: selectedGift.value,
        x: tapX,
        y: tapY
    };

    // Close the form immediately
    writeBox.close();

    // Save to Firebase
    notebook.push(gift, function (error) {
        if (error) {
            console.error("Firebase write error:", error);
            alert("Failed to send message.");
            return;
        }

        nameInput.value = "";
        messageInput.value = "";
    });
});


// Cancel writing
formCancel.addEventListener("click", function (event) {
    event.preventDefault();
    writeBox.close();
});


// Close message
closeButton.addEventListener("click", function () {
    readBox.close();
});


// Reset form when closed
writeBox.addEventListener("close", function () {
    form.reset();
});
