import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

const Input = ({ label, value, onChange, placeholder, type }) => {
  const [showPassword, setshowPassword] = useState(false)

  const toggleShowPassword = () => {
    setshowPassword(!showPassword)
  }

  return (
    <div className="mb-4">
      <label className="text-[13px] text-slate-800 block mb-1">
        {label}
      </label>

      <div className="relative">
        <input
          className="w-full bg-transparent outline-none border border-gray-300 rounded-md py-2 px-3 pr-10 text-gray-700 leading-tight focus:outline-none focus:border-blue-500 transition-colors"
          type={
            type === "password"
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e)}
        />

        {type === "password" && (
          <span
            className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
            onClick={toggleShowPassword}
          >
            {showPassword ? <EyeOff 
            size={16}
            text-color="purple"
             /> :
              <Eye 
             size={16}
                text-color="purple"
              />}
          </span>
        )}
      </div>
    </div>
  )
}

export default Input
