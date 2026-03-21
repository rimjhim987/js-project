function printTriangle(rows) {
    for (let i = 1; i <= rows; i++) {
        let row = '';
        for (let j = 1; j <= i; j++) {
            row += '* ';
        }
        console.log(row);
  }
} 

const numRowsTriangle = parseInt(prompt("Enter the number of rows for the triangle: "));
printTriangle(numRowsTriangle);
