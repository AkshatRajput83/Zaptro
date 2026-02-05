import React from 'react'

const getPages = (current, total) =>{
    const pages = [];
    if(total <= 5){
        for (let i =1; i <= total; i++){
            pages.push(i)
        }
    }else {
        if(current <= 3) {
            pages.push(1,2,3,'...', total)
        } else if (current >= total-2){
            pages.push(1,'...', total-2, total-1, total)
        } else {
            pages.push(1, '...', current-1, current, current+1, '...', total)
        }
    }
    return pages;
}

const Pagination = ({page, pageHandler, dynamicPage}) => {
  return (
    <div className='mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-2 md:gap-4 px-2'>
        <button 
        disabled={page===1} 
        className={`${page === 1 ? "bg-red-400 cursor-not-allowed":"bg-red-500 hover:bg-red-600 cursor-pointer"} text-white px-3 md:px-4 py-1 md:py-2 rounded-md transition text-sm md:text-base font-medium`}
        onClick={()=>pageHandler(page - 1)}
        >Prev</button>
        <div className='flex flex-wrap gap-1 md:gap-2 justify-center'>
          {
              getPages(page, dynamicPage)?.map((item, index) =>{
                  return (
                      <span key={index} 
                      onClick={()=> typeof item === "number" && pageHandler(item)}
                      className={`${item === '...' ? 'cursor-default' : 'cursor-pointer hover:text-red-500'} ${item === page ? "font-bold text-red-600 bg-red-50 px-2 md:px-3 py-1 md:py-2 rounded-md": "text-black px-2 md:px-3 py-1 md:py-2"} text-sm md:text-base transition`}
                      >
                          {item}
                      </span>
                  )
              })
          }
        </div>
        <button 
        disabled={page===dynamicPage} 
        className={`${page === dynamicPage ? "bg-red-400 cursor-not-allowed":"bg-red-500 hover:bg-red-600 cursor-pointer"} text-white px-3 md:px-4 py-1 md:py-2 rounded-md transition text-sm md:text-base font-medium`}
        onClick={()=>pageHandler(page + 1)}
        >Next</button>
    </div>
  )
}

export default Pagination
