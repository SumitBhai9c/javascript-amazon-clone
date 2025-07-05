const xhr=new XMLHttpRequest();
xhr.addEventListener('load',()=>{
  console.log(xhr.response);
})
// This is a simple GET request to a backend server
xhr.open('GET','https://supersimplebackend.dev');
xhr.send();