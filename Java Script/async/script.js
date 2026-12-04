// console.log("program started")

// setTimeout(() => {
//     console.log("function called");
// },0)

// setInterval(() => {
//     console.log("Function called");
// }, 2000)

// console.log("program end");

// let display = document.getElementById("display")
//  const getData = async () => {
//     try {
//         const res = await fetch("https://fakestoreapi.com/products")
//         const data = await res.json();

//         display.src = data[0].image
//     } catch (err) {
//         console.log(err);
//     }
//  };
//  getData();

let container = document.getElementById('container')

const getData = async () => {
    try {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json();

        
        data.map((value) => {   
            // console.log(value);
                     
            container.innerHTML += `
                <div class="card">
                    <img src="${value.image}">
                    <p>${value.price}</p>
                    <p>${value.title}</p>
                </div>
            `
        })

    } catch (err) {
        console.log(err)
    }
};

getData();
