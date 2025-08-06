const express = require("express");
const app = express();

let books = [
  {
    id: "b1",
    title: "Book One",
    description: "Description of book one",
    authorId: "a1",
  },
  {
    id: "b2",
    title: "Book Two",
    description: "Description of book two",
    authorId: "a2",
  },
];

let reviews = [
  { id: "r1", text: "Amazing book!", bookId: "b1" },
  { id: "r2", text: "Decent read.", bookId: "b2" },
];

let authors = [
  { id: "a1", name: "Author One", bio: "Bio of Author One" },
  { id: "a2", name: "Author Two", bio: "Bio of Author Two" },
];

// Your routing and controller code goes here
app.get("/books", (req, res) => {
  res.send(books);
});
app.get("/reviews", (req, res) => {
  res.send(reviews);
});
app.get("/authors", (req, res) => {
  res.send(authors);
});

app.get("/books/:id", (req, res) => {
  // retrieve the post id from the url params
  const book_id = req.params.id;
  // find the book based on the id
  const selected = books.find((p) => p.id === book_id);
  res.send(selected);
});

app.get("/reviews/:id", (req, res) => {
  // retrieve the post id from the url params
  const review_id = req.params.id;
  // find the review based on the id
  const selected = reviews.find((r) => r.id === review_id);
  res.send(selected);
});

app.get("/authors/:id", (req, res) => {
  // retrieve the post id from the url params
  const author_id = req.params.id;
  // find the author based on the id
  const selected = authors.find((p) => p.id === author_id);
  res.send(selected);
});

app.listen(1235, () => {
  console.log("Bookstore app is running on port http://localhost:1235");
});
