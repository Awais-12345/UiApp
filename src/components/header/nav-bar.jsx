
import { menuItems } from './menu-items'

const Navbar = () => {
  return (
    <div className="flex space-x-6">
      {menuItems.map((item, index) => (
        <p
          key={index}
          className={`text-[#7D8978] font-manrope font-semibold text-[16px] leading-[30px] cursor-pointer 
            ${item.name === 'Home' ? 'hover:text-black' : 'hover:text-green-600'}`}
        >
          {item.name}
        </p>
      ))}
    </div>
  )
}

export { Navbar }
