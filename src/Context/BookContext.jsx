import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';

export const BooksContext = createContext()


const BookContext = ({ children }) => {


  const [readList, setReadList] = useState([])
  const [wishList, setWishList] = useState([])

  const handelReadList = (currentBook) => {
    console.log(currentBook)
    const isExist = readList.find((book) => book.bookId === currentBook.bookId)
    if (isExist) {
      toast.error("Book Already Exist In Read List")
      return;
    } else {
      setReadList([...readList, currentBook])
      toast.success("Book Added To Read List")

    }
  }


  const handelWishList = (currentBook) => {
    const isExistReadList = readList.find(book => book.bookId === currentBook.bookId)

    if(isExistReadList){
      toast.error("Books Already Exist In Read List ")
      return;
    }

    const isExist = wishList.find((book) => book.bookId === currentBook.bookId)
    if (isExist) {
      toast.error("Book Already Exist In Wish List")
      return;
    } else {
      setWishList([...wishList, currentBook])
      toast.success("Book Added To Wish List")


    }
  }

  const data = {
    readList,
    setReadList,
    handelReadList,
    wishList,
    setWishList,
    handelWishList,
  }
  return <BooksContext.Provider value={data}>
    {children}
  </BooksContext.Provider>
};

export default BookContext;