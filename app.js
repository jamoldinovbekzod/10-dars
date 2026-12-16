// bitta funksiya yasang u array qabil qilsin shu arrayni ichida faqat raqamlarni
//  olib yangi arrayga joylab osha yangi arrayni qaytarsin

// let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let juft = [];
// let toq = [];

// for (let i = 0; i < nums.length; i++) {
//     if (nums[i] % 2 === 0) {
//         juft.push(nums[i]);
//     } else {
//         toq.push(nums[i]);
//     }
// }
// console.log("juft", juft);
// console.log("toq", toq);

// let nums = [1, 2, 2, 3, 4, 5, 5, 6, 7, 8, 8, 9];
// let takroriy = [];
// let takrorsiz = [];

// for (let i = 0; i < nums.length; i++){
//     if (nums[i] === nums[i]) {
//         takroriy.push(nums[i]);
//     } else {
//         takrorsiz.push(nums[i]);
//     }
// }
// console.log('takroriy', takroriy);
// console.log("takrorsiz", takrorsiz);

//                                                                Uyga vazifa

// 1. Dublikatlarni olib tashlash: Raqamli massiv qabul qiladigan funksiya yozing va undagi takroriy
// sonlarni olib tashlab, faqat noyob (takrorlanmas) sonlardan iborat yangi massiv qaytarsin.

// function takrorniOchir(sonlar) {
//     let yangi = [];

//     for (let i = 0; i < sonlar.length; i++) {
//         if (!yangi.includes(sonlar[i])) {
//             yangi.push(sonlar[i]);
//         }
//     }

//     return yangi;
// }

// console.log(takrorniOchir([1, 2, 3, 3, 4, 5, 5]));

// 2. Massiv yig'indisini hisoblash: Raqamli massivdagi barcha sonlarning yig'indisini hisoblab
// qaytaruvchi funksiya tuzing. Massiv bo'sh bo'lsa 0 qaytarsin.

// function yigindi(sonlar) {
//     let umumiy = 0;

//     for (let i = 0; i < sonlar.length; i++) {
//         umumiy += sonlar[i];
//     }

//     return umumiy;
// }

// console.log(yigindi([1, 2, 3, 4, 5]));

// 3. Eng katta sonni topish: Raqamli massiv ichidagi eng katta qiymatga ega sonni topib
// qaytaruvchi funksiya yozing (manfiy sonlar ham bo'lishi mumkinligini inobatga oling).

// function maxSon(sonlar) {
//     let max = sonlar[0];

//     for (let i = 1; i < sonlar.length; i++) {
//         if (sonlar[i] > max) {
//             max = sonlar[i];
//         }
//     }

//     return max;
// }

// console.log(maxSon([-10, -5, 30, -2, -15]));

// 4. Element indeksini qaytarish: Funksiyaga massiv ( arr ) va qidirilayotgan qiymat ( item )
// berilsin. Agar item massiv ichida bo'lsa, uning indeksini, aks holda -1 qaytarsin.

// function arry(arr, item) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === item) {
//             return i;
//         }
//     }
//     return -1;
// }
// console.log(arry([10, 20, 30, 40, 50], 30));

// 5. Stringni teskari o'girish: Berilgan matn ( string ) satrini teskari tartibda qaytaruvchi funksiya
// yozing (masalan, "salom" → "molas" ).

// function teskariYoz(soz) {
//     let yangi = [];
//     for (let i = soz.length - 1; i >= 0; i--){
//         yangi += soz[i];
//     }
//     return yangi;
// }
// console.log(teskariYoz("salom"));

// 6. Eng qimmat mahsulot: products massividan narxi ( price ) eng yuqori bo'lgan mahsulot
// obyektini topib qaytaruvchi funksiya yozing.
// let products = [
//     { name: "Telefon", price: 500 },
//     { name: "Noutbuk", price: 1200 },
//     { name: "Planshet", price: 700 },
//     { name: "Monitor", price: 400 },
// ];
// function engQimmat(products) {
//     let max = products[0];
//     for (let i = 1; i < products.length; i++) {
//         if (products[i].price > max.price) {
//             max = products[i];
//         }
//     }
//     return max;
// }
// console.log(engQimmat(products));

// 7. Yangi mahsulot qo'shish: products massiviga yangi mahsulot qo'shadigan funksiya yozing.
// Yangi mahsulotning id qiymati mavjud eng katta id dan avtomatik 1 taga ko'p bo'lsin (asl
// massivni o'zgartirmasdan yangi massiv qaytaring).

