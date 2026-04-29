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
                        "<td>"+"<button type='submit' class='del_btn' data_did =" +value.id+ "> delete </button></td>"+
                         "<td>"+"<button type='submit' class='edit_btn' data_eid =" +value.id+ "> edit </button></td>"+
                        "</tr>");
                    });
                }
            }

        });
    };
    loadtable();

    $(document).on("click",".del_btn",function(e){
            e.preventDefault();
            if (confirm("Are you sure you want to delete this item?")) {
            var id = $(this).attr("data_did");
            const $targetRow = $(this).closest('tr');
            $.ajax({
                url: "php/delete.php",
                type: "POST",
                data: {id:id},
                success: function(data){
                
                    if(data=="1"){
                        $targetRow.fadeOut();
                        $(".success_message").css("display","block");
                        setTimeout(function(){
                        $(".success_message").hide();
                        },2000);

                    }else{
                        $(".error_message").css("display","block")
                        setTimeout(function(){
                        $(".error_message").hide();
                        },2000);
                    }

                }
        });
    }
    });

    $(document).on("click",".edit_btn",function(e){
        e.preventDefault(); 
        var eid = $(this).attr("data_eid");
        var obj ={id:eid};
        var myjson=JSON.stringify(obj);
        console.log(myjson);
        $.ajax({
            url: "php/edit.php",
            type: "POST",
            dataType: "JSON",
            data: myjson,
            success: function(data){
            
                    if(data==="error"){
                    $(".error_message").css("display","block")
                        setTimeout(function(){
                        $(".error_message").hide();
                        },2000);
                    }else{
                        $(".modal_box").css("display","block");
                        $("#edit_id").val(data[0].id);
                        $("#edit_name").val(data[0].name);
                        $("#edit_email").val(data[0].email);
                    }

            }
        });
    });

    $(".close").click(function(){
    $(".modal_box").hide();
  });

    $(".update").click(function(e){
            e.preventDefault();
            var eid = $("#edit_id").val();
            var ename = $("#edit_name").val();
            var eemail = $("#edit_email").val();
            var obj ={id:eid,name:ename,email:eemail};
            var myjson = JSON.stringify(obj);
        $.ajax({
                url: "php/update.php",
                type: "POST",
                dataType: "JSON",
                data: myjson,
                success: function(data){      
                        if(data==true){
                            loadtable();
                            $(".modal_box").hide();
                          $(".success_message").css("display","block");
                             setTimeout(function(){
                               $(".success_message").hide();
                             },2000);
                        }else{
                              $(".error_message").css("display","block")
                              setTimeout(function(){
                                 $(".error_message").hide();
                              },2000);
                        }
                }        
           });            
    });

     $("#search_name").on("keyup", function(e){
            var sname = $("#search_name").val();
            if(sname == "") {
               $(".rec").remove();
                $(".list").hide();
              return; 
              }
            var obj ={name:sname};
            var myjson = JSON.stringify(obj);

        $.ajax({
                url: "php/search.php",
                type: "POST",
                dataType: "JSON",
                data: myjson,
                success: function(data){
                     $(".rec").remove();
                        if(data=="" || data.length == 0){
                            $(".list").show();
                             $(".list").append(
                            "<li class='rec'>no match found</li>");
                        }else{
                             $(".list").show();
                             $.each(data,function(key,value){
                              $(".list").append(  "<li class='rec'> <span>"+value.name+"</span></li>");
                             });
                        }
                }        
           });            
    });

    $(document).on("click"," .rec",function(){
        let selectedText = $(this).text();
    if(selectedText !== "no match found") {
        $("#search_name").val(selectedText);} 
        $(".list").fadeOut();
    })

    $("#search_btn").on("click",function(e){
        e.preventDefault();
     var txt = $("#search_name").val();
     var obj = {name:txt};
     var myjson = JSON.stringify(obj);
      $.ajax({
              url: "php/load.php",
            type: "POST",
            dataType :"JSON",
            data: myjson,
            success: function(data){
                $("#load_table").find("tr:gt(0)").remove();
                if(data=="error"){
                     $(".rec").remove();
                      $(".list").hide();
                    $("#load_table").append("<tr>"+
                        "<td colspan='5'>"+ "unable to load "+"</td>" +
                        "</tr>");
                }else{
                   $.each(data,function(key,value){ 
                   $("#load_table").append("<tr>"+
                       "<td>"+ value.id+"</td>"+
                        "<td>"+ value.name+"</td>"+
                        "<td>"+ value.email+"</td>"+
                        "<td>"+"<button type='submit' class='del_btn' data_did =" +value.id+ "> delete </button></td>"+
                         "<td>"+"<button type='submit' class='edit_btn' data_eid =" +value.id+ "> edit </button></td>"+
                        "</tr>");
                    });
                }
            }

        });
    })
});