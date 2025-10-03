
interface Props {
  newsData:any
}

async function ListNews():Promise<Props>{
let news
  try{
    news = await fetch('/app/Http/Controllers/ListNews.php').then(
      data=>{
        if(!data.ok){
          throw new Error(`Error, status: ${data.status}`)
        }
        return data.json()
      }
    )
  
  }catch(error){
    console.log(error)
  }
  return {newsData:news}
}


export default ListNews;