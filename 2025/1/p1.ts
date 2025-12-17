import { dirname, fromFileUrl } from "@std/path";
const __dirname = dirname(fromFileUrl(import.meta.url));
const input = Deno.readTextFileSync(`${__dirname}/p1.inputs.txt`).split("\n");
console.log("🚀 ~ input:", input);

let startPoint = 50;
// console.log("🚀 ~ input", (50 + (-68) + 100) % 100);

function part1() {
  const aa = input
    .map((line) => new RegExp(/(R|L)(\d+)/).exec(line))
    .filter((a): a is RegExpExecArray => a !== null)
    .map(([_, dir, step]) => {
      // console.log("🚀 ~ dir, steps:", dir, step);
      if (dir === "R") {
        return startPoint = (startPoint + Number(step)) % 100;
      } else {
        return startPoint = (startPoint - Number(step) + 100) % 100;
      }
    }).reduce((a, b) => b === 0 ? ++a : a, 0);
  console.log("🚀 ~ aa:", aa);
}

function part2() {
  let pp = 0;
  const aa = input
    .map((line) => new RegExp(/(R|L)(\d+)/).exec(line))
    .filter((a): a is RegExpExecArray => a !== null)
    .map(([_, dir, step]) => {
      if (dir === "R") {
        const r = startPoint + Number(step);
        if (r >= 100) {
          // console.log("🚀 ~ dir, steps:", dir, step);
          // console.log("🚀 ~ rR:", r);
          pp += Math.floor(Math.abs(r) / 100);
          // console.log("🚀 ~ r:", pp);
        }

        return startPoint = (startPoint + Number(step)) % 100;
      } else {
        // const r = (startPoint - Number(step) + 100) % 100;
        // console.log("🚀 ~ startPoint:", startPoint);
        const r = startPoint - Number(step);
        if (r <= 0 && startPoint !== 0) {
          console.log("🚀 ~ dir, steps:", dir, step);
          console.log("🚀 ~ rL:", r);
          pp += Math.floor(Math.abs(r) / 100) + 1;
          // console.log("🚀 ~ r:", pp);
        }
        // if (r == 0) pp += 1;
        return startPoint = (startPoint - Number(step) + 100) % 100;
      }
    }).reduce((a, b) => b === 0 ? ++a : a, 0);
  console.log("🚀 ~ aa:", aa);
  console.log("🚀 ~ pp:", pp);
  console.log("🚀 ~ t:", aa + pp);
}

// part1();
part2();
