import React, { useContext, } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BooksContext } from '../Context/BookContext';

const BookDetails = () => {

  const { id } = useParams()
  const expectedData = useLoaderData()
  const book = expectedData.find(bId => id == bId.bookId)
  const { author, image, bookName, rating, category, tags, review, totalPages, yearOfPublishing, publisher } = book;
 
  const {handelReadList, handelWishList, readList, setReadList} = useContext(BooksContext)
  return (

    <div className='flex flex-col md:flex-row p-5 justify-between gap-10 container mx-auto my-10 '>
      <div className=''>
        <img
          className='h-150 rounded-2xl bg-base-300 p-10'
          src={image} alt="" />
      </div>

      <div className='flex-1'>

        <div>
          <h1 className='text-3xl font-bold '>{bookName}</h1>
          <p className='font-semibold text-xl'>By : {author}</p>
        </div>

        <div className='divider'></div>

        <p className='text-xl font-semibold'>{category}</p>

        <div className='divider'></div>

        <p><span className='font-bold'>Review :</span><span>{review}</span></p>

        <div className='flex mt-3 gap-4'>
          <p className='font-bold'>Tag</p>
          {
            tags.map(tag => <div key={tag} className='badge badge-success badge-soft font-semibold '>{tag}</div>)
          }
        </div>

        <div className='divider'></div>

        <div className=' flex gap-10'>

          <div className='space-y-2'>
            <p>Number Of Pages:</p>
            <p>Publisher:</p>
            <p>Year of Publishing:</p>
            <p>Rating:</p>
          </div>

          <div className='space-y-2'>
            <p className='font-bold'>{totalPages}</p>
            <p className='font-bold'>{publisher}</p>
            <p className='font-bold'>{yearOfPublishing}</p>
            <p className='font-bold'>{rating}</p>
          </div>
        </div>

        <div className='mt-3 flex gap-4'>
          <button onClick={() => handelReadList(book)} className='btn btn-outline btn-error'>Mark As Read</button>
          <button onClick={() => handelWishList(book)} className='btn btn-accent'>Add To Wishlist</button>
        </div>

      </div>
    </div>
  );
};

export default BookDetails;