
var products = [
    {proname : "bmw", proprice : 5000.000 },
    {proname : "iphone", proprice : 5000 },
    {proname : "Laptop", proprice : 20.000 },
    {proname : "mous", proprice : 100 }
]

var showproducts = () =>{
    console.clear()
    products.forEach((product , index)  =>{
  console.log((index + 1) + " => " + " product name: " + product.proname + " - " + " product price: " + product.proprice)
    })
}
// showproducts()

// add

var addproduct = () =>{
 products.push({proname : addproname = prompt("Enter product name") , proprice : addproprice = +prompt("Enter product price")})


 showproducts()
}
// delete

var deleteproduct = () =>{
 
    var deletnumpro = +prompt("Enter number product to want delete");
    products.splice(deletnumpro - 1 , 1);

   showproducts()
}
// ubdate
var ubdateproduct = ()=>{
    var sellectproduct = +prompt("Enter product to want ubdate")
    var isproduct = confirm ("you want ubdate name product")
    if(isproduct){
        var newnamepro = prompt("Enter new name product");
        products[sellectproduct-1].proname = newnamepro
    }else{
            var newpricepro = +prompt("Enter new price product");
            products[sellectproduct-1].proprice = newpricepro 
      
    }
    showproducts()
}