function getRandomColor(){
    var t = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"]
    var color = "#"
  
    for (let i = 0; i < 6; i++) {
      color = color + t[Math.floor(Math.random() * t.length)]
    }
  
    return(color)
  
  }
  
  var button = document.querySelector('button')
  var box = document.querySelector('#box')
  
  document.addEventListener('DOMContentLoaded',function(){
      box.style.backgroundColor = getRandomColor()
  })
  
  button.addEventListener('click', function(){
      box.style.backgroundColor = getRandomColor()
  })