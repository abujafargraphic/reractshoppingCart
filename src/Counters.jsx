import { useState } from "react"


 export default function useCounters(){
    const [count, Setcount] = useState(0)
    function increase(){
        Setcount(prev => prev + 1)
    };
    function decrease(){
        Setcount(prev => prev - 1)
    };
    function reset(){
        Setcount(0)
    }
 return(
    {count, increase, decrease,reset}
 )
}

