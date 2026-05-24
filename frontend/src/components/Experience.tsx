import React from 'react'

const Experience = ({data}) => {
    let parsedData;

    try {
      parsedData = typeof data === "string" ? JSON.parse(data) : data;
    } catch (e) {
      parsedData = null;
    }
  return (
    <div className='text-left'>
        <span className='text-left text-green-600'>Experience</span>
        <div className='border border-green-600 w-full'/>
        <div className='flex flex-col'>
            <div className='flex flex-row justify-between'>
                <span className='text-left text-sm'>{parsedData?.Exp1}</span>
                <span className='text-xs'>{parsedData?.Date1}</span>
            </div>
            <span className='text-left text-xs text-green-600'>{parsedData?.Desg1}</span>
            <span className='text-left text-[11px]'>
                <li className='leading-none mt-2'>{parsedData?.Desc1}</li>
                <li className='leading-none my-2'>{parsedData?.Desc2}</li>
                <li className='leading-none'>{parsedData?.Desc3}</li>
                <li className='leading-none my-2'>{parsedData?.Desc4}</li>
                <li className='leading-none'>{parsedData?.Desc5}</li>
            </span>
        </div>
        <div className='flex flex-col mt-2'>
            <div className='flex flex-row justify-between'>
                <span className='text-left text-sm'>{parsedData?.Exp2}</span>
                <span className='text-xs'>{parsedData?.Date2}</span>
            </div>
            <span className='text-left text-xs text-green-600'>{parsedData?.Desg2}</span>
            <span className='text-left text-[11px]'>
                <li className='leading-none mt-2'>{parsedData?.Des1}</li>
                <li className='leading-none my-2'>{parsedData?.Des2}</li>
                <li className='leading-none'>{parsedData?.Des3}</li>
                <li className='leading-none my-2'>{parsedData?.Des4}</li>
                
            </span>
        </div>
    </div>
  )
}

export default Experience