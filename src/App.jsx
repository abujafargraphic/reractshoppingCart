import { useState , useEffect} from 'react';
import Test from './Test';
import Parent from './parent';
import Search from './Search';
import useCounters from './Counters';
function App() {
   const { count, increase, decrease, reset } = useCounters();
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
<Test/>
            <h2>{count}</h2>
            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
            <button onClick={reset}>Reset</button>
  </>
  )
}

export default App;
