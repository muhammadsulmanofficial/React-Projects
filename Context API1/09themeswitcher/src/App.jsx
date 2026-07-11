import { useEffect, useState } from "react";
import { ThemeProvider } from "./contexts/theme";
import ThemeBtn from "./components/ThemeBtn";
import Card from "./components/Card";

function App() {
  const [themeMode, setThemeMode] = useState("light");

  const lightTheme = () => {
    setThemeMode("light");
  }

  const darkTheme = ()=> {
    setThemeMode("dark");
  }

  //Actual change in theme

  useEffect(()=>{
    document.querySelector('html').classList.remove("light","dark");
    document.querySelector('html').classList.add(themeMode);
  },[themeMode]);

  return (
    <ThemeProvider value={{themeMode, lightTheme, darkTheme}}>  {/* Provider default value ko override karta hai. deafult value say muraad theme.js me creatContext me object ki value */}
<div className="flex flex-wrap min-h-screen items-center">
  <div className="w-full">
    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
      <ThemeBtn/>
    </div>

    <div className="w-full max-w-sm mx-auto">
      <Card/>
    </div>
  </div>
</div>
    </ThemeProvider>
  );
}

export default App;












/* Complete dry run of all files
PART 1 — سب سے پہلے کون سی file execute ہوتی ہے؟

React میں execution flow ہمیشہ یہ ہوتا ہے:

Step 1:

main.jsx (یا index.jsx)

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)

✔ یہ App component کو call کرتا ہے

Step 2:

پھر execute ہوتا ہے:

App.jsx

یہ آپ کا main controller ہے

PART 2 — App.jsx complete dry run

آپ کا code:

const [themeMode, setThemeMode] = useState("light");
Step 1 — useState run ہوتا ہے

initial value:

themeMode = "light"

اب memory میں:

themeMode: "light"
Step 2 — functions create ہوتے ہیں
const lightTheme = () => {
setThemeMode("light");
}

یہ function theme کو light کرے گا

const darkTheme = () => {
setThemeMode("dark");
}

یہ dark کرے گا

Step 3 — useEffect run ہوتا ہے
useEffect(()=>{
document.querySelector('html').classList.remove("light","dark");
document.querySelector('html').classList.add(themeMode);
},[themeMode]);

اب سمجھیں carefully:

initial:

themeMode = light

تو یہ run ہوگا:

<html class="light">

✔ html tag پر class add ہوگئی

Step 4 — UI render ہوتا ہے
<ThemeProvider value={{themeMode, lightTheme, darkTheme}}>

یہ object create کرتا ہے:

{
themeMode: "light"
lightTheme: function
darkTheme: function
}

اور یہ پورے بچوں کو دے دیتا ہے:

ThemeBtn

Card

PART 3 — ThemeBtn.jsx dry run

یہ line:

const { themeMode, lightTheme, darkTheme } = useTheme();

یہ context سے value لے رہی ہے:

result:

themeMode = light
lightTheme = function
darkTheme = function
Step 2 — checkbox render ہوتا ہے
checked={themeMode === "dark"}

ابھی:

themeMode = light

تو:

checked = false

checkbox off ہے

Step 3 — user click کرتا ہے

checkbox ON

یہ function run:

onchangeBtn

یہ:

const darkModeStatus = e.currentTarget.checked;

value:

true

پھر:

darkTheme();

call ہوتا ہے

Step 4 — darkTheme function run ہوتا ہے

یہ App.jsx میں defined تھا:

setThemeMode("dark");

اب state change:

themeMode = dark
Step 5 — useEffect دوبارہ run ہوتا ہے

یہ run ہوگا:

<html class="dark">
PART 4 — Tailwind کیسے dark apply کرتا ہے؟

آپ کی config:

darkMode: "class",

اس کا مطلب:

اگر html پر class ہو:

dark

تو Tailwind apply کرے گا:

Example:

Card میں:

dark:bg-gray-800

اس کا مطلب:

اگر html میں dark ہو:

background gray ہو جائے گا

PART 5 — Card.jsx dry run

یہ simple UI component ہے

یہ context use نہیں کر رہا

یہ Tailwind class use کر رہا:

Example:

bg-white
dark:bg-gray-800

light mode:

white

dark mode:

gray

PART 6 — ThemeContext dry run

آپ کا code:

export const ThemeContext = createContext({
themeMode: "light",
darkTheme: ()=> {},
lightTheme: ()=> {},
});

یہ default value ہے

Step 2:
export const ThemeProvider = ThemeContext.Provider

یہ provider create کرتا ہے

Step 3:
export default function useTheme() {
return useContext(ThemeContext)
}

یہ custom hook ہے

یہ context access کرتا ہے

PART 7 — Complete Flow Diagram

Start:

main.jsx
 ↓
App.jsx
 ↓
useState light
 ↓
html class = light
 ↓
ThemeProvider value pass
 ↓
ThemeBtn receive value
 ↓
User click
 ↓
setThemeMode(dark)
 ↓
useEffect run
 ↓
html class = dark
 ↓
Tailwind apply dark theme
 ↓
UI dark
PART 8 — اصل راز (MOST IMPORTANT)

Theme change ہو رہا ہے صرف اس line سے:

document.querySelector('html').classList.add(themeMode);

یہ:

html class="dark"

کر دیتا ہے

اور Tailwind خود theme change کر دیتا ہے

PART 9 — industry comparison

آپ نے پوچھا:

اوپر والا code بہتر یا نیچے والا؟

Answer:

✔ آپ کا code 95% industry level ہے

کیونکہ آپ use کر رہے:

✔ Context API
✔ Custom hook
✔ Tailwind dark mode
✔ useEffect
✔ clean architecture

Industry میں exact یہی pattern use ہوتا ہے

Example structure:

contexts/
theme.js

components/
ThemeBtn.jsx

App.jsx

*/
