function getUser(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve({id:1,name:'John'})
        },3000);
    })
}
async function getUserAsync(){
    console.log("Fetching user...");
    const user =  getUser();
    console.log(user);
}
getUserAsync();