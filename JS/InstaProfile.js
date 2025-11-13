
const Profile={
    name:"Abdul Hadi Khan",
    isFollow:false,
    posts:10,
    followers:100,
    following:200,
    username:"@Abdul_Khan20",
    bio:"this is my bio"
}
for(let key in Profile){
    document.write("key=", key ," and its value is ",Profile[key]);
}