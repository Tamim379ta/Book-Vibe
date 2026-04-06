import React, { useContext } from 'react';
import { BooksContext } from '../Context/BookContext';
import { GoPeople } from 'react-icons/go';
import { RiPagesLine } from 'react-icons/ri';
import { Link } from 'react-router';

const ReadList = () => {

  const { readList } = useContext(BooksContext)
  return (
    <div>

      <div className='space-y-5 p-5'>
        {
          readList.map(book => {
            return (
              <div>
                <div className='flex flex-col md:flex-row gap-10 border p-5 rounded-2xl border-gray-300' >

                  <div className=''>
                    <img
                      className='h-60 p-6 bg-base-300 rounded-2xl'
                      src={book.image} alt="" />
                  </div>

                  <div className='space-y-2'>
                    <h1 className='text-2xl font-bold'>{book.bookName}</h1>
                    <p className='text-xl'>By : {book.author}</p>

                    <div className='flex mt-3 gap-4'>
                      <p className='font-bold'>Tag</p>
                      {
                        book.tags.map(tag => <div key={tag} className='badge badge-success badge-soft font-semibold '>#{tag}</div>)
                      }
                    </div>

                    <div className='flex items-center text-gray-400 gap-5'>
                      <div className='flex items-center  gap-2'>
                        <GoPeople />
                        <p>Publisher : {book.publisher}</p>
                      </div>
                      <div className='flex items-center gap-2'>
                        <RiPagesLine />
                        <p>page {book.totalPages}</p>
                      </div>
                    </div>

                    <div className='divider w-full'></div>

                    <div className='flex items-center gap-4'>
                      <div className='badge badge-primary font-semibold badge-soft'><span>Category: {book.category}</span></div>
                      <div className='badge badge-warning font-semibold badge-soft'><span>Rating: {book.rating}</span></div>
                      <Link to= {`/bookDetails/${book.bookId}`} className='btn btn-accent rounded-3xl'>View Details</Link>
                    </div>

                  </div>
                </div>
              </div>
            )
          })
        }

      </div>

    </div>
  );
};

export default ReadList;