// let products = [
//     { id: 1, name: "Telefon", price: 500 },
//     { id: 2, name: "Noutbuk", price: 1200 },
//     { id: 3, name: "Monitor", price: 400 },
// ];
// function yangiMahsulot(products, yangi) {
//     let maxId = 0;
//     for (let i = 0; i < products.length; i++) {
//         if (products[i].id > maxId) {
//             maxId = products[i].id;
//         }
//     }
//     yangi.id = maxId + 1;
//     return [...products, yangi];
// }
// let natija = yangiMahsulot(products, {
//     name: "Klaviatura",
//     price: 100,
// });
// console.log(natija);

// 8. Mahsulotni o'chirish: Berilgan id bo'yicha mos mahsulotni products massividan o'chirib,
// qolgan mahsulotlardan iborat yangi massiv qaytaruvchi funksiya tuzing.

// let products = [
//     { id: 1, name: "Telefon", price: 500 },
//     { id: 2, name: "Noutbuk", price: 1200 },
//     { id: 3, name: "Monitor", price: 400 },
//     { id: 4, name: "Klaviatura", price: 100 },
// ];
// function ochirish(products, id) {
//     let yangi = [];
//     for (let i = 0; i < products.length; i++) {
//         if (products[i].id !== id) {
//             yangi.push(products[i]);
//         }
//     }
//     return yangi;
// }
// console.log(ochirish(products, 2));

// 9. Barchasiga chegirma yoqish: Funksiyaga chegirma foizi ( discountPercent , masalan 15 )
// berilsin. Barcha mahsulotlarning narxini shu foizga kamaytirib ( price - (price *
// discountPercent) / 100 ), yangi massiv qaytaring.

// let products = [
//     { id: 1, name: "Telefon", price: 500 },
//     { id: 2, name: "Noutbuk", price: 1200 },
//     { id: 3, name: "Monitor", price: 400 },
// ];
// function chegirma(products, discountPercent) {
//     let yangi = [];
//     for (let i = 0; i < products.length; i++) {
//         yangi.push({
//             ...products[i],
//             price:
//                 products[i].price - (products[i].price * discountPercent) / 100,
//         });
//     }
//     return yangi;
// }
// console.log(chegirma(products, 15));

// 10. Kategoriya bo'yicha filtrlash: Berilgan kategoriya nomi (masalan, "Elektronika" ) bo'yicha
// faqat shu kategoriyaga tegishli mahsulotlarni qaytaruvchi funksiya yozing (katta-kichik harflarga
// sezgir bo'lmasin).

// let products = [
//     { id: 1, name: "Telefon", category: "Elektronika" },
//     { id: 2, name: "Noutbuk", category: "Elektronika" },
//     { id: 3, name: "Stol", category: "Mebel" },
//     { id: 4, name: "Stul", category: "Mebel" },
// ];
// function filterCategory(products, kategoriya) {
//     let yangi = [];
//     for (let i = 0; i < products.length; i++) {
//         if (products[i].category.toLowerCase() === kategoriya.toLowerCase()) {
//             yangi.push(products[i]);
//         }
//     }
//     return yangi;
// }
// console.log(filterCategory(products, "elektronika"));

// 11. Narx oralig'idagi mahsulotlar: minPrice va maxPrice qiymatlari berilsin. Narxi shu oraliqda
// (chegaralar bilan birga) bo'lgan mahsulotlarni topib qaytaring.

// let products = [
//     { id: 1, name: "Telefon", price: 500 },
//     { id: 2, name: "Noutbuk", price: 1200 },
//     { id: 3, name: "Monitor", price: 400 },
//     { id: 4, name: "Klaviatura", price: 100 },
//     { id: 5, name: "Planshet", price: 700 },
// ];
// function narxOraligi(products, minPrice, maxPrice) {
//     let yangi = [];
//     for (let i = 0; i < products.length; i++) {
//         if (products[i].price >= minPrice && products[i].price <= maxPrice) {
//             yangi.push(products[i]);
//         }
//     }
//     return yangi;
// }
// console.log(narxOraligi(products, 400, 700));

// 12. Umumiy savat summasi: Berilgan id lar massiviga (masalan, [1, 3, 10] ) mos keluvchi
// mahsulotlarning umumiy narxini hisoblovchi funksiya yozing.

