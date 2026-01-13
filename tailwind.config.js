/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', // 扫描 app 目录下所有文件
    './context/**/*.{js,ts,jsx,tsx}',  // 扫描 context 目录
    './lib/**/*.{js,ts}',              // 扫描 lib 目录
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}