# TypeScript Generics দিয়ে Reusable ও Strictly Typed কোড লেখার উপায়
## Introduction

Generics শেখার আগে আমি একই function বারবার লিখতাম শুধু type এর জন্য। string এর জন্য আলাদা, number এর জন্য আলাদা। এটা অনেক বিরক্তিকর ছিল, এবং extra কোড লিখতে হতো।

Generics শিখে বুঝলাম এই সমস্যা সমাধান করার জন্যই Generics আছে, যা দিয়ে dynamically type set করা যায়।

---

## Generics ছাড়া আগে যেভাবে করতাম

```typescript
// শুধু type এর জন্য একই কাজ হওয়া সত্ত্বেও একটা function দুইবার লিখতে হতো
const getFirstString= (arr: string[]): string=> {
  return arr[0];
}

const getFirstNumber= (arr: number[]): number=> {
  return arr[0];
}
```

---

## Generics দিয়ে যেভাবে সমাধান করলাম

```typescript
const getFirst= <T>(arr: T[]): T=> {
  return arr[0];
}

const name = getFirst(["rana", "babu"]); 
const score = getFirst([95, 87]);         
```

`<T>` হলো একটা placeholder। function call করার সময় TypeScript নিজেই বুঝে নেয় T আসলে কি type।

---

## Conclusion

Generics শেখার পর আমাকে আর extra কোড লিখতে হয় না। আমি dynamically type handle করতে পারি, আর type safety ও cheak করতে পারি। শুরুতে `<T>` বুঝতে একটু কষ্ট হয়েছিল, কিন্তু এখন মনে হয় এটা আমার অনেক extra কাজ কমিয়ে দিয়েছে।