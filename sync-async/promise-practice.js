function getUser(){
    return new Promise((res, rej)=>{
        setTimeout(()=>{
            res({name: "Arshad"})
        },2000);
    })
}

function getProducts(){
    return new Promise((res , rej)=>{
        setTimeout(()=>{
            res(["Mobile", "Laptop"])
        },3000  )
    })
}

async function main() {
    const result = await Promise.all([
        getUser(),
        getProducts()
    ]);

    console.log(result);
}

main();