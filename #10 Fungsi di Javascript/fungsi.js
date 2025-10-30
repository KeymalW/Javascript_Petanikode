var dataItem = [
    "Sword",
    "Pickaxe",
    "Axe",
    "Shovel",
    "Bow",
];


function showItem(){
    var listItem = document.getElementById("list-item");
    // clear list barang
    listItem.innerHTML = "";

    // cetak semua barang
    for(let i = 0; i < dataItem.length; i++){
        var btnUse = "<a href='#' onclick='useItem("+i+")'>Use</a>";
        var btnDrop = "<a href='#' onclick='dropItem("+i+")'>Drop</a>";

        listItem.innerHTML += "<li>" + dataItem[i] + " ["+btnUse + " | "+ btnDrop +"]</li>";        
    }
}

function addItem(){
    var input = document.querySelector("input[name=item]");
    dataItem.push(input.value);
    showItem();
}

function useItem(id){
    var newItem = prompt("Nama baru", dataItem[id]);
    dataItem[id] = newItem;
    showItem();
}

function dropItem(id){
    dataItem.splice(id, 1);
    showItem();
}

showItem();