import React from 'react';
import { CiStar } from 'react-icons/ci';
import { Link } from 'react-router';

const Book = ({ book }) => {
  return (
    <Link to= {`/bookDetails/${book.bookId}`}>
      <div className='border rounded-2xl p-5'>

        <div className=' flex justify-center bg-base-300 p-5 rounded-2xl items-center'>
          <img
            className='h-50 '
            src={book.image} alt="" />
        </div>

        <div>
          <div className='my-2'>
            {
              book.tags.map(tag =>  <div key={tag} className='badge badge-success badge-soft font-semibold mr-5'>{tag}</div>)
            }
          </div>

          <div>
            <h1 className='text-2xl font-bold mb-2'>{book.bookName}</h1>
            <p>By : {book.author}</p>
          </div>

          <div className='divider' ></div>

          <div className='flex justify-between text-xl font-semibold'>
            <h1>{book.category}</h1>
            <div className='flex items-center '>{book.rating}
              <CiStar />
            </div>
          </div>

        </div>
      </div>
    </Link>
  );
};

export default Book;