import { useState } from "react";
function Home() {
    const [products, setProducts] = useState(0);

    return(
        <div>
            <h1> Home Page</h1>
            <p>Total Products: {products}</p>

<button onClick={()=> setProducts(products+1)}>Add Products</button>

        </div>
    );
}

export default Home;