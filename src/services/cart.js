//Carrinho

//quais açoes meucarrinho pode fazer

//CASOS DE USO
// ->adicionar item no carrinho
async function addItem(userCart,  item){
    userCart.push(item);
}


// ->calcular o total

async function calculateTotal(userCart) {
    const result = (userCart.reduce((total, item)=> total + item.subtotal(), 0));
    console.log("Shopee cart Total:",result)

}

// ->deletar item do carrinho
async function deleteItem(userCart, name) {
    const index =  userCart.findIndex((item)=>item.name === name);
    
    if(index !== -1){
        userCart.splice(index, 1);
    }
}

// ->remover um item - diminui um item
async function removeItem(userCart, item){
    
    //caso não encontre o item
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    if (indexFound == -1){
        console.log("item não encontrado")
        return;
    }

    //item > subtrir um item 
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -=1;
        return;
    }

    //item = 1 deletar o item
    if(userCart[indexFound].quantity == 1){
        userCart.splice(indexFound, 1);
        return;
    }

}

async function displayCart(userCart) { 
    console.log("\nShopee cart list: ")
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price}  | x ${item.quantity} 
        | Subtotal ${item.subtotal()}`);
    });

}




export { addItem, calculateTotal, deleteItem, removeItem, displayCart };