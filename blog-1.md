# `any` vs `unknown`  আর Type Narrowing

## Introduction

TypeScript শেখার শুরুতে আমি যেখানে বুঝতে পারতাম না এখানে কী type হবে, সেখানে আমি `any` দিয়ে দিতাম। মনে হতো problem solve হয়ে গেছে। কিন্তু আসলে problem টা লুকিয়ে রাখতাম, solve হতো না, আবার এর জন্য TypeScript আমাকে কোনো string বা number method ও suggest করত না।

পরে বুঝলাম `any` হলো TypeScript এর সবচেয়ে বড় ভুল, এটা দিয়ে কোনো লাভ নাই আবার না দিয়েও লাভ নাই। আর `unknown` হলো এর সঠিক বিকল্প, যা type check করতে বাধ্য করে আমাকে।

---

## `any` এর সমস্যা

`any` দিলে TypeScript কোনো কিছু check করে না। সব কিছু allow করে দেয়।

```typescript
const getData= (data: any)=> {
  console.log(data.toUpperCase());
}

getData(42); // Runtime এ Error দিবে, number কে তো toUpperCase করা যায় না
```

TypeScript কোনো error দেখাবে না, কিন্তু run করতে গিয়ে crash করবে। তাহলে আমার TypeScript use করে কী লাভ হলো।

---

## `unknown` এর ভালো দিক

`unknown` ও যেকোনো value নেয়, কিন্তু সরাসরি use করতে দেয় না। আগে type check করতে বাধ্য করে।

```typescript
const getData= (data: unknown)=> {
  if (typeof data === "string") {
    console.log(data.toUpperCase()); // আগে typeof দিয়ে type check করে confirm হয়ে method apply করা
  }
}
```

এই যে এই condition `if (typeof data === "string")` দিয়ে check করলাম, এটাই হলো Type Narrowing।

---

## Type Narrowing

```typescript
const show= (value: unknown): string=> {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(2);
  if (typeof value === "boolean") return value ? "true":"false";
  return "unknown";
}
```

প্রতিটা `if` এর ভেতরে TypeScript জানে value টা কী। বাইরে সে জানে না। এইভাবেই narrowing কাজ করে।

এভাবেই unknown type এর data কে type narrowing এর মাধ্যমে check করে data কী type তা confirm হতে পারি।

---

## Conclusion

এখন আমি আর `any` use করি না। যেখানে type বুঝতে পারি না, সেখানে `unknown` দিই। আর type narrowing দিয়ে specific type এ নামিয়ে আনি। code একটু বেশি লিখতে হয়, কিন্তু runtime এ crash অনেক কমে যায়।