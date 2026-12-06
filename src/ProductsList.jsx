

function ProductsList({products}){
    return(
        <>
        {
            products.map(item => 
                <div key={item.id}>
                    <span>{item.name}</span>
                    <span>{item.price}</span>

                </div>
            )
        }
        </>
    )
}

export default ProductsList;