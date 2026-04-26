import { useEffect, useState } from "react";

export default function Catalogue() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/books")
      .then(res => res.json())
      .then(setBooks);
  }, []);

  return (
    <div className="table-container">
      <h2 className="title">📚 Book Catalogue</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Price (₹)</th>
          </tr>
        </thead>

        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}