const area = document.getElementById('textarea');
const char = document.getElementById('character');
const word = document.getElementById('words');

textarea.addEventListener('input', function() {
    let content = this.value;

    char.textContent = content.length;
    content = content.trim();
    console.log(content);

    let wordList = content.split(/\s+/);

    let words = wordList.filter(function(element) {
        return element !== "";
    });

    word.textContent = words.length;
});