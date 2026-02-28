
document.getElementById('toggle-sidebar').addEventListener('click', function() {
  document.getElementById('sidebar').classList.toggle('active');
});

  document.getElementById('search-form').addEventListener('submit', function(e) {
      e.preventDefault();
  ent.getElementById('search').value;
      let resultsDiv = document.getElementById('results');
      resultsDiv.innerHTML = 'نتائج البحث عن: ' + query;
    });