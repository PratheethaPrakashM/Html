function travelInBus(){
    return new Promise((resolve,reject)=>
    {setTimeout(() => {
        resolve("panchar ayyilla");  
        reject("punchar ayyi");
    }, 1000);})
}
async function pacharkariVangikkanParanju(){
    console.log("Amma rs 1000 thannu");
    console.log("Bus keran bus standil poi");
    console.log("Bus vannu keri");
    console.log("Ticket eduthu");
    console.log("yathra start cheythu");
    try {
        const response = await travelInBus();
        console.log(response);

    } catch(error){
        console.log(error);
        console.log("bakki paisa vangi");
        console.log("bus ninnu irangi");
        console.log("autostandilottu nadannu");
        console.log("Autoyil keri") ;

    }
    finally{
      console.log("kadayil ethi")  
      console.log("pachakari medichu");
      console.log("veetil vannu bakki paisayum pachakariyum koduthu");
    }
    setTimeout(() => {
        console.log("Annitt kidannu");
        
    }, 1000);
}
pacharkariVangikkanParanju();