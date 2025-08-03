const imageDataArray = [
    {
      name: "Sunset Beach",
      description: "A serene sunset at the beach with palm trees swaying in the wind.",
      url: "https://picsum.photos/200/300?image=0"
    },
    {
      name: "Mountain Landscape",
      description: "A breathtaking view of a mountain range with snow-capped peaks and a serene lake in the foreground.",
      url: "https://picsum.photos/200/300?image=1"
    },
    {
      name: "City Skyline",
      description: "A stunning city skyline at night with towering skyscrapers and bustling streets.",
      url: "https://picsum.photos/200/300?image=2"
    },
    {
      name: "Floral Bloom",
      description: "A vibrant and colorful floral arrangement with blooming flowers and lush greenery.",
      url: "https://picsum.photos/200/300?image=3"
    },
    {
      name: "Wildlife Safari",
      description: "A thrilling wildlife safari adventure with a pride of lions lazing in the savannah.",
      url: "https://picsum.photos/200/300?image=4"
    },
    {
      name: "Seaside Pier",
      description: "A picturesque seaside pier with a beautiful sunset and seagulls flying overhead.",
      url: "https://picsum.photos/200/300?image=5"
    },
    {
      name: "Autumn Leaves",
      description: "A stunning display of autumn leaves with vibrant colors and a serene forest background.",
      url: "https://picsum.photos/200/300?image=6"
    },
    {
      name: "Night Sky",
      description: "A breathtaking view of the night sky with twinkling stars and a crescent moon.",
      url: "https://picsum.photos/200/300?image=7"
    },
    {
      name: "Waterfall",
      description: "A majestic waterfall cascading down a rocky cliff with lush greenery and misty surroundings.",
      url: "https://picsum.photos/200/300?image=8"
    },
    {
      name: "Desert Landscape",
      description: "A surreal desert landscape with towering sand dunes and a vast expanse of sandy terrain.",
      url: "https://picsum.photos/200/300?image=9"
    },
    {
      name: "Tropical Island",
      description: "A picturesque tropical island with swaying palm trees and crystal-clear waters.",
      url: "https://picsum.photos/200/300?image=10"
    },
    {
      name: "Snowy Mountains",
      description: "A breathtaking view of snowy mountains with snow-capped peaks and a serene valley.",
      url: "https://picsum.photos/200/300?image=11"
    },
    {
      name: "City Park",
      description: "A serene city park with lush greenery and a peaceful atmosphere.",
      url: "https://picsum.photos/200/300?image=12"
    },
    {
      name: "Beach Volleyball",
      description: "A fun-filled beach volleyball game with friends and family.",
      url: "https://picsum.photos/200/300?image=13"
    },
    {
      name: "Mountain Biking",
      description: "An exhilarating mountain biking adventure through rugged terrain and scenic trails.",
      url: "https://picsum.photos/200/300?image=14"
    },
    {
      name: "Sunrise",
      description: "A breathtaking sunrise with vibrant colors and a serene landscape.",
      url: "https://picsum.photos/200/300?image=15"
    },
    {
      name: "Flower Field",
      description: "A stunning flower field with vibrant colors and a serene atmosphere.",
      url: "https://picsum.photos/200/300?image=16"
    },
    {
      name: "Lake House",
      description: "A cozy lake house with a serene lake view and lush greenery.",
      url: "https://picsum.photos/200/300?image=17"
    },
    {
      name: "Water Sports",
      description: "An action-packed water sports adventure with friends and family.",
      url: "https://picsum.photos/200/300?image=18"
    },
    {
      name: "Camping",
      description: "A fun-filled camping adventure with friends and family in the great outdoors.",
      url: "https://picsum.photos/200/300?image=19"
    },
]



let imageContiner = document.querySelector(".image-container");
let currentData = "";
imageDataArray.forEach(data=>{
 currentData+= `
     <div class="item">
        <div class="image">
         <img src="${data.url}" />
         </div>
       <h1>${data.name}</h1>
      <P>${data.description}</p>
     </div>
`
    //  console.log(currentData)
})

imageContiner.innerHTML =currentData



  
let input = document.querySelector("input")
imageDataArray.forEach(d=>{
   let a=  d.name.split("")
   console.log(a)
    input.addEventListener("input",()=>{
        console.log(input.value)
        if(input.value == ""){
        }
        else{
           let data = imageDataArray.filter(v=> a== input.value)
           currentData+= `
           <div class="item">
              <div class="image">
               <img src="${data.url}" />
               </div>
             <h1>${data.name}</h1>
            <P>${data.description}</p>
           </div>`
        }
    })
    
})


  