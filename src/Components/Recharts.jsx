import React, { useContext } from 'react';
import { BarChart, Bar, ResponsiveContainer } from 'recharts';
import { XAxis, YAxis, Tooltip } from 'recharts';
import { BooksContext } from '../Context/BookContext';


const Recharts = () => {

  const {wishList} = useContext(BooksContext)

  const data = wishList.map((book) => ({
    name: book.bookName ,
    uv: Number(book.totalPages)
  }))

  return (
    <div className='p-10 bg-base-300 container mx-auto my-20 rounded-2xl'>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>

          <XAxis dataKey="name" />
          <YAxis  />
          <Tooltip />

          <Bar dataKey="uv" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Recharts;
