var _audio = new Audio();

$(document).ready(function(e) {
    var str = '';
	
	for(var i=0; i<Data.length; i++)
	{
		str += '<tr class="table_row">';
		
		if(Data[i]['img'] != '')
		{
			str += '<td class="first_col" style= "background-color: #fff;"><img class = "Model_img" id = ' + Data[i]['Heading'] + '_img src = ' + Data[i]['img']+'></img></td>'
		}
		if(Data[i]['Text'] != '')
		{
			str += '<td class="sec_col"><div class = "Model_heading" id = ' + Data[i]['Heading'] + '_heading>'+ Data[i]['Heading'] +'</div><div class = "Model_text" id = ' + Data[i]['Heading'] + '_text>'+ Data[i]['Text'] +'</div></td>'
		}
		
		str += '</tr>';
	}
	
	$('#main_table').append(str);
	
	$('table tr').mouseover(function(e) {
		
        $(this).find('.first_col, .sec_col').addClass('hover');
    });
	
	$('table tr').mouseout(function(e) {
		
        $(this).find('.first_col, .sec_col').removeClass('hover');
    });
	
	$('table tr').mouseup(function(e) {
		
		if(_audio)
		{
			_audio.pause();	
		}
		
		_audio.src = "data/audio/" + $(this).find(".Model_heading").html().replace(/ /g,"_") + ".mp3";
		_audio.play();
    });
});