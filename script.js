const categoriesContainer = document.getElementById("categories-container");

const plantsContainer = document.getElementById("plants-container");

const cartHistoryContainer = document.getElementById("cart-history-container");

const spinner=document.getElementById("spinner");

const modalContainer=document.getElementById("modalContainer");
const cartDetailsModal=document.getElementById("cartDetailsModal")

// ------spinner------
const manageSpinner=(status)=>{
  if(status===true){
    spinner.classList.remove("hidden")
    plantsContainer.classList.add("hidden")
  }
  else{
    plantsContainer.classList.remove("hidden")
    spinner.classList.add("hidden")
  }
}

// -------categories load btn---------
const loadCategories = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories));
};
loadCategories();

// ------categories display btn--------
const displayCategories = (categories) => {

  const allLiDiv = document.createElement("div");
  allLiDiv.innerHTML = `
    <li class="hover:bg-[#1fa64d] hover:rounded-sm hover:text-white cursor-pointer px-2 py-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">All Trees</li>
  `;
  categoriesContainer.appendChild(allLiDiv);

  const allLi = allLiDiv.querySelector("li");
  allLi.addEventListener("click", () => {
    // Remove active from other li
    document.querySelectorAll("#categories-container li").forEach((el) => {
      el.classList.remove("bg-[#15803d]", "text-white", "rounded-sm");
    });
    allLi.classList.add("bg-[#15803d]", "text-white", "rounded-sm");

    loadAllPlants(); // show all plants
  });

  for (let category of categories) {
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
            <li onclick="loadCategoriesPlants(${category.id})" class=" hover:rounded-sm hover:text-white cursor-pointer px-2 py-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-[#1fa64d]">${category.category_name}</li>
        `;
    categoriesContainer.appendChild(btnDiv);
  }

  categoriesContainer.addEventListener("click", (e) => {
    const allLi = document.querySelectorAll("li");
    allLi.forEach((li) => {
      li.classList.remove("bg-[#15803d]", "text-white", "rounded-sm");
    });

    if (e.target.localName === "li") {
      // console.log(e.target)
      e.target.classList.add("bg-[#15803d]", "text-white", "rounded-sm");
    }
  });
};

// -----all plants on card before click btn
const loadAllPlants = () => {
  manageSpinner(true);
  fetch(`https://openapi.programming-hero.com/api/plants`)
    .then((res) => res.json())
    .then((data) => displayAllPlants(data.plants));
};
loadAllPlants();

// ------all plants display before click btn----
const displayAllPlants = (allPlants) => {
  // console.log(allPlants.plants)
  plantsContainer.innerHTML = "";
  for (plant of allPlants) {
    // console.log(plant.image)

    const cardDiv = document.createElement("div");
    cardDiv.innerHTML = `
        
            <div id=${plant.price} class="card h-full rounded-xl p-4 bg-white gap-2 flex flex-col">
              <img
                class=" w-auto h-[180px] md:w-[250px] md:h-[160px] rounded-md"
                src="${plant.image}"
                alt=""
              />
              <h1  class="plant-title cursor-pointer font-semibold text-[16px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">${plant.name}</h1>
              <p class="text-[12px] text-[#1f2937]/80">
                ${plant.description}
              </p>
              <div class="flex items-center justify-between mt-auto">
                <a
                  class="btn rounded-4xl bg-[#DCFCE7] text-[#15803d] text-[13px] font-[500]"
                >
                  ${plant.category}
                </a>
                <p>$<span>${plant.price}</span></p>
              </div>
              <a
                class="btn transition-all duration-300 hover:-translate-y-1 hover:shadow-lg rounded-4xl bg-[#15803d] hover:bg-[#1fa64d] text-white text-[13px] font-[500]"
              >
                Add to Cart
              </a>
            </div>

        `;
    plantsContainer.appendChild(cardDiv);
  }
  manageSpinner(false)
};

// -----after clicking btn card load-----
const loadCategoriesPlants = (id) => {
  manageSpinner(true)
  const url = `https://openapi.programming-hero.com/api/category/${id}`;
  console.log(url);
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCategoriesPlants(data.plants));
};

