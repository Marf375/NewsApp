import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface News {
  title:string,
  summary:string,
  url:string,
  image:string,
  author:string,
  publish_date:string
}

interface Data {
  data:News[]
}

interface Props {
  queryResult:Data;
  setQueryResult:React.Dispatch<React.SetStateAction<Data>>
}

const ListNews:React.FC<Props> = (newsData)=>{
  console.log(newsData)
  return(
    <>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {newsData.queryResult.data.map((obj,index)=>(
        <Card key={index} className="overflow-hidden">
          <div className="aspect-video w-full overflow-hidden bg-muted">
            <img
              src={typeof obj.image != null ? obj.image : 'https://basket-10.wbbasket.ru/vol1393/part139383/139383890/images/big/1.webp'}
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

export default ListNews;