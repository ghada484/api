

///////////////////////////////////// api-1  ////////////////////////////////////////////

// (function getApi(){
//     var xhttp = new XMLHttpRequest;
//     xhttp.onreadystatechange = function(){
//         if(this.readyState==4 && this.status==200){
//             var result = this.responseText;
//             var convert = JSON.parse(result);
//             var myText = "";
//             var products = convert.products;
//             for(var i=0 ; i<products.length ; i++){
//                 var content = `
//                             <div class="col-md-4 text-center mb-4">
//                                 <img src="${products[i].images[0]}" class="img-fluid height="300px">
//                                 <h4>${products[i].title}</h4>
//                                 <h6>${products[i].category}</h6>
//                             </div>
//             `;
//             myText = myText + content;

//             }
//                 document.querySelector(".test").innerHTML = myText;
//         }
        
//     }

//     xhttp.open("GET", "https://dummyjson.com/products" , true);
//     xhttp.send();
// })();


///////////////////////////////////// api-2  ////////////////////////////////////////////



fetch("https://dummyjson.com/products")
.then(function(result){
    return result.json()
})
.then(function(convert){
    var myText = "";
            var products = convert.products;
            for(var i=0 ; i<products.length ; i++){
                var content = `
                            <div class="col-md-4 text-center mb-4">
                                <img src="${products[i].images[0]}" class="img-fluid height="300px">
                                <h4>${products[i].title}</h4>
                                <h6>${products[i].category}</h6>
                            </div>
            `;
            myText = myText + content;

            }
                document.querySelector(".test").innerHTML = myText;
})




///////////////////////////////////// api-3  ////////////////////////////////////////////

async function getApi() {
    var result =await fetch("https://dummyjson.com/products");
    var convert =await result.json();
    var myText = "";
            var products = convert.products;
            for(var i=0 ; i<products.length ; i++){
                var content = `
                            <div class="col-md-4 text-center mb-4">
                                <img src="${products[i].images[0]}" class="img-fluid height="300px">
                                <h4>${products[i].title}</h4>
                                <h6>${products[i].category}</h6>
                            </div>
            `;
            myText = myText + content;

            }
                document.querySelector(".test").innerHTML = myText;
    
}
getApi();