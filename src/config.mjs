import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const OUT = path.join(ROOT, "public");
export const CACHE_FILE = path.join(ROOT, "data", "cache.json");
export const SITE = "https://icurrency.app";
export const RATES_URL = "https://d117go9j4500bn.cloudfront.net/icurrency/rates.json";
export const HISTORY = "https://0aot5x5r1j.execute-api.us-east-1.amazonaws.com/prod/icurrency/history";
export const PLAY = (c) => `https://play.google.com/store/apps/details?id=com.currencyapp&referrer=utm_source%3Dicurrency.app%26utm_medium%3Dweb%26utm_campaign%3D${c}`;
export const APPSTORE = (c) => `https://apps.apple.com/app/id1440368328?pt=icurrency&ct=${c}&mt=8`;

// Fiat currencies ordered by relevance. Codes missing from the feed are skipped.
export const FIAT = ["USD","EUR","GBP","JPY","THB","AUD","CAD","CHF","CNY","INR","KRW","MYR","SGD","HKD","IDR","VND","PHP","MXN","BRL","TRY","AED","SAR","ZAR","NZD","SEK","NOK","DKK","PLN","CZK","HUF","RON","ILS","EGP","MAD","TWD","ARS","CLP","COP","PEN","PKR","BDT","LKR","NPR","KHR","LAK","GEL","KZT","UZS","QAR","KWD","BHD","OMR","JOD","NGN","KES","GHS","TZS","ISK","RSD","BGN","UAH","RUB","MUR","MVR","FJD","DOP","CRC","GTQ","JMD","UYU","BOB","PYG","TND","XOF","XAF","ETB","BAM","MKD","ALL","MMK","DZD"];
export const CRYPTO = ["BTC","ETH","USDT","BNB","SOL","XRP","USDC","ADA","DOGE","TRX"];
export const CRYPTO_FIAT = ["USD","EUR","GBP","JPY","INR","AUD","CAD","BRL","TRY","NGN","PHP","THB"];
export const SYMBOL = { USD:"$",EUR:"€",GBP:"£",JPY:"¥",THB:"฿",AUD:"A$",CAD:"C$",CHF:"CHF",CNY:"¥",INR:"₹",KRW:"₩",MYR:"RM",SGD:"S$",HKD:"HK$",IDR:"Rp",VND:"₫",PHP:"₱",MXN:"MX$",BRL:"R$",TRY:"₺",AED:"د.إ",SAR:"﷼",ZAR:"R",NZD:"NZ$",SEK:"kr",NOK:"kr",DKK:"kr",PLN:"zł",CZK:"Kč",HUF:"Ft",RON:"lei",ILS:"₪",EGP:"E£",TWD:"NT$",ARS:"AR$",CLP:"CL$",COP:"CO$",PEN:"S/",PKR:"Rs",BDT:"৳",LKR:"Rs",NPR:"Rs",KHR:"៛",LAK:"₭",GEL:"₾",KZT:"₸",NGN:"₦",KES:"KSh",GHS:"₵",UAH:"₴",RUB:"₽",ISK:"kr",BTC:"₿",ETH:"Ξ" };
