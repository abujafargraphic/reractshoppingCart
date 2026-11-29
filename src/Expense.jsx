import { useEffect, useState } from "react";


function Expense(){
const [product, Setproduct] = useState(() => {
 const savedproduct = localStorage.getItem("myproduct");
 return savedproduct ? JSON.parse(savedproduct) : [];
})

useEffect(() => {
localStorage.setItem("myproduct", JSON.stringify(product))
} , [product])
    const [name, Setname ] = useState("");
    const [price, Setprice ] = useState("");
    const [status, Setstatus] = useState("expense");
    const [editing, Setediting] = useState(null);

   
    function formSubmit(e){
    e.preventDefault();
      

            const myList = 
                {
                    id: Date.now(),
                    name:name,
                    price:price,
                    status: status
                };
           
                if(editing !== null){
                    Setproduct(prev => prev.map(editingItem => 
                          editingItem.id === editing ?
                          {...editingItem, 
                            name:name, price: Number(price), status:status
                         }: editingItem
                    ))

                     Setediting("")
                 Setname("")
                 Setprice("")
                } else{
                 Setproduct( prev => [...prev, myList])
            
                 Setname("")
                 Setprice("")
                  
                }
            

        };

        function deleteItem(id){
            Setproduct(prev => prev.filter(item => item.id !== id))
        };

         let totalIncome = product.reduce((num, item) => {
        return item.status === "income"
        ? num + Number(item.price)
        : num;
        }, 0);

        let totalExpenses = product.reduce((num, item) => {
        return item.status === "expense"
        ? num + Number(item.price)
        : num;
         }, 0);
     const totalProfit = totalIncome - totalExpenses;
     console.log(totalProfit)
       return(
        <> 
        <h4>EXPENSE TRACKER</h4>
        <form onSubmit={formSubmit}>

             <input type="text" value={name} onChange={(e) =>
             Setname(e.target.value) } placeholder="name"/>
            <input type="number" min={1} value={price} onChange={(e) =>
             Setprice(e.target.value) } placeholder="price"/>
          
             <select value={status} onChange={(e) => Setstatus(e.target.value)}>
            <option value="income">income</option>
            <option value="expense">expense</option>
            </select>
                    <button type="submit">
           { editing !== null ? "update detail" : "add details"}

                    </button>
        </form>
         {
            product.map( item =>  
             <div key={item.id}>
                  <span>{item.name}</span>
                  <span>{item.price}</span>
                  <span>{item.status}</span>
                  <button onClick={ () => {
                    Setname(item.name)
                    Setprice(item.price)
                    Setstatus(item.status)
                    Setediting(item.id)
                  }}>edit</button>
                  <button onClick={() => deleteItem(item.id)}>delete</button>
                  
                </div>
            
            )
             
            
         }
         
            <span> total income: {totalIncome}</span>
            <span> total expenses: {totalExpenses}</span>
            <span> total profit: {totalProfit}</span>


         

       </>
    )
}
export default Expense;