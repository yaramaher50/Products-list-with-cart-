const add = document.getElementsByClassName("add");
const images = document.getElementsByClassName("images");

console.log(add);

for (let i = 0; i < add.length; i++) {
  add[i].onclick = function () {
    if (images[i].style.border) {
      images[i].style.border = "";
      add[i].style.background = "";
      add[i].style.color = "";
      add[i].style.transition = "0.3s ease";
    } else {
      images[i].style.border = "2px solid red";
      images[i].style.transition = "0.3s ease";
      add[i].style.background = "red";
      add[i].style.color = "white";
      add[i].style.transition = "0.3s ease";
    }
  };
}

const tables = document.getElementsByClassName("table");
const cartItems = document.querySelector(".cart");
const priceBox = document.querySelector(".price");
const itemName = priceBox.querySelector("p");
const itemPrice = priceBox.querySelector("span");

for (let i = 0; i < add.length; i++) {
  add[i].addEventListener("click", function () {
    const price = tables[i].querySelector("h3").textContent;
    const name = tables[i].querySelector("p").textContent;

    if (!cartItems.innerHTML.includes(name)) {
      const itemDiv = document.createElement("div");
      itemDiv.className = "cart-items";
      itemDiv.innerHTML = `
      <p>${name}</p>
      <span>${price}</span>
      <i class="ri-close-line" style="cursor: pointer;"></i>
      <hr />
    `;

      itemDiv.querySelector("i").addEventListener("click", function () {
        itemDiv.remove();
      });

      priceBox.appendChild(itemDiv);
    }
  });
}
const order = document.querySelector("#order");
order.onclick = function () {
  const box = document.createElement("div");
  box.className = "box-shadow";
  box.innerHTML = `
    <h2>Order Confirmed</h2>
    <button class="btn2">Start New Order</button>
    `;
  document.body.appendChild(box);
  box.querySelector(".btn2").addEventListener("click", function () {
    box.style.display = "none";
  });
};
