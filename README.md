
# VIT BFHL API — Node.js + Express (Vercel-ready)

Route: **POST /bfhl**

## What it does
- Returns:
  - `is_success` (true/false)
  - `user_id` (format: `full_name_ddmmyyyy`, lowercase)
  - `email`
  - `roll_number`
  - `odd_numbers` (strings)
  - `even_numbers` (strings)
  - `alphabets` (uppercase)
  - `special_characters`
  - `sum` (string)
  - `concat_string` (reverse of all letters with alternating caps)

Numbers must be returned as **strings** (kept as strings in arrays). Sum is returned as a string.

## Local Run
```bash
npm install
npm run dev
# in another shell:
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"data":["a","1","334","4","R","$"]}'
```

## Customize your details
Open `index.js` and set:
```js
const user_id = "saloni_chaurasia_01012000"; // full_name_ddmmyyyy
const email = "saloni@example.com";
const roll_number = "VITXXXXXX";
```

## Deploy to Vercel
1. Install Vercel CLI and login:
   ```bash
   npm i -g vercel
   vercel login
   ```
2. From project root:
   ```bash
   vercel
   # accept prompts; it will give you a deployment URL
   ```
3. Test:
   ```bash
   curl -X POST https://<your-vercel-app>.vercel.app/bfhl      -H "Content-Type: application/json"      -d '{"data":["2","a","y","4","&","-","*","5","92","b"]}'
   ```

## Notes
- Non-alphanumeric entries (including multi-char tokens like `"-"` or `"ABcD"`) are categorized as per problem spec.
- Alternating caps is applied after reversing the concatenated **letters** string.
- On any error or invalid input, API returns `is_success: false` with empty arrays and `"sum": "0"` (status 200 as required).
