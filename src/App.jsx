import { useState , useEffect} from 'react';

import Parent from './parent';
import Search from './Search';
function App() {
      const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("carts");

        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("carts", JSON.stringify(cart));
    }, [cart]);

    const [book, Setbook] = useState(() => {
      const savedBook = localStorage.getItem("books")
      return savedBook ? JSON.parse(savedBook): [];
    })


    useEffect(() => {
     localStorage.setItem("books", JSON.stringify(book))
    },[book])
  return(
    <> 
  <h1>My React Practice</h1>
 
<Parent/>
<Search/>
  </>
  )
}

export default App;
