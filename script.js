function isSchoolAge(age) {
    if (age >= 6 && age <= 18) {
        return true;
    } else {
        return false;
    }
}

console.log(isSchoolAge(5));
console.log(isSchoolAge(10));
console.log("------------------------------------");

// ==========================================

function isHealthy(heartRate, temperature) {
    if (
        heartRate >= 60 &&
        heartRate <= 100 &&
        temperature >= 36.5 &&
        temperature <= 37.5
    ) {
        return true;
    } else {
        return false;
    }
}

console.log(isHealthy(70, 37));
console.log(isHealthy(55, 37));
console.log("------------------------------------");

// =============================================

function canAttendTechSeminar(age, isITEmployee, hasRegistered) {
    if (age > 18 && isITEmployee && hasRegistered) {
        return true;
    } else {
        return false;
    }
}

console.log(canAttendTechSeminar(25, true, true));
console.log(canAttendTechSeminar(20, false, true));
console.log("------------------------------------");

// ==================================================

function canPurchaseCarInsurance(age, hasLicense, noAccidents) {
    if (age > 21 && hasLicense && noAccidents) {
        return true;
    } else {
        return false;
    }
}

console.log(canPurchaseCarInsurance(22, true, true));
console.log(canPurchaseCarInsurance(20, true, true));
console.log("------------------------------------");

// =======================================================

function canJoinFootballTeam(age, hasExperience) {
    if (age >= 18 && age <= 35 && hasExperience) {
        return true;
    } else {
        return false;
    }
}

console.log(canJoinFootballTeam(25, true));
console.log(canJoinFootballTeam(17, true));
console.log("------------------------------------");

// ===================================================

function isBankAccountValid(isIdentityVerified, balance) {
    if (isIdentityVerified && balance > 100) {
        return true;
    } else {
        return false;
    }
}

console.log(isBankAccountValid(true, 150));
console.log(isBankAccountValid(false, 200));
console.log("------------------------------------");

// ========================================================

function canParticipateInMarathon(age, hasTrained) {
    if (age > 18 && hasTrained) {
        return true;
    } else {
        return false;
    }
}

console.log(canParticipateInMarathon(20, true));
console.log(canParticipateInMarathon(20, false));
console.log("------------------------------------");

// =========================================================

function canEnrollCookingClass(lovesCooking, noFoodAllergies) {
    if (lovesCooking && noFoodAllergies) {
        return true;
    } else {
        return false;
    }
}

console.log(canEnrollCookingClass(true, true));
console.log(canEnrollCookingClass(true, false));
console.log("------------------------------------");

// ====================================================

function canOrganizeMusicFestival(quantity, budget, forecast) {
    if (quantity >= 5 && budget && forecast !== "rainy") {
        return true;
    } else {
        return false;
    }
}

console.log(canOrganizeMusicFestival(6, true, "sunny"));
console.log(canOrganizeMusicFestival(4, true, "cloudy"));
console.log(canOrganizeMusicFestival(5, false, "sunny"));
console.log(canOrganizeMusicFestival(5, true, "rainy"));
console.log("------------------------------------");

// ======================================================

function canOpenNewStore(location, budget, experienced) {
    if ((location || budget) && experienced >= 3) {
        return true;
    } else {
        return false;
    }
}

console.log(canOpenNewStore(true, false, 4));
console.log(canOpenNewStore(true, false, 1));
console.log(canOpenNewStore(false, true, 3));
console.log(canOpenNewStore(false, false, 5));
console.log("------------------------------------");

// ======================================================

function isCapableProjectManager(experienced, knowsTech, communication) {
    if (experienced >= 3 && knowsTech && communication) {
        return true;
    } else {
        return false;
    }
}

console.log(isCapableProjectManager(4, true, true));
console.log(isCapableProjectManager(2, true, true));
console.log(isCapableProjectManager(5, false, true));
console.log("------------------------------------");

// ==========================================================

function canJoinExchangeProgram(score, recommendation, violation) {
    if ((score > 8.0 || recommendation) && violation) {
        return true;
    } else {
        return false;
    }
}

console.log(canJoinExchangeProgram(8.5, false, true));
console.log(canJoinExchangeProgram(7.5, true, true));
console.log(canJoinExchangeProgram(7.5, true, false));
console.log(canJoinExchangeProgram(9, true, false));
console.log("------------------------------------");

// ===========================================================

