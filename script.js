const API_URL = "https://fakestoreapi.com/products"

async function getProducts(){

try{

const res = await fetch(API_URL)
const data = await res.json()

displayProducts(data)

}

catch(error){
console.log(error)
}

}

function displayProducts(products){

const container = document.getElementById("products")
container.innerHTML = ""

products.forEach(product => {

const div = document.createElement("div")
div.className = "product"

div.innerHTML = `
<img src="${product.image}">
<h3>${product.title.substring(0,40)}...</h3>
<p>$${product.price}</p>

<button onclick="deleteProduct(${product.id})">Delete</button>
<button onclick="editProduct(${product.id})">Edit</button>
`

container.appendChild(div)

})

}

async function addProduct(){

const title = document.getElementById("title").value
const price = document.getElementById("price").value
const category = document.getElementById("category").value

const product = {
title,
price,
category
}

await fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(product)
})

alert("Product Added")

getProducts()

}


async function deleteProduct(id){

await fetch(`${API_URL}/${id}`,{
method:"DELETE"
})

alert("Product Deleted")

getProducts()

}

async function editProduct(id){

const title = prompt("Enter new title")
const price = prompt("Enter new price")

const updatedProduct = {
title,
price
}

await fetch(`${API_URL}/${id}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(updatedProduct)
})

alert("Product Updated")

getProducts()

}

getProducts()