// ----displayCategoriesPlants----
const displayCategoriesPlants = (categoriesPlants) => {
  // console.log(categoriesPlants)
  plantsContainer.innerHTML = "";

  categoriesPlants.forEach((plant) => {
    // console.log(plant)
    const card = document.createElement("div");
    card.innerHTML = ` 
        
        <div id=${plant.price} class="card h-full rounded-xl p-4 bg-white gap-2 flex flex-col">
              <img
                class=" w-auto h-[180px] md:w-[250px] md:h-[160px] rounded-md"
                src="${plant.image}"
                alt=""
              />
              <h1 class=" plant-title font-semibold text-[16px]  cursor-pointer">${plant.name}</h1>
              <p class="text-[12px] text-[#1f2937]/80">
                ${plant.description}
              </p>
              <div class="flex items-center justify-between mt-auto">
                <a
                  class="btn rounded-4xl bg-[#DCFCE7] text-[#15803d] text-[13px] font-[500]"
                >
                  ${plant.category}
                </a>
                <p>$<span>${plant.price}</span></p>
              </div>
              <a
                class="btn transition-all duration-300 hover:-translate-y-1 hover:shadow-lg rounded-4xl hover:bg-[#1fa64d] rounded-4xl bg-[#15803d]  text-white text-[13px] font-[500]"
              >
                Add to Cart
              </a>
            </div>


        `;
    plantsContainer.appendChild(card);
  });
  manageSpinner(false)
};


// ----cart history add/delete ---


const historyCarts = [];

plantsContainer.addEventListener("click", (e) => {
  // console.log(e.target)
  if (e.target.innerText === "Add to Cart") {
    handleCartHistory(e);
  }
  if (e.target.classList.contains("plant-title")) {
    handleViewDetails(e)
  }
});

// ------modal show-----
const handleViewDetails=(e)=>{
  const title = e.target.parentNode.children[1].innerText;
  const img=e.target.parentNode.children[0].src;
  const category=e.target.parentNode.children[3].children[0].innerText;
  const price=e.target.parentNode.children[3].children[1].innerText;
  const description = e.target.parentNode.children[2].innerText;

  modalContainer.innerHTML=`
      <h1 class="font-bold text-[24px] mb-3">${title}</h1>
      <img class=" mb-4 w-full h-[250px]  rounded-md" src="${img}" alt="">
      <h3><span class="font-semibold text-[20px]">Category : </span>${category}</h3>
      <h3><span class="font-semibold text-[20px]">Price : </span>${price}</h3>
      <p><span class="font-semibold text-[20px]">Description : </span>${description}</p>
  `
  
  cartDetailsModal.showModal()
}

// ----getting title and price to add history carts---
const handleCartHistory = (e) => {
  const title = e.target.parentNode.children[1].innerText;
  const price = parseInt(e.target.parentNode.id);
  
  const existingCart=historyCarts.find(cart=>cart.title===title)

  if(existingCart){
    existingCart.quantity+=1;
  }
  else{
    historyCarts.push({
    title: title,
    price: price,
    quantity:1,
  });
  }

  displayCategoriesCarts(historyCarts);
};


// ----cart and quantity----

const displayCategoriesCarts = (historyCarts) => {
  manageSpinner(true)
  cartHistoryContainer.innerHTML = "";
  total=0;

  historyCarts.forEach((historyCart, index) => {
    
    const subtotal=historyCart.price * historyCart.quantity;
    total+=subtotal;
    
    cartHistoryContainer.innerHTML += `
        
            <div class="flex justify-between items-center rounded-md p-2 m-3 bg-[#F0FDF4]">
                <div>
                  <h2 class="text-[#1F2937] font-semibold text-[14px]">
                    ${historyCart.title}
                  </h2>
                  <p class="text-[#1F2937]/50 text-[16px]">৳ ${historyCart.price} × ${historyCart.quantity}</p>
                </div>
                <button onclick="removeCartItem(${index})" class="btn btn-xs">❌</button>
            </div>
        
        `;
  });

  if(historyCarts.length>=0){
    cartHistoryContainer.innerHTML += `
      <hr class="my-2">
      <div class="flex justify-between px-3 font-semibold">
        <span>Total:</span>
        <span>৳ ${total}</span>
      </div>
    `;
  }
  manageSpinner(false)
};

// ---removing cart item----
const removeCartItem = (index) => {
  historyCarts.splice(index, 1);
  displayCategoriesCarts(historyCarts);
};


