$(document).ready(function(){
   
    $('select').change(function(){
        document.getElementById('box').innerHTML = "Your Select State Name :" +document.getElementById('se').value;
       
        })
        
    })
