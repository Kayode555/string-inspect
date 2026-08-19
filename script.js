const input = document.querySelector("#string-input");
const inspectButton = document.querySelector("#inspect-button");
const result = document.querySelector("#inspection-result");

function inspectString() {
    const value = input.value;
    const trimmedValue = value.trim();

    result.textContent = `Length: ${value.length} | Words: ${trimmedValue ? trimmedValue.split(/\s+/).length : 0} | Uppercase: ${value.toUpperCase()}`;
}

inspectButton.addEventListener("click", inspectString);
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        inspectString();
    }
});
