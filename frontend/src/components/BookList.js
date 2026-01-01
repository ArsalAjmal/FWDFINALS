import React from 'react';

const BookList = ({ books, onBookDeleted }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        const response = await fetch(`http://localhost:5001/api/books/${id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          onBookDeleted(id); 
          alert('Book deleted successfully!');
        } else {
          alert('Failed to delete book');
        }
      } catch (error) {
        console.error('Error deleting book:', error);
        alert('Error deleting book');
      }
    }
  };

  return (
    <div className="card shadow-lg" style={{borderColor: '#9370DB'}}>
      <div className="card-header text-center" style={{backgroundColor: '#9370DB', color: 'white'}}>
        <h2 className="mb-0">Library Collection ({books.length} {books.length === 1 ? 'Book' : 'Books'})</h2>
      </div>
      <div className="card-body">
        {books.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted">No books available yet.</p>
            <p className="text-muted">Add your first book to get started!</p>
          </div>
        ) : (
          <>
            <div className="table-responsive d-none d-md-block">
              <table className="table table-hover">
                <thead style={{backgroundColor: '#9370DB', color: 'white'}}>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>ISBN</th>
                    <th>Year</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book._id}>
                      <td className="fw-bold">{book.title}</td>
                      <td>{book.author}</td>
                      <td><code>{book.isbn}</code></td>
                      <td>{book.year}</td>
                      <td className="text-center">
                        <button
                          onClick={() => handleDelete(book._id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-md-none">
              {books.map((book) => (
                <div key={book._id} className="card mb-3" style={{borderColor: '#E6E6FA'}}>
                  <div className="card-body">
                    <h5 className="card-title" style={{color: '#9370DB'}}>{book.title}</h5>
                    <p className="card-text mb-1"><strong>Author:</strong> {book.author}</p>
                    <p className="card-text mb-1"><strong>ISBN:</strong> <code>{book.isbn}</code></p>
                    <p className="card-text mb-3"><strong>Year:</strong> {book.year}</p>
                    <button
                      onClick={() => handleDelete(book._id)}
                      className="btn btn-danger btn-sm w-100"
                    >
                      Delete Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BookList;
