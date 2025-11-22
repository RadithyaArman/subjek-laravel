const plugin = require('flowbite/plugin');

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./resources/**/*.{html,js,php,vue,blade.php'],
    // darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
            'body':['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'],
            'sans': ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'],
            },
            colors: {
                primary: {"50":"#eff6ff","100":"#dbeafe","200":"#bfdbfe","300":"#93c5fd","400":"#60a5fa","500":"#3b82f6","600":"#2563eb","700":"#1d4ed8","800":"#1e40af","900":"#1e3a8a","950":"#172554"}
            }
        }    
    },
    plugins: [require("flowbite/plugin"), plugin("flowbite-typography")],
    safelist: ['bg-red-200', 'bg-green-200', 'bg-blue-200', 'bg-yellow-200'],
}



// /** @type {import('tailwindcss').Config} */
// module.exports = {
//     darkMode: 'class',
//     theme: {
//         extend: {
//             spacing: {
//                 13: '3.25rem',
//             },
//             fontFamily: {
//                 inter: ['Inter'],
//                 roboto: ['Roboto'],
//             },
//             colors: {
//                 wpu: '#bada55',
//                 kopi: '#c0ffee',
//             },
//             animation: {
//                 'spin-slow': 'spin 3s linear infinite',
//                 'spin-fast': 'spin 0.1s linear infinite',
//                 'spin-super-fast': 'spin 0.01s linear infinite',
//                 'goyang': 'goyang 1s ease-in-out infinite',
//             },
//             keyframes: {
//                 goyang: {
//                     '0%, 100%' : { transform: 'rotate(-3deg)' },
//                     '50%' : { transform: 'rotate(10deg)' },
//                 }  
//             },

//         } 
//     }
// }