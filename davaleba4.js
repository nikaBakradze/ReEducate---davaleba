// 1
const laptops = [
    {model: "Dell XPS 13", price: 1800},
    {model: "MacBook Pro 14", price: 2499},
    {model: "Lenovo ThinkPad X1", price: 2100},
    {model: "Asus Zephyrus G14", price: 1999},
];
const mostExpensive = laptops.reduce((max, laptop) =>
  laptop.price > max.price ? laptop : max
);
console.log(mostExpensive);

// 2
const samkutxedi = {
    width: 10,
    height: 67,
    getArea(){
        return this.width * this.height;
    }
};
console.log(samkutxedi.getArea());

// 3
const students = [
  { name: "Giorgi", score: 85, passed: true },
  { name: "Nika", score: 50, passed: false },
  { name: "Mariam", score: 92, passed: true },
  { name: "Luka", score: 60, passed: false }
];
students
  .filter(students => students.passed)
  .forEach(students => console.log(students.name));


//4
const products = [
  { title: "Pencil", price: 2},
  { title: "Notebook", price: 5},
  { title: "Backpack", price: 35},
  { title: "Ruler", price: 3},
  { title: "Calculator", price: 40}
];
const cheapTitles = products
  .filter(products => products.price < 10)
  .map(products => products.title);

console.log(cheapTitles);


// 5
const movies = [
  { title: "Inception", rating: 9 },
  { title: "Avatar", rating: 7.5 },
  { title: "Joker", rating: 8.2 },
  { title: "Tenet", rating: 6.9 }
];

const sorted = [...movies].sort((a,b) => a.rating - b.rating);
console.log(sorted);4


// 6
const phones = [
  { model: "iPhone 15", price: 1200 },
  { model: "Samsung Galaxy S24", price: 950 },
  { model: "Xiaomi Redmi 13", price: 250 },
  { model: "Pixel 8", price: 800 }
];
const cheapest = phones.reduce((min,p) => p.price < min.price ? p : min);
console.log(cheapest.model)


// 7
const books = [
  { title: "Harry Potter", pages: 500 },
  { title: "The Little Prince", pages: 120 },
  { title: "Lord of the Rings", pages: 700 },
  { title: "Animal Farm", pages: 250 },
];

books
  .filter(books => books.pages > 300)
  .forEach(books => console.log(books.title));



// 8
const phones = [
  { model: "iPhone 15", price: 1200},
  { model: "Samsung Galaxy S24", price: 950},
  { model: "Xiaomi Redmi 13", price: 250},
  { model: "Pixel 8", price: 800}
];
const sortedPhones = [...phones].sort((a, b) => a.price - b.price);
const total = sortedPhones.reduce((sum, p) => sum + p.price, 0);

console.log(sortedPhones);
console.log("sul:", total);

// P.S 
// ბოლო ნომერში არ გამოჰქონდა პასუხი და დანარჩენი ნომრები ამოვაკომენტარე და ისე დაბეჭდა პასუხი ;)
