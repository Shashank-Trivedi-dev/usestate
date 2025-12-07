import { useState } from "react";

function Cart(){
    const [items,setItems] = useState(0)

    return(
        <div>
            <h1>cart page</h1>
            <p>Cart items: {items}</p>

            <button onClick={()=>setItems(items+1)}>add item to cart</button>
        </div>
    );
}
export default Cart ;