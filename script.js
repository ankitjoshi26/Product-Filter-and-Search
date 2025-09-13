let products = {
    data:[
    {
        productName: "Regular White t-shirt",
        category: "Topwear",
        price: "49",
        image: "./assets/new-img.png",
    },
    {
        productName: "Beige Short Skirt",
        category: "Bottomwear",
        price: "59",
        image: "./assets/skirt.png",
    },
    {
        productName: "Men's Watch",
        category: "Watch",
        price: "69",
        image: "./assets/watch.png",
    },
    {
        productName: "Basic Knitted Top",
        category: "Topwear",
        price: "75",
        image: "./assets/top.png",
    },
    {
        productName: "Black Leather Jacket",
        // category: "Topwear",
        category: "Jacket",
        price: "79",
        image: "./assets/leather-jacket.png",
    },
    {
        productName: "Stylish Pink Trousers",
        category: "Bottomwear",
        price: "89",
        image: "./assets/trousers.png",
    },
    {
        productName: "Brown Mens Jacket",
        category: "Topwear",
        price: "99",
        image: "./assets/jacket.png",
    },
  ],
};

for(let i of products.data){
    // create card
    let card = document.createElement("div");
    // card should have category and should have hidden initially.
    card.classList.add("card",i.category,"hide");
    // image div
    let imgContainer = document.createElement("div");
    imgContainer.classList.add("image-container");
    // image tag
    let image = document.createElement("img");
    image.setAttribute("src", i.image);
    imgContainer.appendChild(image);
    card.appendChild(imgContainer);


    //container
    let container = document.createElement("div");
    container.classList.add("container");
    //product name
    let name = document.createElement("h5")
    name.classList.add("product-name");
    name.innerText = i.productName.toUpperCase();
    container.appendChild(name);
    //price
    let price = document.createElement("h6");
    price.innerText = "$"+i.price;
    container.appendChild(price);
    card.appendChild(container);
    
    document.getElementById("products").appendChild(card);
}


//parameter passed from buttom (parameter same as category).
function filterProduct(value){
    // buttton class code
    let buttons = document.querySelectorAll(".button-value");
    buttons.forEach((button) => {
        // check if value equals innertext
        if(value.toUpperCase() == button.innerText.toUpperCase()){
            button.classList.add("active");
        }
        else{
            button.classList.remove("active");
        }
    });
    let elements = document.querySelectorAll(".card");
    //loop through all card
   elements.forEach(element => {
    //   display all record on click "all" button.
    if(value == "All"){
        element.classList.remove("hide");
    }
    else{
        //check if element contain category class
        if(element.classList.contains(value)){
            //display element based on category
            element.classList.remove("hide");
        }
        else{
            // hide other element
            element.classList.add("hide");
        }
    }
   });
}

//initially display all product

 window.onload = () => {
    filterProduct("All");
 }

//  search button
document.getElementById("search").addEventListener("click", (e)=>{
    //initilization
    let searchInput = document.getElementById("search-input").value;
    let elements = document.querySelectorAll(".product-name");
    let cards = document.querySelectorAll(".card");
    
    //loop through all element
    elements.forEach((element,index) => {
        //check if text include the search value
        if(element.innerText.includes(searchInput.toUpperCase())){
            //display matcheing cards
            cards[index].classList.remove("hide");
        }        
        else{
            // hide others
            cards[index].classList.add("hide");
        }
    });
})