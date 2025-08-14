function instaPageStory1(){
    return new Promise((resolve,reject) => {
         setTimeout(() => {
            resolve("seen the story");
            reject("failed to load");
         }, 1000);
    })
}
function instaPageStory2(){
    return new Promise((resolve,reject) => {
         setTimeout(() => {
            resolve("seen the story");
            reject("failed to load");
         }, 1000);
    })
}
function instaPageStory3(){
    return new Promise((resolve,reject) => {
         setTimeout(() => {
            resolve("seen the story");
            reject("failed to load");
         }, 1000);
    })
}
function likeStory3(){
    return new Promise((resolve,reject) => {
         setTimeout(() => {
            resolve("like the story");
            reject("failed to like");
         }, 2000);
    })
}

async function doubleTapOnLeft() {
    console.log("open the instagram stories");
    const response1= await instaPageStory1();
    console.log(response1);
    const response2= await instaPageStory2();
    console.log(response2);
    const response3= await instaPageStory3();
    console.log(response3);
    const response4=await likeStory3();
    console.log(response4);
    setTimeout(() => {
        console.log("exit");
    }, 1000);
    
}
doubleTapOnLeft();