

function looping (stratNum,endNum,breakNum,continueNum){

if(stratNum&&endNum&&breakNum>stratNum&&continueNum>stratNum){

for(var i = stratNum ; i<=endNum;i++){

if(i==breakNum){
     break;
}else if (i==continueNum){
     continue;
}else {
     console.log(i)

}


}




}else{

          console.log("Invalid Inputs")

}




}



var result= looping(5,20,15,9);
var result= looping(5,20 , 30);
