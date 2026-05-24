import bcrypt from "bcrypt";

const password = "AyushP@R2003";
const saltRounds = 12;

async function generate() {
  const hash = await bcrypt.hash(password, saltRounds);
  console.log("Bcrypt Hash:", hash);
}

generate();