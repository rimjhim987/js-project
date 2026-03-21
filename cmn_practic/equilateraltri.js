function printEquilateralTriangle(rows) {
    for (let i = 0; i < rows; i++) {
        let line = '';
        // Add leading spaces
        for (let space = 0; space < rows - i - 1; space++) {
            line += ' ';
        }
        // Add stars
        for (let j = 0; j <= i; j++) {
            line += '* ';
        }
        console.log(line);
    }
}
const numRows = parseInt(prompt("Enter the number of rows for the triangle: "));
printEquilateralTriangle(numRows);