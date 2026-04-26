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
                    loadtable();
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

    function loadtable(){
        $.ajax({
              url: "php/load.php",
            type: "GET",
            dataType :"JSON",
            success: function(data){
                $("#load_table").find("tr:gt(0)").remove();
                if(data=="error"){
                    $("#load_table").append("<tr>"+
                        "<td colspan='3'>"+ "unable to load "+"</td>" +
                        "</tr>");
                }else{
                   $.each(data,function(key,value){ 
                   $("#load_table").append("<tr>"+
                       "<td>"+ value.id+"</td>"+
                        "<td>"+ value.name+"</td>"+
                        "<td>"+ value.email+"</td>"+
                        "<td>"+"<button type='submit' id='del_btn' data_id =" +value.id+ "> delete </button></td>"+
                         "<td>"+"<button type='submit' id='edit_btn' data_id =" +value.id+ "> edit </button></td>"+
                        "</tr>");
                    });
                }
            }

        });
    };
    loadtable();
});