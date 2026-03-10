let gallery=document.getElementById("gallery")

let currentImg=""

let wallpapers=[]

for(let i=1;i<=150;i++){

wallpapers.push(`https://picsum.photos/500/800?random=${i}`)

}

let index=0



function loadWallpapers(){

for(let i=0;i<12;i++){

if(index>=wallpapers.length) return

let img=wallpapers[index]

let div=document.createElement("div")

div.className="mb-4 break-inside-avoid cursor-pointer"

div.innerHTML=`
<img src="${img}"
class="rounded-xl hover:scale-105 transition"
onclick="openPreview('${img}')">
`

gallery.appendChild(div)

index++

}

}



window.addEventListener("scroll",()=>{

if(window.innerHeight+window.scrollY>=document.body.offsetHeight-500){

loadWallpapers()

}

})



function openPreview(src){

currentImg=src

document.getElementById("previewImg").src=src

document.getElementById("preview").classList.remove("hidden")

}



function closePreview(){

document.getElementById("preview").classList.add("hidden")

}



function downloadImg(){

let a=document.createElement("a")

a.href=currentImg
a.download="wallpaper.jpg"

a.click()

}



function addFavorite(){

let fav=JSON.parse(localStorage.getItem("fav"))||[]

fav.push(currentImg)

localStorage.setItem("fav",JSON.stringify(fav))

alert("Added to favorites")

}



loadWallpapers()