function planSportsEvent(participants, budget, coinciding) {
    if (participants >= 50 && budget <= 10000 && !coinciding) {
        return true;
    } else {
        return false;
    }
}

console.log(planSportsEvent(60, 8000, false));
console.log(planSportsEvent(40, 9000, false));
console.log(planSportsEvent(60, 11000, true));
console.log("------------------------------------");

// ===============================================================

function investmentDecision(riskLevel, expectedROI) {
    if (
        (riskLevel !== "high" && expectedROI > 0.1) ||
        (riskLevel === "high" && expectedROI > 0.2)
    ) {
        return true;
    } else {
        return false;
    }
}

console.log(investmentDecision("medium", 0.12));
console.log("------------------------------------");

// ================================================================

function determineTravelPlan(weather, budget, preferences) {
    if (!weather) {
        return "Hoãn kế hoạch";
    }

    if (budget >= 5000) {
        return preferences ? "Du lịch núi" : "Du lịch biển";
    } else {
        return "Khám phá địa phương";
    }
}

console.log(determineTravelPlan(true, 6000, true));
console.log("------------------------------------");

// ===================================================================

function determineStudentCategory(score, attendanceRate) {
    if (attendanceRate < 0.5) {
        return "Cần cải thiện";
    } else if (score >= 90) {
        return "Xuất sắc";
    } else if (score >= 75 && attendanceRate >= 0.7) {
        return "Giỏi";
    } else if (score >= 60 && attendanceRate >= 0.6) {
        return "Khá";
    } else {
        return "Trung bình";
    }
}

console.log(determineStudentCategory(92, 0.85));
console.log("------------------------------------");

// =================================================================

function hasAccessToWorkroom(manager, badge, completeExam) {
    if (manager || (badge && completeExam)) {
        return true;
    } else {
        return false;
    }
}

console.log(hasAccessToWorkroom(false, true, true));
console.log("------------------------------------");

// ===================================================

function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

console.log(reverseString("hello"));
console.log(reverseString("world"));
console.log(reverseString("JavaScript"));
console.log("------------------------------------");

// =====================================================

function findMax(arr) {
    let max = arr[0];
    for (let i = 0; i <= arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

console.log(findMax([1, 3, 5, 7, 9]));
console.log(findMax([10, 20, 30, 40, 50]));
console.log(findMax([-5, -2, -1, -3]));
console.log("------------------------------------");

// =====================================================

function listEvenNumbers(start, end) {
    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}

listEvenNumbers(1, 10);
console.log("------------------------------------");

// ========================================================

function sumOddNumbers(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            sum += arr[i];
        }
    }
    return sum;
}

console.log(sumOddNumbers([1, 2, 3, 4, 5]));
console.log("------------------------------------");

// =========================================================

function findMin(arr) {
    let min = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
}

console.log(findMin([5, 2, 8, 1, 4]));
console.log("------------------------------------");

// ==========================================================

function countPositiveNumbers(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            count++;
        }
    }
    return count;
}

console.log(countPositiveNumbers([-1, 2, 3, -4, 5]));
console.log("------------------------------------");

// ============================================================

function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

console.log(sumArray([1, 2, 3, 4, 5]));
console.log("------------------------------------");

// ================================================================

function calculateAverage(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return arr.length > 0 ? sum / arr.length : "";
}
console.log(calculateAverage([10, 20, 30, 40, 50]));
console.log("------------------------------------");

// ================================================================

function isAscending(arr) {
    if (arr.length <= 1) return false;
    for (let i = 0; i <= arr.length - 1; i++) {
        if (arr[i] >= arr[i + 1]) {
            return false;
        }
    }

    return true;
}
console.log(isAscending([1, 2, 3, 5]));
console.log("------------------------------------");

// =================================================================

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}
console.log(isPrime(4));
console.log("------------------------------------");

// ====================================================================

function sumPrimes(start, end) {
    let sum = 0;
    for (let i = start; i <= end; i++) {
        if (isPrime(i)) {
            sum += i;
        }
    }
    return sum;
}

console.log(sumPrimes(10, 20));
console.log("------------------------------------");

// ==================================================================

function repeatChar(character, n) {
    let result = "";
    for (let i = 0; i < n; i++) {
        result += character;
    }
    return result;
}

console.log(repeatChar("*", 5)); // *****
console.log(repeatChar("a", 3)); // aaa
console.log(repeatChar("b", 0)); // (empty string)
console.log("------------------------------------");

// ====================================================================

