import { useState , useEffect} from 'react';
import ProductFrm from './components/ProductFrm';
import ProductLst from './components/ProductLst';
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

    const [products, Setproducts] = useState([])
     

     function addProduct(name){
      const newProduct = {
      id: Date.now(),
      name: name,
      price: 30
     };

      Setproducts(prev => [...prev, newProduct])
     }
  return(
    <> 
  <h1>My React Practice</h1>
 

<ProductFrm />
<ProductLst />
  </>
  )
}

export default App;
