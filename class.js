class Student{
    constructor(name, dept){
        this.name=name;
        this.dept=dept;
    }
    display(){
        console.log(`Student: ${this.name}, Department: ${this.dept}`);
    }

}
const student1=new Student("chippuu","EIE");
student1.display();
