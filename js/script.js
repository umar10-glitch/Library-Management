// ================= DEMO DATA =================
function seedData(){
    if(!localStorage.getItem("books")){
        const demoBooks = [
            { id: 1, name: "Atomic Habits", author: "James Clear", available: true },
            { id: 2, name: "Rich Dad Poor Dad", author: "Robert Kiyosaki", available: true },
            { id: 3, name: "The Alchemist", author: "Paulo Coelho", available: true },
            { id: 4, name: "Deep Work", author: "Cal Newport", available: true }
        ];
        localStorage.setItem("books", JSON.stringify(demoBooks));
    }

    if(!localStorage.getItem("issued")){
        localStorage.setItem("issued", JSON.stringify([]));
    }
}

// ================= LOGIN =================
function login(){

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if(user === "admin" && pass === "123"){
        window.location.href = "dashboard.html";
    } else{
        alert("Invalid login");
    }
}


// ================= BOOKS =================
function getBooks(){
    return JSON.parse(localStorage.getItem("books")) || [];
}

function saveBooks(books){
    localStorage.setItem("books", JSON.stringify(books));
}

function addBook(){
    const name = document.getElementById("bookName").value;
    const author = document.getElementById("author").value;

    if(!name || !author){
        alert("Enter details");
        return;
    }

    let books = getBooks();
    books.push({
        id: Date.now(),
        name,
        author,
        available: true
    });

    saveBooks(books);

    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";

    displayBooks();
    populateBookDropdown();
}

function displayBooks(){
    const list = document.getElementById("bookList");
    if(!list) return;

    let books = getBooks();
    list.innerHTML = "";

    if(books.length === 0){
        list.innerHTML = "<p>No books in library.</p>";
        return;
    }

    books.forEach(book => {
        list.innerHTML += `
            <li>
                <b>${book.name}</b> - ${book.author}
                <span style="margin-left:10px; color:${book.available ? 'lightgreen' : 'rgb(255, 127, 127)'}">
                    ${book.available ? 'Available' : 'Issued'}
                </span>
                <button onclick="deleteBook(${book.id})" style="margin-left:10px;background:#e74c3c;">Delete</button>
            </li>
        `;
    });
}

function deleteBook(id){
    let books = getBooks().filter(b => b.id !== id);
    saveBooks(books);
    displayBooks();
    populateBookDropdown();
}

function searchBook(){
    const search = document.getElementById("search").value.toLowerCase();
    const list = document.getElementById("bookList");

    let books = getBooks();
    list.innerHTML = "";

    books
        .filter(book => book.name.toLowerCase().includes(search))
        .forEach(book => {
            list.innerHTML += `
            <li>
                <b>${book.name}</b> - ${book.author}
                <span style="margin-left:10px; color:${book.available ? 'green' : 'red'}">
                    ${book.available ? 'Available' : 'Issued'}
                </span>
            </li>`;
        });
}

// ================= ISSUE =================
function getIssued(){
    return JSON.parse(localStorage.getItem("issued")) || [];
}

function saveIssued(data){
    localStorage.setItem("issued", JSON.stringify(data));
}

function populateBookDropdown(){
    const select = document.getElementById("bookSelect");
    if(!select) return;

    let books = getBooks();
    select.innerHTML = "";

    books
        .filter(b => b.available)
        .forEach(book => {
            select.innerHTML += `<option value="${book.id}">${book.name}</option>`;
        });

    if(select.innerHTML === ""){
        select.innerHTML = "<option>No books available</option>";
    }
}

function issueBook(){
    const student = document.getElementById("student").value;
    const bookId = Number(document.getElementById("bookSelect").value);

    if(!student){
        alert("Enter student name");
        return;
    }

    let books = getBooks();
    const book = books.find(b => b.id === bookId);
    if(!book) return;

    book.available = false;
    saveBooks(books);

    let issued = getIssued();
    issued.push({
        id: Date.now(),
        student,
        bookId,
        bookName: book.name
    });

    saveIssued(issued);

    document.getElementById("student").value = "";

    displayIssuedBooks();
    populateBookDropdown();
    displayBooks();
}

function displayIssuedBooks(){
    const list = document.getElementById("issuedList");
    if(!list) return;

    let issued = getIssued();
    list.innerHTML = "";

    if(issued.length === 0){
        list.innerHTML = "<p>No books issued.</p>";
        return;
    }

    issued.forEach(item => {
        list.innerHTML += `
            <li>
                ${item.student} → ${item.bookName}
                <button onclick="returnBook(${item.id}, ${item.bookId})" style="margin-left:10px;background:hsl(120, 73%, 75%);">
                    Return
                </button>
            </li>
        `;
    });
}

function returnBook(issueId, bookId){
    let issued = getIssued().filter(i => i.id !== issueId);
    saveIssued(issued);

    let books = getBooks();
    const book = books.find(b => b.id === bookId);
    if(book) book.available = true;

    saveBooks(books);

    displayIssuedBooks();
    populateBookDropdown();
    displayBooks();
}


// ================= DASHBOARD =================
function loadStats(){
    const total = document.getElementById("totalBooks");
    if(!total) return;

    let books = getBooks();
    document.getElementById("totalBooks").innerText = books.length;
    document.getElementById("availableBooks").innerText = books.filter(b => b.available).length;
    document.getElementById("issuedBooks").innerText = books.filter(b => !b.available).length;
}

