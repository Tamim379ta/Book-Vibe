import React, { createContext, useState } from 'react';

export const BooksContext = createContext()


const BookContext = ({ children }) => {


  const [readList, setReadList] = useState([])
  const [wishList, setWishList] = useState([])

  const handelReadList = (currentBook) => {
    console.log(currentBook)
    const isExist = readList.find((book) => book.bookId === currentBook.bookId)
    if (isExist) {
      alert("Book already exist")
      return;
    } else {
      setReadList([...readList, currentBook])

    }
  }


  const handelWishList = (currentBook) => {
    const isExistReadList = readList.find(book => book.bookId === currentBook.bookId)

    if(isExistReadList){
      alert("books already exist ")
      return;
    }

    const isExist = wishList.find((book) => book.bookId === currentBook.bookId)
    if (isExist) {
      alert("Book already exist")
      return;
    } else {
      setWishList([...wishList, currentBook])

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