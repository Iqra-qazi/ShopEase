fetch("https://fakestoreapi.com/products")


   .then(pro => pro.json())
   .then((products) => {  
     
      products.forEach(product => {
           
          let heading = document.getElementById("heading")
           let card =document.getElementById("card")
        heading.innerHTML=`
        <h1 class="text-center my-4">
          ${products[0].category.toUpperCase()}
         
        </h1>`
        
         card.innerHTML +=
        `<div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
          <div class="card h-100 product-card">
             <p class="text-warning mb-1">
              ${product.category} 
              </p>
            <img src="${product.image}" class="card-img-top">

            <div class="card-body d-flex flex-column">
              
              <h6 class="card-title">${product.title}</h6>

              <p class="text-warning mb-1">
                ⭐ ${product.rating.rate} (${product.rating.count})
              </p>

              <p class="card-text text-success fw-bold">$${product.price}</p>

              <button class="btn btn-primary mt-auto">
                Add to Cart
              </button>

            </div>
          </div>
        </div>
      `;
         

         //   console.log(product.title);
         //   console.log(product.description);
           console.log(product.id);
           console.log(product.category);
           
         // console.log(product.image);
         //   console.log(product);
       
         
      });

   })
