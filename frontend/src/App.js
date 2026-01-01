import React, { useState, useEffect } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

function App() {

  const [books, setBooks] = useState([]);


  useEffect(() => {
    fetchBooks(); 
  }, []); 

   const fetchBooks = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/books');
      const data = await response.json();
      setBooks(data); 
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const handleBookAdded = (newBook) => {
    setBooks([newBook, ...books]);
  };

  const handleBookDeleted = (id) => {
    setBooks(books.filter(book => book._id !== id)); 
  };

  return (
    <div className="container-fluid" style={{minHeight: '100vh', background: 'linear-gradient(135deg, #e6e6fa 0%, #ffffff 100%)'}}>
      <div className="container py-5">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold" style={{color: '#9370DB'}}>
            Smart Library System
          </h1>
          <p className="lead text-muted">Manage your book collection with ease</p>
        </div>

        <div className="row g-4">
          <div className="col-lg-4">
            <BookForm onBookAdded={handleBookAdded} />
          </div>

          <div className="col-lg-8">
            <BookList books={books} onBookDeleted={handleBookDeleted} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
