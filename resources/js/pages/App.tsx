import { Dispatch, SetStateAction, useState, useEffect } from 'react'
import ListNews from './ListNews'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

interface News {
  title:string,
  summary:string,
  url:string,
  image:string,
  author:string,
  publish_date:string
}

interface Data {
  data:News[];
}

interface PropsForFilters {
  queryResult:Data;
  setQueryResult:React.Dispatch<React.SetStateAction<Data>>
  permanentStorage:Data;
}

interface PropsForPopular {
  lastNewsStorage:Data;
  setLastNewsStorage:React.Dispatch<React.SetStateAction<Data>>
}

const App:React.FC<Data> = (props) => {
  console.log(props)
  const [isQueryDone, setIsQueryDone] = useState(false)
  const [queryResult, setQueryResult] = useState<Data>({data:[]})
  const [permanentStorage, setPermanentStorage] = useState<Data>({data:[]})
  const [lastNewsStorage, setLastNewsStorage] = useState<Data>({data:[]})

  useEffect(() => {
    console.log('Данные обновились:', queryResult)
  }, [queryResult])

  const postFunc = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
    const element = document.getElementById('inputNews') as HTMLInputElement
    const text = element?element.value:''
    const jsonSend:{query:string} = {query:text}

    try {
      const response = await fetch('/ns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body:JSON.stringify(jsonSend),
        credentials: 'same-origin'
      })
      if (!response.ok) throw new Error('Network error');
      const data = await response.json()
      setQueryResult(data)
      setPermanentStorage(data)
      console.log('Success: ',data)
      setIsQueryDone(true)
    }catch(error){
      console.log('Error: ', error)
      throw error
    }
  }

  const isNews = (obj:any) => {
    return (
      typeof obj === 'object' &&
      typeof obj.title === 'string' &&
      typeof obj.summary === 'string' &&
      typeof obj.url === 'string' &&
      typeof obj.image === 'string' &&
      typeof obj.author === 'string'
    )
  }

  const isNewsArray = (arr:any):arr is News[] => {
    return (
      Array.isArray(arr.data) && arr.data.every(isNews)
    )
  }

  const newsFetch = async () => {
    try{
      const response = await fetch('/listnews')
      if(!response.ok) throw new Error(`Error: ${response.status}`)
      const data = await response.json()
      console.log(data)
      setIsQueryDone(false)
      setLastNewsStorage(data)
    }catch(error){
      throw error
    }
  }

  console.log(queryResult)
  
  if(!isQueryDone){
    return(
      <>
        <img src='/flux-logo.svg' style={{width:'13dvw',height:'13dvh',cursor:'pointer'}}/>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Поиск новостей</CardTitle>
            <CardDescription>Введите запрос и нажмите «Поиск»</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="inputNews">Введите запрос</label>
              <Input id='inputNews' placeholder='Что ищем?' className="flex-1"/>
              <Button type="button" onClick={postFunc}>Поиск</Button>
            </form>
          </CardContent>
        </Card>
        <LastNews lastNewsStorage={lastNewsStorage} setLastNewsStorage={setLastNewsStorage}/>
      </>
    )
  }else if(isQueryDone && isNewsArray(queryResult)){
    console.log('props pered peredachey:', queryResult)
    return(
      <>
        <img src='/flux-logo.svg' style={{width:'13dvw',height:'13dvh',cursor:'pointer'}} onClick={newsFetch}/>
        <ListNews queryResult={queryResult} setQueryResult={setQueryResult}/>
        <Filters queryResult={queryResult} setQueryResult={setQueryResult} permanentStorage={permanentStorage}/>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Новый поиск</CardTitle>
            <CardDescription>Попробуйте другой запрос</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="inputNews">Введите еще один запрос</label>
              <Input id='inputNews' placeholder='Введите еще один запрос' className="flex-1"/>
              <Button type="button" onClick={postFunc}>Поиск</Button>
            </div>
          </CardContent>
        </Card>
      </>
    ) }
}

