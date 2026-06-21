import React, { useState, useEffect } from 'react'

const App = () => {
  
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')

  const [task, setTask] = useState(() => {
    const savedTasks = localStorage.getItem('notes')
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(task))
  }, [task])

  const submitHandler = (e) => {
    e.preventDefault()
    
    if (!title.trim() || !detail.trim()) {
      alert("Please fill out both fields!")
      return
    }

    setTask([...task, { title, detail }])
    setTitle('')
    setDetail('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white overflow-hidden'>

      <form onSubmit={submitHandler} className='flex lg:w-1/2 gap-6 flex-col justify-start items-baseline pl-10 pr-10'>
        <h1 className='text-4xl font-bold pt-10'>Add Note</h1>

        <input 
          type="text" 
          placeholder='Note Heading' 
          className='px-5 w-full font-medium py-2 border-2 bg-transparent text-white outline-none rounded' 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
        />
        
        <textarea 
          placeholder='Write Details' 
          className='px-5 h-32 w-full font-medium py-2 border-2 bg-transparent text-white outline-none rounded resize-none' 
          value={detail} 
          onChange={(e) => setDetail(e.target.value)}
        />

        <button className='bg-white font-medium text-black w-full outline-none px-5 py-2 rounded cursor-pointer active:scale-95 transition-transform'>
          Add Note
        </button>
      </form>

      <div className='lg:w-1/2 pl-10 pr-10 lg:border-l-2 border-neutral-800 flex flex-col h-full overflow-hidden'>
        <h1 className='text-4xl font-bold pt-10'>Recent Notes</h1>

        <div className='flex gap-5 items-start justify-start flex-wrap mt-5 overflow-y-auto flex-1 pb-10'>
          {task.map((elem, idx) => (
            <div 
              key={idx} 
              className="flex flex-col justify-between items-start h-64 w-52 text-neutral-950 bg-white rounded-2xl overflow-hidden shadow-lg bg-cover bg-center bg-[url('https://vecteezy.com')]"
            >
              <div className='p-5 w-full overflow-hidden break-words'>
                <h3 className='leading-tight text-xl font-bold mb-2 line-clamp-2'>{elem.title}</h3>
                <p className='leading-tight text-xs text-neutral-700 line-clamp-5'>{elem.detail}</p>
              </div>
              
              <button 
                onClick={() => deleteNote(idx)} 
                className='w-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer py-2 text-sm text-white font-bold tracking-wide'
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default App