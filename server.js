
const express = require('express');

const app = express();
const PORT = 5000;

// Middleware to read JSON request bodies
app.use(express.json());

// In-memory array of books
let books = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin",
        year: 2008,
        available: true
    },
    {
        id: 2,
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        year: 1999,
        available: true
    }
];

// Generate the next ID
let nextId = 3;

// 1. GET /books - Return all books
app.get('/books', (req, res) => {
    res.json(books);
});

// 2. GET /books/:id - Return one book
app.get('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json(book);
});

// 3. POST /books - Add a new book
app.post('/books', (req, res) => {
    const { title, author, year } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    const newBook = {
        id: nextId++,
        title: title,
        author: author,
        year: year,
        available: true
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

// 4. DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    const deletedBook = books.splice(index, 1);

    res.json({
        message: "Book deleted successfully",
        book: deletedBook[0]
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
