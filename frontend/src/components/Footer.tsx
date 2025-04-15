import React from 'react'

const Footer = () => {
  return (
    <footer className="pt-8 border-t border-gray-700 bg-gray-800 text-center text-gray-400 py-6 w-full">
        <p>© {new Date().getFullYear()} Car Market Global. Все права защищены.</p>
        {/* <p><a 
            href="https://t.me/zetlock17" 
            target="_blank" 
            rel="noopener noreferrer"
          >Разработчик сайта: Крыгин Алексей (@zetlock17)</a></p> */}
    </footer>
  )
}

export default Footer