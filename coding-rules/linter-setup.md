
# **Snake & Ladder JS Project – Setup & Coding Guide**

## **1️⃣ Folder Setup**

1. Create a project folder:

```
snake-ladder/
│
├─ index.html      ← main HTML file
├─ src/
│   └─ script.js   ← JS code for the game
└─ eslint.config.js ← ESLint rules (we’ll add this later)
```

---

## **2️⃣ Install Node.js**

* Check current Node version:

```bash
node -v
```

* Node **v12+ works, but ESLint v9+ requires v18+**. If your version is older, upgrade using **NVM**:

1. Install curl if not installed:

```bash
sudo apt install curl -y
```

2. Install NVM:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash
source ~/.bashrc
```

3. Install Node 18:

```bash
nvm install 18
nvm use 18
node -v  # should show v18.x.x
```

---

## **3️⃣ Install ESLint**

1. In the project folder:

```bash
npm init -y           # create package.json (skip invalid names like snake&ladder)
npm install eslint --save-dev
```

2. Create `eslint.config.js` in the project root:

```js
// eslint.config.js
module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
    },
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "single"],
      eqeqeq: "error",
      curly: "error",
      "no-unused-vars": ["warn"]
    }
  }
];
```

---

## **4️⃣ Set up VS Code ESLint extension**

1. Install **ESLint extension** in VS Code
2. In `.vscode/settings.json` (create this file if it doesn’t exist):

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.validate": [
    "javascript"
  ]
}
```

* This makes ESLint **highlight errors and auto-fix some rules on save**.

---

## **5️⃣ Run ESLint**

* Terminal command to check JS code:

```bash
npx eslint src/script.js
```

* To fix minor issues automatically:

```bash
npx eslint src/script.js --fix
```

* Rules ESLint checks:

| Rule             | Example fix                |
| ---------------- | -------------------------- |
| `semi`           | Add missing semicolons     |
| `quotes`         | Use single quotes `'...'`  |
| `eqeqeq`         | Replace `==` with `===`    |
| `curly`          | Always use `{}` for blocks |
| `no-unused-vars` | Remove unused variables    |

---


* code to check with in script.js
```
var x = 5;
var z;  // warning un used var
var a;   // error missing ;
if (x == '5')  // error use ===
{console.log(a);}
```


