import { createBrowserRouter } from 'react-router'
import MainLayout from '../Layout/MainLayout'
import Hero from '../Components/Hero'
import Books from '../Components/Books'
import ErrorMessage from '../Components/ErrorMessage'
import BookDetails from '../Components/BookDetails'
import Recharts from '../Components/Recharts'


export const router = createBrowserRouter ([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Hero />
      },
      {
        path: "/books",
        element: <Books />
      },
      {
        path: "/pageToRead",
        element: <Recharts />
      },
      {
        path: "/bookDetails/:id",
        element: <BookDetails />,
        loader: () => fetch("/data.json")
      },
    ],
    errorElement: <ErrorMessage />,

  },
])