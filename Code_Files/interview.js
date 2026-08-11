const fs = require('fs');

function solve() {
    // Read all input from standard input at once
    const input = fs.readFileSync(0, 'utf-8');
    let pos = 0;

    // Helper to read the next space-separated token
    function nextToken() {
        while (pos < input.length && input.charCodeAt(pos) <= 32) {
            pos++;
        }
        if (pos >= input.length) return null;
        let start = pos;
        while (pos < input.length && input.charCodeAt(pos) > 32) {
            pos++;
        }
        return input.slice(start, pos);
    }

    const tStr = nextToken();
    if (!tStr) return;
    const t = parseInt(tStr, 10);

    for (let i = 0; i < t; i++) {
        const num1Str = nextToken();
        const num2Str = nextToken();
        if (num1Str === null || num2Str === null) break;

        const num1 = parseInt(num1Str, 10);
        const num2 = parseInt(num2Str, 10);

        // --- Logic starts here ---
        const result = num1 + num2;

        // Print output
        console.log(result);
    }
}

solve();