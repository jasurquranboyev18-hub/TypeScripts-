// Amaliyot---------------------------------------


// function arrayYigindisi(arr: number[]): number {
//     return arr.reduce((sum, current) => sum + current, 0);
// }

// const numbers: number[] = [10, 20, 30];
// console.log(arrayYigindisi(numbers)); 


// const matnlar: string[] = ["Hello", "World", "TS"];

// matnlar.forEach(matn => {
//     console.log(`"${matn}" uzunligi: ${matn.length}`);
// });

// let user: [string, number, string] = ["Alice", 30, "Engineer"];

// user = ["Alice", 30, "Engineer"];

// console.log("Ism:", user[0]);
// console.log("Yosh:", user[1]);
// console.log("Kasb:", user[2]);

// type Car = {
//     make: string;
//     model: string;
//     year: number;
// };


// const cars: Car[] = [
//     { make: "Toyota", model: "Camry", year: 2020 },
//     { make: "BMW", model: "X5", year: 2022 },
//     { make: "Chevrolet", model: "Cobalt", year: 2021 }
// ];


// cars.forEach(car => {
//     console.log(
//         `Marka: ${car.make}, Model: ${car.model}, Yili: ${car.year}`
//     );
// });


// function qiymat(value: string | number): void {
//     if (typeof value === "string") {
//         console.log("Matn uzunligi:", value.length);
//     } else {
//         console.log("2 ga kopaytirilgan qiymat:", value * 2);
//     }
// }

// qiymat("TypeScript"); 
// qiymat(15);           



// function isAdult(age: number): boolean {
//     return age >= 18;
// }


// console.log(isAdult(20)); 
// console.log(isAdult(15)); 


// function showMessage(message: string): void {
//     console.log("Xabar:", message);
// }
// showMessage("Assalomu alaykum!");



// uy ishi --------------------------------------------------------------------------------------
// 1-masala
// function upperCaseKeys(obj: Record<string, any>): Record<string, any> {
//     const result: Record<string, any> = {};

//     for (const key in obj) {
//         if (obj.hasOwnProperty(key)) {
//             result[key.toUpperCase()] = obj[key];
//         }
//     }

//     return result;
// }
// const data = { name: "Ali", age: 25, country: "Uzbekistan" };

// console.log(upperCaseKeys(data));

// 2-masala
// function fizzBuzz(n: number): string[] {
//     const result: string[] = [];

//     for (let i = 1; i <= n; i++) {
//         if (i % 3 === 0 && i % 5 === 0) {
//             result.push("FizzBuzz");
//         } else if (i % 3 === 0) {
//             result.push("Fizz");
//         } else if (i % 5 === 0) {
//             result.push("Buzz");
//         } else {
//             result.push(i.toString());
//         }
//     }

//     return result;
// }

// console.log(fizzBuzz(15));

// 3-masala
// function getPermutations(str: string): string[] {
//     if (str.length <= 1) {
//         return [str];
//     }

//     const result: string[] = [];

//     for (let i = 0; i < str.length; i++) {
//         const currentChar = str[i];

//         const remainingChars =
//             str.slice(0, i) + str.slice(i + 1);

//         const permutations = getPermutations(remainingChars);

//         for (const perm of permutations) {
//             result.push(currentChar + perm);
//         }
//     }

//     return result;
// }
// console.log(getPermutations("abc"));

// 4-masala
// type DiffResult = {
//     added?: Record<string, any>;
//     removed?: Record<string, any>;
//     updated?: Record<string, { oldValue: any; newValue: any }>;
// };

// function jsonDiff(
//     obj1: Record<string, any>,
//     obj2: Record<string, any>
// ): DiffResult {
//     const diff: DiffResult = {
//         added: {},
//         removed: {},
//         updated: {}
//     };

//     for (const key in obj1) {
//         if (!(key in obj2)) {
//             diff.removed![key] = obj1[key];
//         } else if (obj1[key] !== obj2[key]) {
//             diff.updated![key] = {
//                 oldValue: obj1[key],
//                 newValue: obj2[key]
//             };
//         }
//     }

//     for (const key in obj2) {
//         if (!(key in obj1)) {
//             diff.added![key] = obj2[key];
//         }
//     }

