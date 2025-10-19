document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('journal-form');
    const moodGraph = document.getElementById('mood-graph');
    const entriesList = document.getElementById('entries-list');

    var entries = JSON.parse(localStorage.getItem('cozyJournalEntries')) || [];

    function saveEntries() {
        localStorage.setItem('cozyJournalEntries', JSON.stringify(entries));
    }

    function renderGraph() {
        moodGraph.innerHTML = '';
        var moodCounts = {};
        entries.forEach(function (entry) {
            moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
        });
        var maxCount = Math.max.apply(null, Object.values(moodCounts).concat(1));
        Object.keys(moodCounts).forEach(function (mood) {
            var bar = document.createElement('div');
            bar.className = 'mood-bar';
            bar.style.height = (moodCounts[mood] / maxCount) * 150 + 'px';
            bar.title = mood + ': ' + moodCounts[mood] + ' days';
            moodGraph.appendChild(bar);
        });
    }

    function renderEntries() {
        entriesList.innerHTML = '';
        entries.forEach(function (entry) {
            var entryDiv = document.createElement('div');
            entryDiv.className = 'entry';
            entryDiv.innerHTML =
                '<strong>' + entry.date + '</strong> — Mood: ' + entry.mood + '<br>' +
                (entry.text ? '<em>Thoughts:</em> ' + entry.text + '<br>' : '') +
                (entry.gratitude ? '<em>Gratitude:</em> ' + entry.gratitude : '');
            entriesList.appendChild(entryDiv);
        });
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        var mood = document.getElementById('mood').value;
        var text = document.getElementById('entry').value;
        var gratitude = document.getElementById('gratitude').value;
        var date = new Date().toLocaleDateString();
        entries.push({ date: date, mood: mood, text: text, gratitude: gratitude });
        saveEntries();
        renderGraph();
        renderEntries();
        form.reset();
    });

    renderGraph();
    renderEntries();
});
const clearButton = document.getElementById('clear-entries');

clearButton.addEventListener('click', function () {
    if (confirm('Are you sure you want to delete all your cozy journal entries?')) {
        entries = [];
        localStorage.removeItem('cozyJournalEntries');
        renderGraph();
        renderEntries();
    }
});
