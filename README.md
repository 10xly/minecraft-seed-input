# minecraft-seed-input

This function does what minecraft will do if you input a string in the seed input when creating a world: convert it to a number using an algorithm.

## Usage

```js
const seed = require("minecraft-seed-input")

console.log(seed()) // "[random]"
console.log(seed(1)) // 1
console.log(seed("somecoolseed")) // 1706390062
console.log(seed("creashaks organzine")) // 0
```

