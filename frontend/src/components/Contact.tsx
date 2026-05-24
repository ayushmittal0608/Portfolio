import React, { useState } from 'react'
import { AiFillGithub, AiFillLinkedin, AiFillCode } from 'react-icons/ai'
import { CheckIcon } from 'lucide-react';

const Contact = ({data}) => {
    const [name, setName] = useState("");
    const [email, setEmail] =  useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [successModal, setSuccessModal] = useState(false);
    const [errorModal, setErrorModal] = useState(false);
    const [errors, setErrors] = useState({});
    if (!data) {
    return (
      <div className="placeholder w-full h-full flex flex-col items-center justify-center text-zinc-500 font-mono border border-dashed border-zinc-800 rounded-lg p-8">
        <div className="animate-pulse mb-2 text-emerald-500">Waiting for user's command...</div>
        <div className="text-xs text-zinc-600">Type 'ayush' inside the console to mount profile telemetry data.</div>
      </div>
    );
  }

    let parsedData;

    try {
      parsedData = typeof data === "string" ? JSON.parse(data) : data;
    } catch (e) {
      parsedData = null;
    }

    const validate = () => {
      const newErrors = {};

      if (!name.trim()) {
        newErrors.name = "Name is required";
      }

      if (!email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newErrors.email = "Invalid email format";
      }

      if (!phone.trim()) {
        newErrors.phone = "Phone is required";
      } else if (!/^\d{10}$/.test(phone)) {
        newErrors.phone = "Phone must be 10 digits";
      }

      if (!message.trim()) {
        newErrors.message = "Message is required";
      } 

      setErrors(newErrors);

      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
      e.preventDefault();

      if (!validate()) return;

      const payload = {
        name,
        email,
        phone,
        message,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSuccessModal(true);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        setErrorModal(true);
      }
    };

    return (
        <div className='text-left'>
          <span className='text-center text-green-600'>Contact Us</span>
          <div className='border border-green-600 w-full'/>
          <div className='flex flex-col'>
            <span className='text-sm text-left '>{parsedData?.Heading}</span>
             <span className='text-[12px] leading-none text-left mb-2'>{parsedData?.Message}</span>
            <input 
              type='name' 
              value={name}
              placeholder='Full Name' 
              className='border p-1 mt-1 text-[10px]'
              onChange={(e) => setName(e.target.value)}  
            />
            {errors.name && (
              <p className="text-red-500 text-[10px] ml-2">{errors.name}</p>
            )}
            <input 
              type='email' 
              placeholder='Email' 
              value={email}
              className='border p-1 mt-1 text-[10px]'
              onChange={(e) => setEmail(e.target.value)}  
            />
            {errors.email && (
              <p className="text-red-500 text-[10px] ml-2">{errors.email}</p>
            )}
            <input 
              type='tel' 
              placeholder='Mobile Number' 
              value={phone}
              className='border p-1 mt-1 text-[10px]'
              maxLength={10}
              onChange={(e) => setPhone(e.target.value)}  
            />
            {errors.phone && (
              <p className="text-red-500 text-[10px] ml-2">{errors.phone}</p>
            )}
            <textarea
              placeholder='Message...' 
              value={message}
              className='border p-1 mt-1 text-[10px] min-h-[50px] max-h-[65px]'
              onChange={(e) => setMessage(e.target.value)}
            />
            {errors.message && (
              <p className="text-red-500 text-[10px] ml-2">{errors.message}</p>
            )}
            <button type="submit" 
            className='cursor-pointer p-2 text-xs mt-1 border border-green-600 w-[80px]'
            onClick={handleSubmit}
            >
              Submit
            </button>
            <div className='flex flex-row mt-2 gap-2'>
              <a href="https://github.com/ayushmittal0608" target="_blank" rel="noopener noreferrer">
                <AiFillGithub size={20} className='cursor-pointer'/>
              </a>
              <a href="https://leetcode.com/u/mittalayush2003" target="_blank" rel="noopener noreferrer">
                <AiFillCode size={20} className='cursor-pointer'/>
              </a>
              <a href="https://linkedin.com/in/ayush-mittal-1b2059228/" target="_blank" rel="noopener noreferrer">
                <AiFillLinkedin size={20} className='cursor-pointer'/>
              </a>
            </div>
          </div>
          {successModal &&
            <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
    
              <div className="bg-black border border-green-600 p-6 rounded-md w-[300px] text-center">
                
                <span className="text-green-500 text-lg font-semibold">
                  Success
                </span>
                <p className="text-xs text-zinc-300 mt-2">
                  Your message has been sent successfully.
                </p>

                <button
                  className="mt-4 px-4 py-1 text-xs border border-green-600 cursor-pointer hover:bg-green-600 hover:text-black transition"
                  onClick={() => setSuccessModal(false)}
                >
                  Close
                </button>

              </div>

            </div>
          }
          {errorModal &&
            <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
    
              <div className="bg-black border border-green-600 p-6 rounded-md w-[300px] text-center">
                
                <span className="text-green-500 text-lg font-semibold">
                  Error
                </span>
                <p className="text-xs text-zinc-300 mt-2">
                  Your request has been failed.
                </p>

                <button
                  className="mt-4 px-4 py-1 text-xs border border-green-600 cursor-pointer hover:bg-green-600 hover:text-black transition"
                  onClick={() => setErrorModal(false)}
                >
                  Close
                </button>

              </div>

            </div>
          }
        </div>
    )
}

export default Contact;
