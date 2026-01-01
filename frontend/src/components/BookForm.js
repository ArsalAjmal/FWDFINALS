import React, { useState } from 'react';

const BookForm = ({ onBookAdded }) => {
 
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    year: ''
  });

  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value 
    });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    
    try {
      const response = await fetch('http://localhost:5001/api/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          year: parseInt(formData.year) 
        })
      });

      if (response.ok) {
        const newBook = await response.json();
        onBookAdded(newBook); 
        setFormData({ title: '', author: '', isbn: '', year: '' });
        alert('Book added successfully!');
      } else {
        alert('Failed to add book');
      }
    } catch (error) {
      console.error('Error adding book:', error);
      alert('Error adding book');
    }
  };

  return (
    <div className="card shadow-lg mb-4" style={{borderColor: '#9370DB'}}>
      <div className="card-header text-center" style={{backgroundColor: '#9370DB', color: 'white'}}>
        <h2 className="mb-0">Add New Book</h2>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold" style={{color: '#9370DB'}}>Book Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter book title"
              value={formData.title}
              onChange={handleChange}
              required
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold" style={{color: '#9370DB'}}>Author Name</label>
            <input
              type="text"
              name="author"
              placeholder="Enter author name"
              value={formData.author}
              onChange={handleChange}
              required
              className="form-control"
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold" style={{color: '#9370DB'}}>ISBN</label>
              <input
                type="text"
                name="isbn"
                placeholder="Enter ISBN"
                value={formData.isbn}
                onChange={handleChange}
                required
                className="form-control"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold" style={{color: '#9370DB'}}>Publish Year</label>
              <input
                type="number"
                name="year"
                placeholder="Enter year"
                value={formData.year}
                onChange={handleChange}
                required
                className="form-control"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100" style={{backgroundColor: '#9370DB', borderColor: '#9370DB'}}>
            Add Book to Library
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookForm;