//     if (Object.keys(diff.added!).length === 0) delete diff.added;
//     if (Object.keys(diff.removed!).length === 0) delete diff.removed;
//     if (Object.keys(diff.updated!).length === 0) delete diff.updated;

//     return diff;
// }

// const oldData = { name: "Ali", age: 25, city: "Toshkent" };
// const newData = { name: "Ali", age: 26, country: "Uzbekistan" };

// console.log(jsonDiff(oldData, newData));

// 5-masala
// function sortIPs(ips: string[]): string[] {
//     return [...ips].sort((a, b) => {
//         const aParts = a.split('.').map(Number);
//         const bParts = b.split('.').map(Number);

//         for (let i = 0; i < 4; i++) {
//             const diff = (aParts[i] || 0) - (bParts[i] || 0);
//             if (diff !== 0) return diff;
//         }

//         return 0;
//     });
// }
// const ipList = ["192.168.1.1", "10.0.0.1", "172.16.0.1", "192.168.0.1"];
// console.log(sortIPs(ipList));

// 6-masala
// function compressString(str: string): string {
//     if (!str) return "";
//     let result = "";
//     let count = 1;

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === str[i + 1]) {
//             count++;
//         } else {
//             result += str[i] + count.toString();
//             count = 1;
//         }
//     }

//     return result.length < str.length ? result : str;
// }

// console.log(compressString("aaabbbccdaa"));
// console.log(compressString("abcd"));

// 7-masala
// function isValidSudoku(board: number[][]): boolean {
//     const isValidGroup = (nums: number[]): boolean => {
//         const seen = new Set<number>();
//         for (const num of nums) {
//             if (num === 0) continue; 
//             if (num < 1 || num > 9 || seen.has(num)) return false;
//             seen.add(num);
//         }
//         return true;
//     };

//     for (let i = 0; i < 9; i++) {
//         const row = board[i];
//         if (!row || row.length !== 9) return false;
//         if (!isValidGroup(row)) return false;
//     }

//     for (let j = 0; j < 9; j++) {
//         const col: number[] = [];
//         for (let i = 0; i < 9; i++) {
//             const val = board[i]?.[j] ?? 0;
//             col.push(val);
//         }
//         if (!isValidGroup(col)) return false;
//     }

//     for (let boxRow = 0; boxRow < 3; boxRow++) {
//         for (let boxCol = 0; boxCol < 3; boxCol++) {
//             const square: number[] = [];
//             for (let i = 0; i < 3; i++) {
//                 for (let j = 0; j < 3; j++) {
//                     const r = boxRow * 3 + i;
//                     const c = boxCol * 3 + j;
//                     const val = board[r]?.[c] ?? 0;
//                     square.push(val);
//                 }
//             }
//             if (!isValidGroup(square)) return false;
//         }
//     }

//     return true;
// }
// const sudokuBoard: number[][] = [
//     [5, 3, 0, 0, 7, 0, 0, 0, 0],
//     [6, 0, 0, 1, 9, 5, 0, 0, 0],
//     [0, 9, 8, 0, 0, 0, 0, 6, 0],
//     [8, 0, 0, 0, 6, 0, 0, 0, 3],
//     [4, 0, 0, 8, 0, 3, 0, 0, 1],
//     [7, 0, 0, 0, 2, 0, 0, 0, 6],
//     [0, 6, 0, 0, 0, 0, 2, 8, 0],
//     [0, 0, 0, 4, 1, 9, 0, 0, 5],
//     [0, 0, 0, 0, 8, 0, 0, 7, 9]
// ];
// console.log(isValidSudoku(sudokuBoard));

// 8-masala
// function groupAnagrams(words: string[]): string[][] {
//     const anagramMap = new Map<string, string[]>();

//     for (const word of words) {
//         const sortedKey = word.split('').sort().join('');

//         if (!anagramMap.has(sortedKey)) {
//             anagramMap.set(sortedKey, []);
//         }
//         anagramMap.get(sortedKey)!.push(word);
//     }
//     return Array.from(anagramMap.values());
// }

// const words = ["eat", "tea", "tan", "ate", "nat", "bat"];
// console.log(groupAnagrams(words));