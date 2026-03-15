let listContainer=document.querySelector('.listContainer')
let addInput=document.querySelector('.inputText')
let addBtn=document.querySelector('.addButton')
let list=[];
let addContainer=document.querySelector('.addContainer');
let addBtnn=document.createElement('button');
addBtnn.className.add('addButtn');;
addBtnn.innerHTML='apni ammi chhudwao'
addContainer.appendChild(addBtnn);
function renderList(arr){
listContainer.innerHTML='';
    arr.map(obj=>{
   let divElement = document.createElement('div');
   divElement.classList.add('list')
   divElement.innerHTML= `
            <p>${obj.text}</p>
            `
                        
let buttonElem=document.createElement('button')
buttonElem.innerText='❌'
divElement.appendChild(buttonElem);
buttonElem.addEventListener('click',()=>{
    removeItem(obj.id)
})
listContainer.append(divElement);

}) 
}
renderList(list);
function handleAddList(){
    let obj={
        id: Date.now(),
        text: addInput.value,
    }
   
   list.push(obj);
   renderList(list);
   addInput.value='';
   
}

addBtn.addEventListener('click',handleAddList);
function removeItem(id){
    let a=list.filter(obj=>{
        return obj.id !== id;
    })
    list=a
    renderList(list);
    console.log(id);
}