function arrayToHTMLList(array) {
    let html = "<ul>";
    for (let i = 0; i < array.length; i++) {
        html += `<li>${array[i]}</li>`;
    }
    html += "</ul>";
    return html;
}

console.log(arrayToHTMLList(["HTML", "CSS", "JavaScript"]));
console.log("------------------------------------");

// =====================================================================

function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

console.log(linearSearch([5, 3, 7, 6, 2, 9], 6)); // 3
console.log(linearSearch([5, 3, 7, 6, 2, 9], 10)); // -1
console.log("------------------------------------");

// =====================================================================

function timUCLN(a, b) {
    if (b > a) {
        const temp = a;
        a = b;
        b = temp;
    }
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

console.log(timUCLN(48, 60));
console.log("------------------------------------");

// ========================================================================

function isInteger(value) {
    return typeof value === "number" && value % 1 === 0;
}

function findGCD(a, b) {
    if (!isInteger(a) || !isInteger(b) || a <= 0 || b <= 0) {
        return "Invalid input. Please provide two positive integers.";
    }

    if (b > a) {
        const temp = a;
        a = b;
        b = temp;
    }

    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

console.log(findGCD(60, 48)); // 12
console.log(findGCD(12, 15)); // 3
console.log(findGCD(100, 80)); // 20
console.log(findGCD(7, 13)); // 1
console.log("------------------------------------");

// ======================================================================

function countGreaterThan(arr, value) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > value) {
            count++;
        }
    }

    return count;
}

console.log(countGreaterThan([1, 5, 7, 2, 3], 3)); // 2
console.log(countGreaterThan([2, 3, 1, -6, 8], 5)); // 1
console.log(countGreaterThan([], 5)); // 0
console.log("------------------------------------");

// ====================================================================
function alternateSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (i % 2 === 0) {
            sum += arr[i];
        } else {
            sum -= arr[i];
        }
    }
    return sum;
}

console.log(alternateSum([10, 5, 6, 3])); // 8 (10 - 5 + 6 - 3)
console.log(alternateSum([1, 2, 3, 4, 5])); // 3 (1 - 2 + 3 - 4 + 5)
console.log("------------------------------------");

// ====================================================================

function sumOfSquares(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i] * arr[i];
    }

    return sum;
}
console.log(sumOfSquares([1, 2, 3])); // 14 (1^2 + 2^2 + 3^2 = 14)
console.log(sumOfSquares([4, 5, 6])); // 77 (4^2 + 5^2 + 6^2 = 77)
console.log("------------------------------------");

// ====================================================================

function filterEvensAndSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            sum += arr[i];
        }
    }
    return sum;
}

console.log(filterEvensAndSum([1, 2, 3, 4, 5, 6])); // 12 (2 + 4 + 6 = 12)
console.log(filterEvensAndSum([12, 14, 15, 19, 20, 100])); // 146 (12 + 14 + 20 + 100 = 146)
console.log("------------------------------------");

// ====================================================================

function findLongestWord(arr) {
    let longestWord = "";
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].length > longestWord.length) {
            longestWord = arr[i];
        }
    }
    return longestWord;
}

console.log(findLongestWord(["apple", "banana", "cherry", "date"])); // banana
console.log(findLongestWord(["hello", "world", "this", "is", "great"])); // hello
console.log("------------------------------------");

// ====================================================================

function compressString(arr) {
    let compressed = "";
    let count = 1;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === arr[i + 1]) {
            count++;
        } else {
            compressed += arr[i] + count;
            count = 1;
        }
    }
    return compressed;
}
console.log(compressString("aaabbc")); // a3b2c1
console.log(compressString("aabcccccaaa")); // a2b1c5a3
console.log("------------------------------------");

// ====================================================================

function calculateGrade(scores) {
    let sum = 0;
    let average = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }
    average = sum / scores.length;
    if (average >= 90) return "A";
    if (average >= 80) return "B";
    if (average >= 70) return "C";
    if (average >= 60) return "D";
    return "F";
}

console.log(calculateGrade([92, 94, 99])); // A
console.log(calculateGrade([85, 80, 87])); // B
console.log("------------------------------------");

// ====================================================================

