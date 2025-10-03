import { useParams } from "react-router-dom"

const DynamicRouting = () => {
    const data=useParams()

  return <p>Data-{JSON.stringify(data)}</p>
}
export default DynamicRouting