import { useState } from "react"



function Login({handleLogin}) {
  const [email, setEmail] = useState("")
  const[password, setPassword] = useState("")

  const submitHandler = (event) =>{
    event.preventDefault()
    handleLogin(email,password)
    console.log("email:", email)
    console.log("password", password)
    setEmail("")
    setPassword("")
  }


  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 border-emerald-600 p-20 rounded-xl">
        <form onSubmit={(event)=>{
          submitHandler(event)
        }} className="flex flex-col items-center justify-center">
          <input required
          value={email}
            onChange={(event)=>{
              setEmail(event.target.value)
            }}          
          className="outline-none bg-transparent border-2 border-emerald-400 text-xl py-3 px-5 rounded-full placeholder:text-gray-400" type="email" placeholder="Enter your email: " />
          <input required 
          value={password}
          onChange={(event)=>{
            setPassword(event.target.value)
          }}
          className="outline-none bg-transparent border-2 border-emerald-400 text-xl py-3 px-5 mt-3 rounded-full placeholder:text-gray-400" type="password" placeholder="Enter your name: " />
          <button className="text-white outline-none border-none bg-emerald-400 text-xl py-3 px-5 mt-3 rounded-full ">LOG IN</button>
        </form>
      </div>
    </div>
  )
}

export default Login;