function isPalindrome(str) {
    for (let i = 0, j = str.length - 1; i < j; i++, j--) {
        if (str[i] !== str[j]) {
            return false;
        }
    }

    return true;
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false
console.log("------------------------------------");

// ====================================================================

function findMissingNumber(arr, n) {
    const expectedSUM = (n * (n + 1)) / 2;
    let actualSUM = 0;
    for (let i = 0; i < arr.length; i++) {
        actualSUM += arr[i];
    }
    return expectedSUM - actualSUM;
}

console.log(findMissingNumber([1, 2, 4, 5, 6], 6)); // 3
console.log(findMissingNumber([3, 7, 1, 2, 8, 4, 5], 8)); // 6
console.log(findMissingNumber([1, 2, 3, 4], 4)); // 0
console.log("------------------------------------");

// ====================================================================

function maxConsecutiveOnes(arr) {
    let maxCount = 0;
    let currentCount = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 1) {
            currentCount++;
            if (currentCount > maxCount) {
                maxCount = currentCount;
            }
        } else {
            currentCount = 0;
        }
    }
    return maxCount;
}

console.log(maxConsecutiveOnes([1, 1, 0, 1, 1, 1])); // 3
console.log(maxConsecutiveOnes([1, 0, 1, 1, 0, 1])); // 2
console.log("------------------------------------");

// Mảng đa chiều - Vòng lặp lồng nhau

let numbers = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];

let total = 0;
for (let i = 0; i < numbers.length; i++) {
    const mangCon = numbers[i];

    for (let j = 0; j < mangCon.length; j++) {
        total += mangCon[j];
    }
}

console.log(total);
console.log("------------------------------------");

// ====================================================================

for (let i = 1; i <= 9; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log(`${i} * ${j} = ${i * j}`);
    }

    i < 9 && console.log("------------------------------------");
}

console.log("------------------------------------");

// ====================================================================

function findMissingNumber(nums) {
    const n = nums.length + 1;
    const expectedSUM = (n * (n + 1)) / 2;
    let actualSUM = 0;

    for (let num of nums) {
        actualSUM += num;
    }
    return expectedSUM - actualSUM;
}

console.log(findMissingNumber([3, 7, 1, 2, 8, 4, 5])); // 6
console.log(findMissingNumber([1, 2, 4, 5, 6])); // 3
console.log(findMissingNumber([2, 3, 1, 5])); // 4
console.log("------------------------------------");

// ====================================================================

function findMostFrequentNumber(arr) {
    const frequencyMap = {};
    let maxCount = 0;
    let mostFrequent;
    for (let num of arr) {
        // console.log(num);

        frequencyMap[num] = (frequencyMap[num] || 0) + 1;
        // console.log(frequencyMap[num]);
        // console.log(frequencyMap);

        if (frequencyMap[num] > maxCount) {
            maxCount = frequencyMap[num];
            mostFrequent = num;
        }
    }

    return mostFrequent;
}

console.log(findMostFrequentNumber([1, 2, 3, 4, 2, 2, 3, 2])); // 2
console.log(findMostFrequentNumber([1, 2, 3, 4, 2, 2, 3, 3, 3, 2])); // 3
console.log("------------------------------------");

// ====================================================================

function deepCopy(obj) {
    return structuredClone(obj);
}

const originalArray = [1, 2, { a: 3, b: 4 }];
const copiedArray = deepCopy(originalArray);
copiedArray[2].a = 10;
console.log(copiedArray[2].a);
console.log(originalArray[2].a);
console.log("------------------------------------");

const originalObject = {
    name: "John",
    details: { age: 25, address: { city: "New York" } },
};
const copiedObject = deepCopy(originalObject);
copiedObject.details.address.city = "Los Angeles";

console.log(copiedObject.details.address.city);
console.log(originalObject.details.address.city);
console.log("------------------------------------");

// ====================================================================

// Tom vs Jerry

// Health/HP: Máu
// Attack power/ATK: Tấn công
// Defense: Phòng thủ

// const tom = {
//     name: "Tom",
//     hp: 1000,
//     atk: 50,
//     defense: 5,
//     attack(target) {
//         const damage = Math.max(this.atk - target.defense, 0);
//         target.hp -= damage;
//         console.log(
//             `${this.name} "phang" ${target.name}, gây ${damage} sát thương, ${target.name} còn ${target.hp} máu.`
//         );
//     },
//     isAlive() {
//         return this.hp > 0;
//     },
// };

// const jerry = {
//     name: "Jerry",
//     hp: 500,
//     atk: 20,
//     defense: 20,
//     attack(target) {
//         const damage = Math.max(this.atk - target.defense, 0);
//         target.hp -= damage;
//         console.log(
//             `${this.name} "phang" ${target.name}, gây ${damage} sát thương, ${target.name} còn ${target.hp} máu.`
//         );
//     },
//     isAlive() {
//         return this.hp > 0;
//     },
// };

