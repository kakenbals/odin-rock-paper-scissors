function sumUpTo(limit) {
  let total = 0;

  for (let i = 1; i <= limit; i++) {
    total = total + i;
  }
  return total
}

const result = sumUpTo(4);
console.log(result);
//1 3 6 10