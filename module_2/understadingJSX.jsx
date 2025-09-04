// Rules of JSX
// Rule 1 -> It has to be one parent element -
// single parent element hi return hona chahiye

// Rule 2 -> HTML attributes, camelCase format m hone chahiye

// Rule 3 -> inline css, javascript oject format mein use hogi.

// Rule 4 -> instead of using class, we use className. Because class
// javascript mein reserved keyword hai.

// Rule 5 -> html attributes like onClick, 
// has to have a value as a javascript function ONLY.

// Rule 6 -> This is how we comment in JSX -> {/* */}
// Rule 7 -> Self closing tags
{/* <img src="" alt="" ></img>  ---> THIS IS INCORRECT*/}
{/* <img src="" alt="" />  ---> THIS IS CORRECT*/}

// Component rules
// Rule 1 -> function name has to start with capital letter
// function Header(){} ---> CORRECT
// function header(){} ---> INCORRECT
// Rule 2 -> component ka extention jsx ya phir tsx hona chahiye
// Header.jsx/Header.tsx ---> CORRECT
// Header.js/Header.ts ---> INCORRECT