data="Shut the flick up";

class User{
    constructor(name,email){
        console.log("Name: ",name)
        console.log("Email: ",email)
    }
    viewData(){
    console.log("This is a special kind of data which says: ",data)
    }
}
class Admin extends User{
    constructor(name,email){
        super(name,email);
    }
    editData(){
    console.log("Orginial data: ",data)
    data="Shut the fluck up";
    console.log("Edited Data: ",data);
    }
}

let newUser= new User("Abdul Hadi Khan","abdulhadikhan103@gmail.com")
newUser.viewData();

let newAdmin= new Admin("Abdul Khan","abdulkhan@gmail.com")
newAdmin.viewData();
newAdmin.editData();

