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

const database = firebase.database();
const giftsRef = database.ref("gifts");



// treee


