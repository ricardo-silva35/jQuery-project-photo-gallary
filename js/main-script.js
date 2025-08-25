$(document).ready(function() {

   /*alert("Hello, Devil's JavaScript");
   console.log(document.querySelector('header button'));
   console.log($('#reset-btn'));
   document.querySelector('header button').addEventListener('click', function (param) {  });
   */

   $('header button').click(function name(params) {
      $('form').slideDown();
   });

   $('#reset-btn').click(function name(params) {
      $('form').slideUp();
   });

   $('form').on('submit', function (even) {
      even.preventDefault();
      
      const addressNewImage = $('#address-new-image').val();
      const itenNew = $('<li style="display: none"></li>');
      
      $(`<img src="${addressNewImage}">`).appendTo(itenNew);
      $(`<div class="divImageExternalLink"><a href="${addressNewImage}" target="_blank" title="View Full Size Image">View Full Size Image
         </a></div>`).appendTo(itenNew);
         
         $(itenNew).appendTo('ul');
         $(itenNew).fadeIn(2000);
         $('#address-new-image').val('');
         // alert("Image Added Successfully!");
   });
});