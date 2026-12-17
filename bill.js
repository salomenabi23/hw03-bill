
// ეს პროგრამა ითვლის მეგობრებს შორის გადასახდელ თანხას და ამოწმებს სხვადასხვა პირობას.

const billText = "101";
const billAmount = Number(billText);

const friendsCount = 4;
const walletAmount = 120;

// % ოპერატორით ვპოულობთ ნაშთს.
const remainder = billAmount % friendsCount;

// ვითვლით თითოეული მეგობრის გადასახდელ მთელ წილს.
const share = (billAmount - remainder) / friendsCount;

// ვამოწმებთ, მეგობრების რაოდენობა ლუწია თუ კენტი.
const isEven = friendsCount % 2 === 0;

// ვამოწმებთ ორ პირობას && ოპერატორის გამოყენებით.
const canPay = walletAmount >= billAmount && billAmount > 0;

// არარიცხვითი ტექსტის რიცხვად გარდაქმნის მცდელობა.
const invalidNumber = Number("ten");

// გამოგვაქვს ყველა შედეგი კონსოლში.
console.log("Total bill:", billAmount);
console.log("Number of friends:", friendsCount);
console.log("Each friend's share:", share);
console.log("Remaining amount:", remainder);
console.log("Is the number of friends even?", isEven);
console.log("Can pay the bill?", canPay);
console.log("Number('ten'):", invalidNumber);

// Number("ten") აბრუნებს NaN-ს, რადგან სიტყვა "ten" რიცხვად ვერ გარდაიქმნება.
