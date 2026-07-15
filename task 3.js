let currentDate = new Date();

console.log(
  "India Time: " +
  currentDate.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata"
  })
);

console.log(
  "New York Time: " +
  currentDate.toLocaleString("en-US", {
    timeZone: "America/New_York"
  })
);

console.log(
  "Tokyo Time: " +
  currentDate.toLocaleString("en-JP", {
    timeZone: "Asia/Tokyo"
  })
);