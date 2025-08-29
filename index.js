const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Replace with your details
const FULL_NAME = "john_doe";  
const DOB = "17091999";       
const EMAIL = "john@xyz.com";
const ROLL_NUMBER = "ABCD123";

app.post("/bfhl", (req, res) => {
  try {
    const inputData = req.body.data || [];
    let odd = [];
    let even = [];
    let alphabets = [];
    let specialChars = [];
    let sum = 0;

    inputData.forEach(item => {
      if (/^-?\d+$/.test(item)) { // number check
        let num = parseInt(item, 10);
        if (num % 2 === 0) {
          even.push(item);
        } else {
          odd.push(item);
        }
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) { // alphabets
        alphabets.push(item.toUpperCase());
      } else { // special characters
        specialChars.push(item);
      }
    });

    // Build concat string (reverse order, alternating caps)
    let concatString = alphabets.join("");
    concatString = concatString.split("").reverse()
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    const response = {
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers: odd,
      even_numbers: even,
      alphabets: alphabets,
      special_characters: specialChars,
      sum: sum.toString(),
      concat_string: concatString
    };

    res.status(200).json(response);
  } catch (err) {
    res.status(500).json({
      is_success: false,
      message: "Internal Server Error"
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
