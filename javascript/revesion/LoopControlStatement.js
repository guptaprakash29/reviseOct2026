let i = 1;
do {
  if (i == 8) {
    // i++;
    // continue;
    // break;
  }
  console.log(`5*${i}=${5 * i}`);
  i++;
} while (i <= 10);

function testloop() {
  let i = 1;
  do {
    if (i == 8) {
      return;
    }
    console.log(`2*${i}=${2 * i}`);
    i++;
  } while (i <= 10);
}
testloop();
