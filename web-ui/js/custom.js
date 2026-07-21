// On click, fetches the bound event's value from Nodel's REST API and opens a browser tab at that IP
$(document).ready(function() {
  $('.web-connect').on('click', function(e) {
    e.preventDefault();
    var eventName = this.getAttribute('data-event');
    if (!eventName) return;

    $.getJSON('REST/events/' + encodeURIComponent(eventName), function(data) {
      var ip = data && data.arg;
      if (ip) {
        window.open('http://' + ip, '_blank');
      }
    });
  });
});
