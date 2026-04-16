import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Bem vindos ao meu carrinho da shooppe!");

// criando dois itens
const item1 = await createItem("pokemon booster unitario!", 9.99, 1);
const item2 = await createItem("pelucia pokemon!", 30.99, 3);

// adicionando ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// 🔥 REMOVE APENAS UMA VEZ (ou comenta tudo se não quiser remover)
// await cartService.removeItem(myCart, item2);

// mostrando carrinho
await cartService.displayCart(myCart);

// total
await cartService.calculateTotal(myCart);