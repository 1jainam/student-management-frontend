export function formatCurrency(
     value: number | string = "",
     remainingGroup: 2 | 3 = 2
   ) {
     const numStr =
       typeof value === "number"
         ? value.toString()
         : value.replace(/,/g, "");
   
     // Handle negative numbers
     const isNegative = numStr.startsWith("-");
     const cleanNumber = isNegative ? numStr.slice(1) : numStr;
     const [integerPart, decimalPart] = cleanNumber.split(".");

     const lastThree = integerPart.slice(-3);
     const remaining = integerPart.slice(0, -3);
   
     let formatted = lastThree;
   
     if (remaining) {
       formatted =
         remaining.replace(
           new RegExp(`\\B(?=(\\d{${remainingGroup}})+(?!\\d))`, "g"),
           ","
         ) +
         "," +
         lastThree;
     }

     const finalValue = decimalPart
     ? `${formatted}.${decimalPart}`
     : formatted;
   
     return isNegative ? "-" + finalValue : finalValue;
   }
   