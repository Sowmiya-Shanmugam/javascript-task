const juice=["apple","grape","orange","melon","grape",{spl :"dragon fruit "}];
const quality=["Good","tasty"];
console.log(juice[4].spl);
console.log(juice[4]['spl']);
const concat=juice.concat(quality);
console.log(concat);
console.log(concat.length);
console.log(concat.at(2));
console.log(juice.indexOf("melon"));
console.log(juice.lastIndexOf("grape"));





