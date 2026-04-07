import React, { use } from 'react';
import Img from '../../src/assets/pngwing 1.png'

import Book from './Book';

const bookPromise = fetch('/data.json').then(res => res.json())


  const Hero = () => {

     const books = use(bookPromise);
    return (
      <div className='container mx-auto'>

        <div className="hero bg-base-300 min-h-[70vh]  my-15 rounded-2xl ">
          <div className="hero-content justify-between flex-col lg:flex-row-reverse">
            <img
              src={Img}
            />
            <div>
              <h1 className="text-2xl md:text-5xl font-bold">Books to freshen up <br /> your bookshelf</h1>
              <button className="btn btn-success mt-4">View The List</button>
            </div>
          </div>
        </div>

        <div className=' mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>

          {
            books.map(book => <Book key={book.bookId} book={book} />)
          }
        </div>

      </div>
    );
  };

  export default Hero;