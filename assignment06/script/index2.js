

const loadProducts = () => {
    fetch("https://fakestoreapi.com/products/categories")
    .then(res => res.json())
    // Fix 1: Pass 'json' directly (it's already the array)
    .then((json) => displayLesson(json)) 
    .catch(err => console.error("Fetch error:", err));
}

const loadLevelCard=(category)=>{
    console.log(category);
    const url =`https://fakestoreapi.com/products/category/${category}`;
    fetch(url)
    .then(res=>res.json())
    .then((json)=>displayLevelCard(json))
    .catch(err => console.error("Fetch error:", err));

    
};


const displayLevelCard=(cards)=>{
    const cardContainer=document.getElementById("card-container");
      cardContainer.innerHTML="";

    //  {
    //"id": 10,
   // "title": "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s",
   // "price": 109,
    //"description": "Easy upgrade for faster boot up, shutdown, application load and response (As compared to 5400 RPM SATA 2.5” hard drive; Based on published specifications and internal benchmarking tests using PCMark vantage scores) Boosts burst write performance, making it ideal for typical PC workloads The perfect balance of performance and reliability Read/write speeds of up to 535MB/s/450MB/s (Based on internal testing; Performance may vary depending upon drive capacity, host device, OS and application.)",
   // "category": "electronics",
   // "image": "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
   // "rating": {
     //   "rate": 2.9,
      //  "count": 470
   // }

cards.forEach((carddata)=>{
    console.log(carddata);
    const card = document.createElement("div");
    card.innerHTML = `
     <div class="card bg-base-100 w-full shadow-md border border-gray-100 flex flex-col h-full">

            <div class="product-card shadow p-4 flex flex-col h-full">
                   <img class="bg-slate-600 max-h-full max-w-full object-contain" src="${carddata.image}" alt="">
                    <div class="card-content flex flex-col flex-grow">
                           <div class="header-row flex justify-between">
                                <span class="badge font-thin m-6">Women's Clothing</span>
                              <div class="rating m-6">
                               <span class="star">★</span>${carddata.rating.rate} ${carddata.rating.count}
                         </div>
                     </div>
                            <h3>${carddata.title}</h3>
                         <p class="price font-bold text-xl text-primary mb-4">$ ${carddata.price}</p>

                         <div class="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                            
                            <div>
                                
                                <button class="btn btn-soft gap-2"><i class="fa-regular fa-eye"></i>Details</button>
                            </div>
                            
                            <button class="btn btn-primary gap-2"><i class="fa-solid fa-cart-arrow-down"></i>Add</button>

                         </div>
                       
                                  </div>
            </div>
    `;
    cardContainer.append(card);
   })

}

const displayLesson = (lessons) => {
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";

  lessons.forEach(category => {
        const btnDiv = document.createElement("div");
        // FIX: 'category' is the string itself. 
        // We must wrap '${category}' in quotes so HTML sees it as a string argument.
        btnDiv.innerHTML = `
            <button onClick="loadLevelCard('${category}')" class="btn btn-outline btn-primary btn1">
                ${category}
            </button>`;
        levelContainer.append(btnDiv);
  })
};

loadProducts();




       

           