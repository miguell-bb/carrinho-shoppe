// adicionar item no carrinho
async function addItem(userCart, item) {
  userCart.push(item);
}

// calcular total
async function calculateTotal(userCart) {
  console.log("\nShopee Cart TOTAL:");

  const result = userCart.reduce((total, item) => {
    return total + item.subtotal();
  }, 0);

  console.log(`🎁 Total: R$ ${result.toFixed(2)}`);
}

// deletar item completamente
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);

  if (index !== -1) {
    userCart.splice(index, 1);
  }
}

// remover UMA unidade do item
async function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  if (indexFound === -1) {
    console.log("❌ Item não encontrado");
    return;
  }

  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    console.log(`➖ 1 unidade removida de ${item.name}`);
    return;
  }

  // se for 1, remove o item inteiro
  userCart.splice(indexFound, 1);
  console.log(`🗑️ Item ${item.name} removido do carrinho`);
}

// mostrar carrinho
async function displayCart(userCart) {
  console.log("\n🛒 Shopee cart list:");

  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$ ${item.price} | ${
        item.quantity
      }x | Subtotal = R$ ${item.subtotal().toFixed(2)}`
    );
  });
}

export { addItem, calculateTotal, deleteItem, removeItem, displayCart };