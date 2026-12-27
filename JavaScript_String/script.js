
// Get HTML elements
const input = document.getElementById("inputpara");

const result = document.getElementById("result");

const statusText = document.getElementById("resultStatus");


// Display result
function show(value, status = "Completed") {

    result.textContent = String(value);

    result.classList.add("success");

    statusText.textContent = status;

}


// Check input text
function text() {

    if (!input.value.trim()) {

        show(
            "Please enter some text in the input box first.",
            "Input required"
        );

        return null;
    }

    return input.value;

}


// Count matching characters
const count = (s, re) => (s.match(re) || []).length;


// String Operations
const ops = {

    // 1. Count vowels
    vowels: s => `Vowel count: ${count(s, /[aeiou]/gi)}`,

    // 2. Count consonants
    consonants: s =>
        `Consonant count: ${count(s, /[b-df-hj-np-tv-z]/gi)}`,

    // 3. Extract first word
    firstWord: s =>
        `First word: ${s.trim().split(/\s+/)[0]}`,

    // 4. Replace spaces with hyphens
    hyphens: s =>
        s.trim().replace(/\s+/g, "-"),

    // 5. Split into words
    split: s => {

        let a = s.trim().split(/\s+/);

        return `Words (${a.length}):\n` +
            a.map((w, i) => `${i + 1}. ${w}`).join("\n");

    },

    // 6. Convert to lowercase
    lower: s =>
        s.toLowerCase(),

    // 7. Capitalise first letter
    capitalize: s => {

        let t = s.trim();

        return t
            ? t[0].toUpperCase() + t.slice(1).toLowerCase()
            : "";

    },

    // 8. Convert to Title Case
    title: s =>
        s.toLowerCase().replace(/\b([a-z])/g, c => c.toUpperCase()),

    // 9. Count spaces
    spaces: s =>
        `Space count: ${count(s, / /g)}`,

    // 10. Count new lines
    lines: s =>
        `Line count: ${s.split(/\r\n|\r|\n/).length}`,

    // 11. Count words
    words: s =>
        `Word count: ${s.trim().split(/\s+/).filter(Boolean).length}`,

    // 12. Count consonants
    consonantsAgain: s =>
        `Total consonants: ${count(s, /[b-df-hj-np-tv-z]/gi)}`,

    // 13. Reverse the string
    reverse: s =>
        Array.from(s).reverse().join(""),

    // 14. Check palindrome
    palindrome: s => {

        let t = s.toLowerCase().replace(/[^a-z0-9]/g, "");

        return t
            ? (
                t === Array.from(t).reverse().join("")
                    ? "Yes! The text is a palindrome."
                    : "No, the text is not a palindrome."
            )
            : "Enter letters or numbers to check a palindrome.";

    },

    // 15. Sort the string
    sortChars: s =>
        Array.from(s)
            .sort((a, b) =>
                a.localeCompare(b, undefined, {
                    sensitivity: "base"
                })
            )
            .join(""),

    // 16. Reverse word order
    reverseWords: s =>
        s.trim().split(/\s+/).reverse().join(" "),

    // 17. Sort the words
    sortWords: s =>
        s.trim()
            .split(/\s+/)
            .sort((a, b) =>
                a.localeCompare(b, undefined, {
                    sensitivity: "base"
                })
            )
            .join(" ")

};


// Add click events to assignment buttons
document.querySelectorAll("[data-op]").forEach(b => {

    b.addEventListener("click", () => {

        let s = text();

        if (s !== null) {

            show(
                ops[b.dataset.op](s),
                b.textContent.trim()
            );

        }

    });

});


// Clear input button
document.getElementById("clearBtn").addEventListener("click", () => {

    input.value = "";

    result.textContent = "Your result will appear here.";

    result.classList.remove("success");

    statusText.textContent = "Waiting for input";

    input.focus();

});
