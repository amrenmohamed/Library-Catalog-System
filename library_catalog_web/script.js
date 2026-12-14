const form=document.getElementById("bookForm"), booksBox=document.getElementById("books");
const search=document.getElementById("search"), message=document.getElementById("message");
let books=JSON.parse(localStorage.getItem("libraryBooks")||"[]");
function save(){localStorage.setItem("libraryBooks",JSON.stringify(books));}
function render(){
  const term=search.value.toLowerCase(); booksBox.innerHTML="";
  books.filter(b=>[b.title,b.author,b.category].some(v=>v.toLowerCase().includes(term))).forEach(book=>{
    const card=document.createElement("article");card.className="book";
    const title=document.createElement("h3");title.textContent=book.title;
    const author=document.createElement("p");author.textContent="Author: "+book.author;
    const category=document.createElement("p");category.textContent="Category: "+book.category;
    const del=document.createElement("button");del.textContent="Delete";del.className="delete";
    del.addEventListener("click",()=>{books=books.filter(b=>b.id!==book.id);save();render();message.textContent="Book deleted.";});
    card.append(title,author,category,del);booksBox.appendChild(card);
  });
}
form.addEventListener("submit",e=>{
  e.preventDefault();
  books.push({id:Date.now().toString(),title:document.getElementById("title").value.trim(),author:document.getElementById("author").value.trim(),category:document.getElementById("category").value.trim()});
  save();render();form.reset();message.textContent="Book saved.";
});
search.addEventListener("input",render);render();