// // Cho 2 nhân vật "phang" nhau
// let round = 1;

// while (tom.isAlive() && jerry.isAlive()) {
//     console.log(`Round ${round}:`);

//     if (round % 2 === 0) {
//         // Tôm đánh ở các round chẵn
//         tom.attack(jerry);
//     } else {
//         // Jerry đánh ở các round lẻ
//         jerry.attack(tom);
//     }

//     round++;
// }

// // Kiểm tra nhân vật wins

// if (tom.isAlive()) {
//     console.log(`${tom.name} wins!`);
// } else {
//     console.log(`${jerry.name} wins!`);
// }

// console.log("------------------------------------");

// ====================================================================
// Function/Object constructor (Hàm tạo - Bản thiết kế đối tượng)

// Bản thiết kế nhân vật

function Character(name, hp, atk, defense, speed, counterRate) {
    this.name = name;
    this.hp = hp;
    this.atk = atk;
    this.defense = defense;
    this.speed = speed;
    this.counterRate = counterRate;
    this.attack = (target) => {
        const damage = Math.max(this.atk - target.defense, 0);
        target.hp -= damage;
        console.log(
            `${this.name} "phang" ${target.name}, gây ${damage} sát thương, ${target.name} còn ${target.hp} máu.`
        );

        // Xử lý phản công
        if (target.isAlive() && Math.random() < target.counterRate) {
            const counterDamage = Math.max(target.atk - this.defense, 0);
            // Trừ "HP" của "Attacker"
            this.hp -= counterDamage;

            console.log(
                `${target.name} "phang lại" ${this.name}, gây ${counterDamage} sát thương, ${this.name} còn ${this.hp} máu.`
            );
        }
    };
    this.isAlive = () => {
        return this.hp > 0;
    };
}

// Tạo nhân vật Tom
const tom = new Character("Tom", 1000, 50, 5, 30, 0.5);

// Tạo nhân vật jerry
const jerry = new Character("Jerry", 500, 20, 20, 30, 0.2);
// Cho 2 nhân vật "phang" nhau

// console.log(tom);
// console.log(jerry);
let round = 1;

while (tom.isAlive() && jerry.isAlive()) {
    console.log(`Round ${round}:`);

    // if (round % 2 === 0) {
    //     // Tôm đánh ở các round chẵn
    //     tom.attack(jerry);
    // } else {
    //     // Jerry đánh ở các round lẻ
    //     jerry.attack(tom);
    // }

    if (tom.speed > jerry.speed) {
        tom.attack(jerry);
        if (jerry.isAlive() && tom.isAlive()) jerry.attack(tom);
    } else if (jerry.speed > tom.speed) {
        jerry.attack(tom);
        if (tom.isAlive() && jerry.isAlive()) tom.attack(jerry);
    } else {
        if (Math.random() < 0.5) {
            tom.attack(jerry);
        } else {
            jerry.attack(tom);
        }
    }

    round++;
}

// Kiểm tra nhân vật wins

if (tom.isAlive()) {
    console.log(`${tom.name} wins!`);
} else {
    console.log(`${jerry.name} wins!`);
}

console.log("------------------------------------");

// ====================================================================

// Phương thức Getter/Setter

const user = {
    firstName: "A",
    lastName: "Nguyen Van",
    get fullName() {
        return `${this.lastName} ${this.firstName}`;
    },
    set fullName(newName) {
        const names = newName.split(" ");
        this.firstName = names.pop();
        this.lastName = names.join(" ");
    },
};

console.log(user.fullName);
user.fullName = "Tran Van B";
console.log(user.fullName);
console.log("------------------------------------");

// ====================================================================

// Built-in Javascript Constructors

// Prototype chain

function Character1(name) {
    this.name = name;
}

Character1.prototype.sayHi = function () {
    console.log(`Hello, my name is ${this.name}`);
};

console.log(Character1.prototype);
// console.log(Character1.prototype.constructor === Character1);
// console.dir(Character1);
const tom1 = new Character1("Tom");

console.log(tom1);
// console.log(tom1.__proto__ === Character1.prototype);
console.log(tom1.__proto__);
// console.log(tom1.__proto__.constructor === Character1);
const num = new Number(123);

console.log(Object.getPrototypeOf(num));
console.log("------------------------------------");
