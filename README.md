# Random Generator

A lightweight JavaScript package for generating random numbers, letters, or a combination of both.

## Installation

Install the package using npm:

```bash
npm install @nkemtakeh-shanas/generate-random
```

## Usage

Import the package into your JavaScript project:

```javaScript
const random = require("@nkemtakeh-shanas/generate-random");
```

### Generate Random Numbers

Use `random.numbers(length)` to generate a string containing random numbers.

```javaScript
const result = random.numbers(10);

console.log(result);
```

Example output:

```text
5839201746
```

### Generate Random Letters

Use `random.letters(length)` to generate a string containing random uppercase and lowercase letters.

```javaScript
const result = random.letters(10);

console.log(result);
```

Example output:

```text
aZkLmQxPwe
```

### Generate Random Numbers and Letters

Use `random.mix(length)` to generate a string containing both numbers and letters.

```javaScript
const result = random.mix(10);

console.log(result);
```

Example output:

```text
a8K2mP91xZ
```

## API

### `random.numbers(length)`

Generates a random string containing numbers from `0` to `9`.

**Parameters:**

| Parameter | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| `length`  | `number` | The number of characters to generate |

**Example:**

```javaScript
random.numbers(6);
```

Returns something similar to:

```text
729104
```

### `random.letters(length)`

Generates a random string containing uppercase and lowercase letters.

**Parameters:**

| Parameter | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| `length`  | `number` | The number of characters to generate |

**Example:**

```javaScript
random.letters(8);
```

Returns something similar to:

```text
aBcDeFgH
```

### `random.mix(length)`

Generates a random string containing uppercase letters, lowercase letters, and numbers.

**Parameters:**

| Parameter | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| `length`  | `number` | The number of characters to generate |

**Example:**

```javaScript
random.mix(12);
```

Returns something similar to:

```text
a8Kp21LmZ0qx
```

## Complete Example

```javaScript
const random = require("@nkemtakeh-shanas/generate-random");

const numbers = random.numbers(10);
const letters = random.letters(10);
const mixed = random.mix(10);

console.log("Numbers:", numbers);
console.log("Letters:", letters);
console.log("Mixed:", mixed);
```

Example output:

```text
Numbers: 5839201746
Letters: aZkLmQxPwe
Mixed: a8K2mP91xZ
```
