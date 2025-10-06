import { useState } from "react"
import { IoHome, IoCartOutline } from "react-icons/io5";

type Product = {
    id: number,
    title: string,
    price: number,
    description: string,
    category: string,
    image: string
}

type CartItem = {
    product: Product,
    quantity: number
}

function App(){

    const [isHome, setIsHome] = useState(true)
    const [isStore, setIsStore] = useState(false)
    const [cartOpen, setCartOpen] = useState(false)
    const [cart, setCart] = useState<CartItem[]>([])
    const [allProducts, setAllProducts] = useState<Product[]>([])

    function toHome(){
        setIsHome(true)
        setIsStore(false)
    }

    function toStore(){
        if(isStore !== true){
            fetchData();
        }
        setIsHome(false)
        setIsStore(true)
    }

    function updateCart(newProduct: Product){
        setCart(pCart => {
            const existingProduct = pCart.find(item => item.product.id === newProduct.id)

            if (existingProduct){
                return pCart.map(item => 
                    item.product.id === newProduct.id ?{...item, quantity: item.quantity + 1} : item
                )
            }
            else{
                return [...pCart, {product: newProduct, quantity: 1}]
            }
        })
    }

    function removeProduct(index: number){
        setCart(pCart => pCart.filter((_, i) => i !== index))
    }

    function decreaseProductQuantity(index: number){
        setCart(pCart => {
            return pCart.map((item, i) => {
                if (i === index){
                    return {...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1};
                }
                return item
            })
        })
    }

    function increaseProductQuantity(index: number){
        setCart(pCart => {
            return pCart.map((item, i) => {
                if (i === index){
                    return {...item, quantity: item.quantity < 10 ? item.quantity + 1 : 10};
                }
                return item
            })
        })
    }

    async function fetchData(){
        try{
            const response = await fetch('https://fakestoreapi.com/products')

            if(response.status !== 200){
                throw new Error("Could not fetch data")
            }
            const data = await response.json()
            console.log(data)
            setAllProducts(data)
        } catch(error){
            console.error(error)
        }
        
    }

    return(
    <>
        <nav>
            <div style={{display: "flex", flexDirection: "row", justifyContent: "center", gap: "20px", alignContent: "center"}}>
                <div className="home-button"><IoHome onClick={toHome}/></div>
                <button className="store-button" onClick={toStore}>Go to store</button>
            </div>
            <div style={{display: "flex", flexDirection: "row", justifyContent: "center", gap: "20px", alignContent: "center"}}>
                <p>items: {cart.reduce((total, item) => total + item.quantity, 0)}</p>
                <div className="cart-button" onClick={() => setCartOpen(true)}><IoCartOutline/></div>
            </div>
            
        </nav>
        {isHome && (
        <section className="homepage hero">
            <h1 className="hero-title">Welcome to [placeholder]</h1>
            <p className="hero-subtitle">
            Your one-stop shop for everything you love — from daily essentials to the latest trends.
            </p>
            <button className="hero-button" onClick={toStore}>Start Shopping</button>
        </section>
        )}
        {isStore && (
            <div className="storepage">
                {allProducts.map((product) => 
                    <div className="product-card" key={product.id}>
                        <img src={product?.image} alt={product.description} loading="lazy"/>
                        <div>
                            <h2>{product?.title}</h2>
                            <p>{product?.category}</p>
                            <p>${product?.price}</p>
                        </div>
                        <button onClick={() => product && updateCart(product)} className="add-to-cart-btn">Add to cart</button>
                    </div>
                )}
            </div>
        )}
        <div className={`cart-drawer ${cartOpen ? "open" : ""}`}>
            <button className="close-btn" onClick={() => setCartOpen(false)}>✖</button>
            <h2>Your Cart</h2>
            <p>items: {cart.reduce((total, item) => total + item.quantity, 0)}</p>
            <ul>
                {cart.map((product, index) => 
                    <li key={index}>
                        <div className="card-within-cart">
                            <div>
                                <img src={product.product.image} alt={product.product.description} loading="lazy"/>
                            </div>
                            <div className="details-within-cart">
                                <h4>{product.product.title}</h4>
                                <p>
                                    ${product.quantity > 1 ?
                                    `${product.product.price} * ${product.quantity} = $${product.product.price * product.quantity}` :
                                    product.product.price}
                                </p>
                                <span className="plus-minus-buttons">
                                    <button onClick={() => decreaseProductQuantity(index)}>-</button>
                                    <button onClick={() => increaseProductQuantity(index)}>+</button>
                                </span>
                            </div>
                            <button className="remove-product" onClick={() => removeProduct(index)}>X</button>
                        </div>
                    </li>
                )}
            </ul>
            <h2>Your total: ${cart.reduce((total, product) => total + (product.product.price * product.quantity), 0).toFixed(2)}</h2>
        </div>
    </>
    )
}


export default App