// let products = [
//     { id: 1, name: "Telefon", price: 500 },
//     { id: 2, name: "Noutbuk", price: 1200 },
//     { id: 3, name: "Monitor", price: 400 },
//     { id: 4, name: "Klaviatura", price: 100 },
// ];
// function savat(products, idd) {
//     let umumiy = 0;
//     for (let i = 0; i < products.length; i++) {
//         if (idd.includes(products[i].id)) {
//             umumiy += products[i].price;
//         }
//     }
//     return umumiy;
// }
// console.log(savat(products, [1, 3, 4]));

// 13. Narx bo'yicha saralash: products massividagi mahsulotlarni narxi bo'yicha arzonidan
// qimmatiga ( "asc" ) yoki qimmatidan arzoniga ( "desc" ) tartiblab qaytaruvchi funksiya yozing.

// 14. Kategoriya bo'yicha guruhlash: products massivini kategoriyalar kesimida guruhlab, natijani
// obyekt ko'rinishida qaytaring (masalan: { Elektronika: [...], "Maishiy texnika": [...]
// } ).

// let products = [
//     { id: 1, name: "Telefon", category: "Elektronika" },
//     { id: 2, name: "Noutbuk", category: "Elektronika" },
//     { id: 3, name: "Muzlatkich", category: "Maishiy texnika" },
//     { id: 4, name: "Televizor", category: "Elektronika" },
//     { id: 5, name: "Kir yuvish mashinasi", category: "Maishiy texnika" },
// ];

// function guruhlash(products) {
//     let yangi = {};
//     for (let i = 0; i < products.length; i++) {
//         let kategoriya = products[i].category;
//         if (yangi[kategoriya] === undefined) {
//             yangi[kategoriya] = [];
//         }
//         yangi[kategoriya].push(products[i]);
//     }
//     return yangi;
// }
// console.log(guruhlash(products));

// 15. Har bir kategoriyadagi mahsulotlar soni: Har bir kategoriya nomini kalit va undagi mahsulotlar
// sonini qiymat qilib qaytaruvchi obyekt hosil qiling.

// 16. Juft va toq sonlarni ajratish: Raqamli massivni qabul qilib, { even: [...], odd: [...] }
// ko'rinishida juft va toq sonlarga ajratib beruvchi funksiya yozing.

// let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let juft = [];
// let toq = [];

// for (let i = 0; i < nums.length; i++) {
//     if (nums[i] % 2 === 0) {
//         juft.push(nums[i]);
//     } else {
//         toq.push(nums[i]);
//     }
// }
// console.log("juft", juft);
// console.log("toq", toq);

// 17. Ikkinchi eng katta son: Raqamli massiv ichidan eng katta sondan keyingi ikkinchi eng katta
// sonni topib qaytaruvchi funksiya tuzing.

// function ikkinchiKatta(arr) {
//     let max = arr[0];
//     let ikkinchi = arr[1];
//     if (ikkinchi > max) {
//         let vaqtincha = max;
//         max = ikkinchi;
//         ikkinchi = vaqtincha;
//     }
//     for (let i = 2; i < arr.length; i++) {
//         if (arr[i] > max) {
//             ikkinchi = max;
//             max = arr[i];
//         } else if (arr[i] > ikkinchi && arr[i] < max) {
//             ikkinchi = arr[i];
//         }
//     }
//     return ikkinchi;
// }
// console.log(ikkinchiKatta([10, 5, 30, 20, 40]));

// 18. Massivni tekislash (Flatten): Ichma-ich joylashgan sonli massivlarni (masalan, [1, [2, 3],
// [4, [5]]] ) bitta oddiy massivga ( [1, 2, 3, 4, 5] ) aylantiruvchi funksiya yozing.

// 19. Eng ko'p takrorlangan element: Massivda eng ko'p uchraydigan elementni va u necha marta
// takrorlanganini aniqlovchi funksiya yozing.

// function takror(arr) {
//     let maxSon = arr[0];
//     let maxSoni = 0;
//     for (let i = 0; i < arr.length; i++) {
//         let sanoq = 0;
//         for (let j = 0; j < arr.length; j++) {
//             if (arr[i] === arr[j]) {
//                 sanoq++;
//             }
//         }
//         if (sanoq > maxSoni) {
//             maxSoni = sanoq;
//             maxSon = arr[i];
//         }
//     }
//     return {
//         son: maxSon,
//         takrorlanish: maxSoni,
//     };
// }
// console.log(takror([1, 2, 3, 2, 4, 2, 5, 3]));

// 20. Nomi bo'yicha qidiruv va o'rtacha narx: Berilgan kalit so'z (masalan, "smart" yoki "quloq" )
// nomi tarkibida uchraydigan mahsulotlarni toping va agar topilsa, ularning o'rtacha narxini ham
// hisoblab qaytaring
