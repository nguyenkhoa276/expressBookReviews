const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Task 6: Đăng ký user mới
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    const doesExist = users.some((user) => user.username === username);
    if (!doesExist) {
      users.push({ username: username, password: password });
      return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({ message: "Unable to register user." });
});

// Task 1 & Task 10: Lấy danh sách tất cả sách (async/await)
public_users.get('/', async function (req, res) {
  try {
    const getAllBooks = () => new Promise((resolve) => resolve(books));
    const bookList = await getAllBooks();
    return res.status(200).send(JSON.stringify(bookList, null, 4));
  } catch (error) {
    return res.status(500).json({ message: "Error retrieving book list" });
  }
});

// Task 2 & Task 11: Lấy chi tiết sách theo ISBN (Promise callback)
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  new Promise((resolve, reject) => {
    if (books[isbn]) {
      resolve(books[isbn]);
    } else {
      reject("Book not found");
    }
  })
    .then((book) => res.status(200).send(JSON.stringify(book, null, 4)))
    .catch((err) => res.status(404).json({ message: err }));
});

// Task 3 & Task 12: Lấy sách theo Author (async/await)
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const getBooksByAuthor = () =>
      new Promise((resolve, reject) => {
        const matchingBooks = Object.values(books).filter(
          (book) => book.author === author
        );
        if (matchingBooks.length > 0) {
          resolve(matchingBooks);
        } else {
          reject("No books found for this author");
        }
      });

    const filteredBooks = await getBooksByAuthor();
    return res.status(200).send(JSON.stringify(filteredBooks, null, 4));
  } catch (err) {
    return res.status(404).json({ message: err });
  }
});

// Task 4 & Task 13: Lấy sách theo Title (async/await)
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  try {
    const getBooksByTitle = () =>
      new Promise((resolve, reject) => {
        const matchingBooks = Object.values(books).filter(
          (book) => book.title === title
        );
        if (matchingBooks.length > 0) {
          resolve(matchingBooks);
        } else {
          reject("No books found with this title");
        }
      });

    const filteredBooks = await getBooksByTitle();
    return res.status(200).send(JSON.stringify(filteredBooks, null, 4));
  } catch (err) {
    return res.status(404).json({ message: err });
  }
});

// Các hàm client sử dụng Axios với async/await & Promise callbacks cho Tasks 10-13
const getBooksWithAxios = async () => {
  const response = await axios.get('http://localhost:5000/');
  return response.data;
};

const getBookByISBNWithAxios = (isbn) => {
  return axios.get(`http://localhost:5000/isbn/${isbn}`)
    .then((response) => response.data);
};

const getBooksByAuthorWithAxios = async (author) => {
  const response = await axios.get(`http://localhost:5000/author/${encodeURIComponent(author)}`);
  return response.data;
};

const getBooksByTitleWithAxios = async (title) => {
  const response = await axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`);
  return response.data;
};

// Task 5: Lấy đánh giá (reviews) của sách theo ISBN
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).send(JSON.stringify(books[isbn].reviews, null, 4));
  }
  return res.status(404).json({ message: "Book not found" });
});

module.exports.general = public_users;