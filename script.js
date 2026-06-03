let student_name=prompt("enter student name");
console.log(student_name);
let student_mark=prompt("enter student marks");
console.log(student_mark);
let grade;
let massage;
if(student_mark>=90&&student_mark<=100)
{
    grade =`A`;
     massage="congrajulation you got grade a";
}
   
else if(student_mark>=75&&student_mark<=89){
    grade=`b`;
     massage="great, you got grade b keep improving";
}
else if(student_mark>=50&&student_mark<=74){
    grade=`c`;
    massage="you got grade c ";
   

}
else if(student_mark>=35&&student_mark<=49){
    grade=`d`;
    massage="you are passed";

}
else{
     massage="Sorry,you are failed";
}
console.log("student_name:"+student_name);
console.log("student_mark:"+student_mark);
console.log("grade"+grade);
console.log("massage:"+massage);


alert("student_name:"+student_name+"\nstudent_mark:"+student_mark+"\ngrade:"+grade+"\nmassage:"+massage);



    