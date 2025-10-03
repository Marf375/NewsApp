import { Dispatch, SetStateAction, useState } from 'react'

interface News {
  title:string,
  summary:string,
  url:string,
  image:string,
  author:string,
}

interface Data {
  data:News[]
}

interface Props<T> {
  props:{
    state:News[],
  }
}

const postFunc = async (event: React.MouseEvent<HTMLButtonElement>) => {
  event.preventDefault();
  event.stopPropagation();
  const element = event.target as HTMLButtonElement;
  const text = element.value;
  const jsonSend:{query:string} = {query:text}
  try {
    const response = await fetch('/ns', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        // добавлен токен исправление ошибки 419
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '' 
      },
      body:JSON.stringify(jsonSend),
      credentials: 'same-origin'
    })
    if (!response.ok) throw new Error('Network error');
    const data= await response.json()
    console.log('Success: ',data)
  }catch(error){
    console.log('Error: ', error)
    throw error
  }
}
const App = () => {
  return(
    // Заменено на div форм возращает пост / 
    <div>
      <label>Введите тему для поиска:
        <input type='text' id='inputNews'/>
      </label>
      <button type="button" onClick={postFunc}>Поиск</button>
    </div>
  )
}
const ListNews:React.FC<Data> = (newsData)=>{
  const [state, setState] = useState(newsData)
  console.log('Полученные данные:', newsData); return(
    <>
    {newsData.data.map((obj,index)=>(
      <div key={index}>
        <div>{obj.title}</div>
        <div>{obj.summary}</div>
        <div>{obj.url}</div>
        <img src = {typeof obj.image!=null?obj.image:'https://basket-10.wbbasket.ru/vol1393/part139383/139383890/images/big/1.webp'} width='300' height='400'/>
        <div>{obj.author}</div>
      </div>
      
    ))}
    <Filters data={newsData.data}/>
    <App />
    </>
  )
}

const Filters = (props:Data) => {
const newsData = props.data
return(
  <>
  {newsData.map((obj,index)=>(
    <>
    <label>{obj.url}
      <input type='checkbox' id='zxc'/>
    </label>
    </>
  ))}
  </>
)
}
export default ListNews;

