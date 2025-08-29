const express = require("express");
const app = express();

// Middlewares
app.use(express.json());

/**
 * Utility: Determine if a string is an integer (supports optional leading minus)
 * Only strings that represent integers should count as numbers per the problem examples.
 */
function isIntegerString(s) {
  return typeof s === "string" && /^-?\d+$/.test(s.trim());
}

/**
 * Utility: Determine if a string is purely alphabetical (A-Z, a-z)
 */
function isAlphabetString(s) {
  return typeof s === "string" && /^[A-Za-z]+$/.test(s.trim());
}

/**
 * Utility: Alternating caps after reversing a string of letters.
 * Example: input letters "ARb" -> reverse "bRA" -> alternating caps -> "BrA"
 */
function alternatingCapsReverse(letters) {
  // letters: array of uppercase alphabet tokens (could be multi-char words)
  // Combine all into one continuous string, reverse char-wise, then alternate caps.
  const combined = letters.join("");
  const chars = combined.split("").reverse();
  return chars
    .map((ch, idx) => (idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");
}

app.post("/bfhl", (req, res) => {
  try {
    const body = req.body || {};
    const data = Array.isArray(body.data) ? body.data : null;

    if (!data) {
      return res.status(200).json({
        is_success: false,
        user_id: "saloni_chaurasia_01012000",
        email: "saloni@example.com",
        roll_number: "VITXXXXXX",
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: "0",
        concat_string: ""
      });
    }

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;

    for (const item of data) {
      // Problem statement + examples imply items are strings; if not, coerce to string
      const str = typeof item === "string" ? item : String(item);

      if (isIntegerString(str)) {
        const num = parseInt(str, 10);
        sum += num;
        if (Math.abs(num) % 2 === 0) {
          even_numbers.push(str);
        } else {
          odd_numbers.push(str);
        }
      } else if (isAlphabetString(str)) {
        alphabets.push(str.toUpperCase());
      } else {
        special_characters.push(str);
      }
    }

    const concat_string = alternatingCapsReverse(alphabets);

    // Customize these three fields with your details before submission:
    const user_id = "saloni_chaurasia_01012000"; // full_name_ddmmyyyy in lowercase
    const email = "saloni@example.com";
    const roll_number = "VITXXXXXX";

    return res.status(200).json({
      is_success: true,
      user_id,
      email,
      roll_number,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string
    });
  } catch (err) {
    return res.status(200).json({
      is_success: false,
      user_id: "saloni_chaurasia_01012000",
      email: "saloni@example.com",
      roll_number: "VITXXXXXX",
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: "0",
      concat_string: "",
      error: err.message
    });
  }
});

// Local dev server (Vercel will handle this differently)
const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export for serverless environments (Vercel @vercel/node)
module.exports = app;
