const API_URL = "http://localhost:8080/book";
let isEditMode = false;
let editBookId = null;

document.addEventListener("DOMContentLoaded", loadBooks);

// Load all books
async function loadBooks() {
    try {
        const response = await fetch(API_URL);
        const books = await response.json();
        displayBooks(books);
    } catch (error) {
        console.error("Error fetching books:", error);
    }
}

// Display books in table
function displayBooks(books) {
    const tbody = document.getElementById("bookTableBody");
    tbody.innerHTML = "";

    books.forEach(book => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${book.id}</td>
            <td>${book.name}</td>
            <td>${book.author}</td>
            <td>
                <button class="edit-btn" data-id="${book.id}" data-name="${book.name}" data-author="${book.author}">Edit</button>
                <button class="delete-btn" data-id="${book.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });

    // Attach event listeners
    document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            editBook(btn.dataset.id, btn.dataset.name, btn.dataset.author);
        });
    });

    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            deleteBook(btn.dataset.id);
        });
    });
}

// Add or Update book
document.getElementById("addBtn").addEventListener("click", () => {
    if (isEditMode) updateBook();
    else addBook();
});

document.getElementById("clearBtn").addEventListener("click", clearFields);

// POST – Add Book
async function addBook() {
    const id = document.getElementById("bookId").value;
    const name = document.getElementById("bookName").value;
    const author = document.getElementById("bookAuthor").value;

    if (!id || !name || !author) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, name, author })
        });

        if (response.ok) {
            alert("Book added successfully");
            clearFields();
            loadBooks();
        } else {
            alert("Failed to add book");
        }
    } catch (error) {
        console.error("Error adding book:", error);
    }
}

// PUT – Update Book
async function updateBook() {
    const id = document.getElementById("bookId").value;
    const name = document.getElementById("bookName").value;
    const author = document.getElementById("bookAuthor").value;

    if (!id || !name || !author) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${editBookId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, name, author })
        });

        if (response.ok) {
            alert("Book updated successfully");
            isEditMode = false;
            editBookId = null;
            document.getElementById("addBtn").innerText = "Add Book";
            clearFields();
            loadBooks();
        } else {
            alert("Failed to update book");
        }
    } catch (error) {
        console.error("Error updating book:", error);
    }
}

// DELETE – Remove Book
async function deleteBook(id) {
    if (!confirm("Are you sure you want to delete this book?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (response.ok) {
            alert("Book deleted successfully");
            loadBooks();
        } else {
            alert("Failed to delete book");
        }
    } catch (error) {
        console.error("Error deleting book:", error);
    }
}

// Edit book – fill form
function editBook(id, name, author) {
    document.getElementById("bookId").value = id;
    document.getElementById("bookName").value = name;
    document.getElementById("bookAuthor").value = author;

    document.getElementById("addBtn").innerText = "Update Book";
    isEditMode = true;
    editBookId = id;
}

// Clear form
function clearFields() {
    document.getElementById("bookId").value = "";
    document.getElementById("bookName").value = "";
    document.getElementById("bookAuthor").value = "";
    document.getElementById("addBtn").innerText = "Add Book";
    isEditMode = false;
    editBookId = null;
}
