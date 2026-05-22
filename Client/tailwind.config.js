///** @type {import('tailwindcss').Config} */
//import tailwindcss from '@tailwindcss/vite'

//export default {
  //content: [
  //  "./src/**/*.{js,ts,jsx,tsx}",],
    
  //theme: {extend: {},},
    
  
  //plugins: [tailwindcss(),],}
    
  
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // Bunu eklemeyi unutma!
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [], // Buradaki tailwindcss() çağrısını sil
}