const LastNews = (props:PropsForPopular) => {

useEffect(()=>{
  const newsFetch = async () => {
    try{
      const response = await fetch('/listnews')
      if(!response.ok) throw new Error(`Error: ${response.status}`)
      const data = await response.json()
      console.log(data)
      props.setLastNewsStorage(data)
    }catch(error){
      throw error
    }
  }
  newsFetch()
},[])

  return(
    <>
      <Card className="mb-4">
        <CardHeader>
          <CardTitle>Последние новости</CardTitle>
          <CardDescription>Свежие материалы из источников</CardDescription>
        </CardHeader>
      </Card>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {props.lastNewsStorage.data.map((obj,index)=>(
          <Card key={index} className="overflow-hidden">
            <div className="aspect-video w-full overflow-hidden bg-muted">
              <img
                src = {typeof obj.image!=null?obj.image:'https://basket-10.wbbasket.ru/vol1393/part139383/139383890/images/big/1.webp'}
                alt={obj.title}
                className="h-full w-full object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle className="line-clamp-2">{obj.title}</CardTitle>
              <CardDescription className="line-clamp-3">{obj.summary}</CardDescription>
            </CardHeader>
          <CardContent className="flex items-center justify-between gap-3">
            <div className="text-sm text-muted-foreground truncate">{obj.author}</div>
            <div className="text-sm text-muted-foreground truncate">{obj.publish_date}</div>
            <a href={obj.url} target="_blank" rel="noreferrer" className="text-primary text-sm hover:underline">Читать</a>
          </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}

const Filters = (props:PropsForFilters) => {

  const turnUrlToBase = (url:string) => {
      let firstEntry:number = url.indexOf('//')+2
      let newUrl:string = ''
      for(let i = firstEntry; i<url.length;i++){
        if(url[i]=='/'){
          newUrl = url.slice(0,i+1)
          break
        }
      }
      return newUrl
  }
  const sortNewsUrls = (news:News[]) => {
    let temporaryArr:string[] = []
    let sortedNewsData: News[] = []
    news.forEach(el => {
      if(!temporaryArr.includes(turnUrlToBase(el.url))){
        temporaryArr.push(turnUrlToBase(el.url))
        sortedNewsData.push(el)
      }
    });
    return sortedNewsData
  }
  const handleCheckboxValues = ():void => {
    const checkboxes = document.querySelectorAll('input[name="chb"]:checked') as NodeListOf<HTMLInputElement>
    const values = Array.from(checkboxes).map(checkbox => checkbox.value)
    console.log(values, 11111111111111111111)
    if(values.length>0){
      const setOfNews: News[] = []
      props.permanentStorage.data.forEach(value=>{
        let firstEntry:number = value.url.indexOf('//')+2
        let newUrl:string = ''
        for(let i = firstEntry; i<value.url.length; i++){
          if(value.url[i]=='/'){
            newUrl = value.url.slice(0,i+1)
            break
          }
        }
        if(values.includes(newUrl)){
          setOfNews.push(value)
        }
      })

      props.setQueryResult({data:setOfNews})
    }else{
      console.log(228)
      props.setQueryResult(props.permanentStorage)
    }
  }

  let newsData = props.queryResult.data
  let renderNewsUrls:News[] = sortNewsUrls(props.permanentStorage.data)

  return(
    <Card className='mt-8'>
      <CardHeader>
        <CardTitle>Фильтры</CardTitle>
        <CardDescription>Выберите источники для отбора новостей</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className='text-sm font-medium mb-2'>Базовые фильтры</div>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
            <label className='inline-flex items-center gap-2'>
              <input className='accent-primary' type='checkbox' name='chb' id='ria' value='https://ria.ru/'/>
              <span>РИА новости</span>
            </label>
            <label className='inline-flex items-center gap-2'>
              <input className='accent-primary' type='checkbox' name='chb' id='tass' value='https://tass.ru/'/>
              <span>ТАСС</span>
            </label>
            <label className='inline-flex items-center gap-2'>
              <input className='accent-primary' type='checkbox' name='chb' id='izv' value='https://iz.ru/'/>
              <span>Известия</span>
            </label>
            <label className='inline-flex items-center gap-2'>
              <input className='accent-primary' type='checkbox' name='chb' id='com' value='https://ria.ru/'/>
              <span>Коммерсантъ</span>
            </label>
            <label className='inline-flex items-center gap-2'>
              <input className='accent-primary' type='checkbox' name='chb' id='rt' value='https://russian.rt.com/'/>
              <span>Россия сегодня</span>
            </label>
            <label className='inline-flex items-center gap-2'>
              <input className='accent-primary' type='checkbox' name='chb' id='vc' value='https://vc.ru/'/>
              <span>VC</span>
            </label>
            <label className='inline-flex items-center gap-2'>
              <input className='accent-primary' type='checkbox' name='chb' id='rbk' value='https://www.rbc.ru/'/>
              <span>РБК новости</span>
            </label>
          </div>
        </div>
        <div>
          <div className='text-sm font-medium mb-2'>Фильтры по результатам</div>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
            {renderNewsUrls.map((obj,index)=>(
              <label key={index} className='inline-flex items-center gap-2'>
                <input className='accent-primary' type='checkbox' name='chb' value={turnUrlToBase(obj.url)}/>
                <span>{turnUrlToBase(obj.url)}</span>
              </label>
            ))}
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
            {renderNewsUrls.map((obj,index)=>(
              <label key={index} className='inline-flex items-center gap-2'>
                <input className='accent-primary' type='checkbox' name='chb' value={turnUrlToBase(obj.url)}/>
                <span>{turnUrlToBase(obj.url)}</span>
              </label>
            ))}
          </div>
        </div>
        <div className='flex justify-end'>
          <Button type='button' onClick={handleCheckboxValues}>Сохранить</Button>
        </div>
      </CardContent>
    </Card>
  )
}
export default App;

