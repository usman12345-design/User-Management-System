$(document).ready(function(){
    $("#submit_form").submit(function(e){
        e.preventDefault();
        var name = $("#fname").val(); 
        var email = $("#email").val(); 

        $.ajax({
            url: "php/insert.php",
            type: "POST",
            data: {fname:name,email:email},
            success: function(data){
            
                if(data=="1"){
                    $(".success_message").css("display","block");
                    setTimeout(function(){
                     $(".success_message").hide();
                    },2000);
                    $("#submit_form").trigger("reset");

                }else{
                    $(".error_message").css("display","block")
                      setTimeout(function(){
                      $(".error_message").hide();
                       },2000);
                }

            }
        });

    
    });

});